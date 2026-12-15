// Drives the portfolio FAQ assistant in headless Chrome and asserts its
// behaviour. No dependencies: speaks the Chrome DevTools Protocol directly.
//
//   node scripts/verify-chatbot.mjs
//
// Env: CHROME_PATH (browser binary), BASE_URL (default http://localhost:8443),
// SHOT_DIR (screenshots, default %TEMP%/opencode/chatbot).

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:8443";
const SHOT_DIR = process.env.SHOT_DIR ?? path.join(os.tmpdir(), "opencode", "chatbot");
const PORT = 9411;

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let failures = 0;
let checks = 0;

function check(label, condition, detail = "") {
  checks += 1;
  if (condition) {
    console.log(`PASS ${label}`);
    return true;
  }
  failures += 1;
  console.log(`FAIL ${label}${detail ? `: ${detail}` : ""}`);
  return false;
}

function findChrome() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error("No Chrome/Edge binary found. Set CHROME_PATH.");
}

async function connect() {
  const binary = findChrome();
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const profile = path.join(SHOT_DIR, "profile");
  const browser = spawn(
    binary,
    [
      "--headless=new",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--hide-scrollbars",
      "--window-size=1440,1000",
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  let version;
  for (let i = 0; i < 80; i += 1) {
    try {
      version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();
      break;
    } catch {
      await sleep(250);
    }
  }
  if (!version) throw new Error("Chrome did not expose the debugging endpoint.");

  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextId = 0;
  const pending = new Map();
  let consoleErrors = [];
  let netFailures = [];
  // Vite logs 504 "Outdated Optimize Dep" while it re-optimises dependencies
  // mid-session; it is a dev-server reload, not a fault in the page.
  const isNoise = (text) => typeof text === "string" && text.includes("Outdated Optimize Dep");

  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
      return;
    }
    if (message.method === "Runtime.exceptionThrown") {
      consoleErrors.push(message.params?.exceptionDetails?.text ?? "exception");
    }
    if (message.method === "Runtime.consoleAPICalled" && message.params?.type === "error") {
      const text = message.params.args?.map((arg) => arg.value ?? arg.description).join(" ");
      if (!isNoise(text)) consoleErrors.push(text);
    }
    if (message.method === "Log.entryAdded" && message.params?.entry?.level === "error") {
      if (!isNoise(message.params.entry.text)) consoleErrors.push(message.params.entry.text);
    }
    if (message.method === "Network.responseReceived" && message.params?.response?.status >= 400) {
      netFailures.push(`${message.params.response.status} ${message.params.response.url}`);
    }
  };

  const send = (method, params = {}, sessionId) =>
    new Promise((resolve) => {
      const id = ++nextId;
      pending.set(id, resolve);
      ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
    });

  const target = await send("Target.createTarget", { url: "about:blank" });
  const attached = await send("Target.attachToTarget", { targetId: target.result.targetId, flatten: true });
  const sessionId = attached.result.sessionId;
  const call = (method, params) => send(method, params, sessionId);

  await call("Page.enable");
  await call("Runtime.enable");
  await call("Log.enable");
  await call("Network.enable");
  await call("Network.setCacheDisabled", { cacheDisabled: true });

  const ready = async () => {
    for (let i = 0; i < 80; i += 1) {
      const state = await call("Runtime.evaluate", {
        expression: `document.readyState === "complete" && !!document.querySelector(".ds, #root")`,
        returnByValue: true,
      });
      if (state.result.result?.value) return true;
      await sleep(150);
    }
    return false;
  };

  const api = {
    consoleErrors: () => consoleErrors,
    netFailures: () => netFailures,
    resetConsoleErrors: () => {
      consoleErrors = [];
      netFailures = [];
    },
    async evaluate(expression, awaitPromise = false) {
      const response = await call("Runtime.evaluate", {
        expression,
        awaitPromise,
        returnByValue: true,
      });
      if (response.result?.exceptionDetails) {
        return { __error: response.result.exceptionDetails.text };
      }
      const value = response.result?.result?.value;
      if (typeof value === "string") {
        try {
          return JSON.parse(value);
        } catch {
          return value;
        }
      }
      return value;
    },
    async visit(route, width = 1440, height = 1000) {
      await call("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 700,
      });
      await call("Page.navigate", { url: BASE_URL + route });
      await ready();
      await sleep(500);
    },
    async click(selector) {
      const result = await api.evaluate(`(() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (!el) return false;
        el.click();
        return true;
      })()`);
      await sleep(120);
      return result === true;
    },
    async clickAt(selector, index = 0) {
      const result = await api.evaluate(`(() => {
        const el = document.querySelectorAll(${JSON.stringify(selector)})[${index}];
        if (!el) return false;
        el.click();
        return true;
      })()`);
      await sleep(120);
      return result === true;
    },
    async type(selector, text) {
      return api.evaluate(`(() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (!el) return false;
        el.focus();
        return true;
      })()`);
    },
    async press(key) {
      const params = { key, code: key, windowsVirtualKeyCode: key === "Escape" ? 27 : 13, nativeVirtualKeyCode: key === "Escape" ? 27 : 13 };
      if (key === "Enter") params.text = "\r";
      await call("Input.dispatchKeyEvent", { type: "keyDown", ...params });
      await call("Input.dispatchKeyEvent", { type: "keyUp", ...params, text: undefined });
      await sleep(200);
    },
    async reducedMotion(enabled) {
      await call("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: enabled ? "reduce" : "no-preference" }],
      });
    },
    async shot(name) {
      const response = await call("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(path.join(SHOT_DIR, `${name}.png`), Buffer.from(response.result.data, "base64"));
      return path.join(SHOT_DIR, `${name}.png`);
    },
    close() {
      ws.close();
      browser.kill();
    },
  };

  return api;
}

/* ------------------------------------------------------------------ */
/* Tests                                                               */
/* ------------------------------------------------------------------ */

async function testShell(page) {
  const targets = [
    ["/", 1440, 1000],
    ["/about", 1440, 1000],
    ["/projects", 1440, 1000],
    ["/contact", 1440, 1000],
    ["/", 390, 844],
    ["/", 320, 800],
  ];

  for (const [route, width, height] of targets) {
    await page.visit(route, width, height);
    const shell = await page.evaluate(`(() => {
      const root = document.querySelector(".ds-chat");
      const button = document.querySelector(".ds-chat__launcher");
      if (!root || !button) return JSON.stringify({ missing: true });
      const rect = button.getBoundingClientRect();
      const style = getComputedStyle(root);
      return JSON.stringify({
        position: style.position,
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        insetRight: Math.round(window.innerWidth - rect.right),
        insetBottom: Math.round(window.innerHeight - rect.bottom),
        label: button.getAttribute("aria-label") || "",
        expanded: button.getAttribute("aria-expanded"),
        panel: !!document.querySelector(".ds-chat__panel.is-open"),
      });
    })()`);

    const where = `${route} @${width}`;
    if (shell?.missing) {
      check(`launcher exists ${where}`, false, "no .ds-chat__launcher");
      continue;
    }
    check(`launcher exists ${where}`, true);
    check(`launcher is fixed ${where}`, shell.position === "fixed", shell.position);
    const expected = width < 768 ? 52 : 56;
    const inset = width < 768 ? 16 : 20;
    check(
      `launcher is ${expected}px circle ${where}`,
      shell.width === expected && shell.height === expected,
      `${shell.width}x${shell.height}`,
    );
    check(
      `launcher sits bottom-right ${where}`,
      Math.abs(shell.insetRight - inset) <= 4 && Math.abs(shell.insetBottom - inset) <= 4,
      `right ${shell.insetRight}, bottom ${shell.insetBottom}`,
    );
    check(`launcher has a name ${where}`, shell.label.length > 0, shell.label);
    check(`launcher starts collapsed ${where}`, shell.expanded === "false", String(shell.expanded));
    check(`panel starts closed ${where}`, shell.panel === false);
  }

  const errors = page.consoleErrors();
  check("no console errors while visiting routes", errors.length === 0, errors.slice(0, 2).join(" | "));
}

/* ------------------------------------------------------------------ */

const ANSWERS = [
  ["about", "Technological Institute of the Philippines – Quezon City"],
  ["skills", "macOS"],
  ["projects", "Impact of X Platform Changes on Multimedia Artists"],
  ["education", "My academic background has allowed me to explore different areas of IT"],
  ["security", "Cross-Site Scripting (XSS)"],
  ["experience", "Wadhwani Foundation entry dated December 2026"],
  ["contact", "You can use the Contact section of this portfolio to reach out"],
];

async function chatState(page) {
  return page.evaluate(`(() => {
    const bubbles = [...document.querySelectorAll(".ds-chat__bubble")];
    const visitors = [...document.querySelectorAll(".ds-chat__msg--visitor")];
    const assistants = bubbles.filter((b) => !b.closest(".ds-chat__msg--visitor"));
    return JSON.stringify({
      open: !!document.querySelector(".ds-chat__panel.is-open"),
      panelVisible: (() => {
        const p = document.querySelector(".ds-chat__panel");
        return !!p && getComputedStyle(p).visibility !== "hidden";
      })(),
      trip: document.querySelector(".ds-chat__panel") ? getComputedStyle(document.querySelector(".ds-chat__panel")).opacity : "",
      bubbles: bubbles.length,
      visitors: visitors.length,
      visitorText: visitors.length ? visitors[visitors.length - 1].textContent.trim() : "",
      lastAssistant: assistants.length ? assistants[assistants.length - 1].textContent.trim() : "",
      header: assistants.length ? bubbles[0].textContent.trim() : "",
      typing: !!document.querySelector(".ds-chat__typing"),
      chips: document.querySelectorAll(".ds-chat__question").length,
      chipsDisabled: [...document.querySelectorAll(".ds-chat__question")].every((b) => b.disabled),
      title: document.querySelector(".ds-chat__title")?.textContent.trim() ?? "",
      subtitle: document.querySelector(".ds-chat__subtitle")?.textContent.trim() ?? "",
      status: document.querySelector(".ds-chat__status")?.textContent.trim() ?? "",
      expanded: document.querySelector(".ds-chat__launcher")?.getAttribute("aria-expanded"),
    });
  })()`);
}

async function answerBubble(page) {
  return page.evaluate(`(() => {
    const bubbles = [...document.querySelectorAll(".ds-chat__bubble")];
    const assistant = bubbles.filter((b) => !b.closest(".ds-chat__msg--visitor"));
    const last = assistant[assistant.length - 1];
    if (!last) return JSON.stringify({ missing: true });
    return JSON.stringify({
      text: last.textContent,
      uls: last.querySelectorAll("ul").length,
      ols: last.querySelectorAll("ol").length,
      lis: last.querySelectorAll("ol li").length,
      labels: [...last.querySelectorAll(".ds-chat__label")].map((el) => el.textContent.trim()),
    });
  })()`);
}

async function testBehaviour(page) {
  await page.visit("/projects", 1440, 1000);
  check("opening the assistant", await page.click(".ds-chat__launcher"));

  const opened = await chatState(page);
  check("panel is open", opened.open && opened.panelVisible);
  check("header names the assistant", opened.title === "Ivan's Portfolio Assistant", opened.title);
  check("header shows the subtitle", opened.subtitle === "Automated FAQ Assistant", opened.subtitle);
  check("header shows the online indicator", opened.status.includes("Online"), opened.status);
  check("welcome message is present", opened.visitorText === "" && opened.lastAssistant.startsWith("Hello! Welcome to my portfolio!"), opened.lastAssistant.slice(0, 60));
  check("seven questions are offered", opened.chips === 7, String(opened.chips));

  const accessibility = await page.evaluate(`(() => {
    const log = document.querySelector(".ds-chat__log");
    const chips = [...document.querySelectorAll(".ds-chat__question")];
    return JSON.stringify({
      role: log?.getAttribute("role"),
      live: log?.getAttribute("aria-live"),
      allButtons: chips.every((b) => b.tagName === "BUTTON" && b.textContent.trim().length > 0),
    });
  })()`);
  check("log is a polite live region", accessibility.role === "log" && accessibility.live === "polite", JSON.stringify(accessibility));
  check("questions are named buttons", accessibility.allButtons);

  for (let index = 0; index < ANSWERS.length; index += 1) {
    const [id, phrase] = ANSWERS[index];
    const label = await page.evaluate(`document.querySelectorAll(".ds-chat__question")[${index}]?.textContent.trim()`);
    await page.clickAt(".ds-chat__question", index);

    const during = await chatState(page);
    check(`${id}: question posted as visitor`, during.visitorText === label, during.visitorText);
    check(`${id}: typing indicator shown`, during.typing);
    check(`${id}: questions disabled while answering`, during.chipsDisabled === true);

    if (index === 0) {
      const sr = await page.evaluate(
        `(() => { const t = document.querySelector(".ds-chat__typing"); return JSON.stringify({ sr: t?.querySelector(".ds-chat__sr")?.textContent.trim() ?? "", dots: t?.querySelectorAll("span[aria-hidden=true]").length ?? 0 }); })()`,
      );
      check("typing indicator is announced once", sr.sr === "Assistant is typing" && sr.dots === 3, JSON.stringify(sr));
    }

    await new Promise((resolve) => setTimeout(resolve, 900));

    const after = await chatState(page);
    check(`${id}: answer appears`, after.lastAssistant.includes(phrase), after.lastAssistant.slice(0, 80));
    check(`${id}: typing indicator clears`, after.typing === false);
    check(`${id}: questions return`, after.chips === 7 && after.chipsDisabled === false);

    if (index === 1 || index === 2) {
      const markup = await answerBubble(page);
      if (index === 1) {
        check("skills answer renders labelled lists", markup.uls === 5 && markup.labels.includes("Programming") && markup.labels.includes("Operating Systems"), JSON.stringify(markup.labels));
      } else {
        check("projects answer renders a numbered list", markup.ols === 1 && markup.lis === 8, `ols ${markup.ols}, lis ${markup.lis}`);
      }
      check(`answer ${id} leaves no raw list markers`, !markup.text.includes(" - ") && !/^\s*1\.\s/m.test(markup.text), markup.text.slice(0, 80));
    }

    if (index === 6) await page.shot("projects-1440-answers");
  }

  await page.click(".ds-chat__foot button");
  const restarted = await chatState(page);
  check("restart restores the welcome message", restarted.bubbles === 1 && restarted.lastAssistant.startsWith("Hello!"), JSON.stringify({ bubbles: restarted.bubbles }));
  check("restart restores all seven questions", restarted.chips === 7 && restarted.visitors === 0);

  for (const index of [0, 0, 3, 3]) {
    await page.clickAt(".ds-chat__question", index);
    await new Promise((resolve) => setTimeout(resolve, 900));
  }
  const repeated = await chatState(page);
  check("the same question can be asked again", repeated.visitors === 4 && repeated.bubbles === 9, JSON.stringify({ visitors: repeated.visitors, bubbles: repeated.bubbles }));

  await page.clickAt(".ds-chat__icon", 0);
  const minimized = await page.evaluate(`(() => { const body = document.querySelector(".ds-chat__body"); const head = document.querySelector(".ds-chat__head"); return JSON.stringify({ hidden: body?.hidden === true, bodyDisplay: body ? getComputedStyle(body).display : "", head: !!head }); })()`);
  check("minimize collapses the conversation", minimized.hidden === true && minimized.bodyDisplay === "none", JSON.stringify(minimized));
  await page.clickAt(".ds-chat__icon", 0);
  const restored = await chatState(page);
  check("expand restores the same conversation", restored.visitors === 4, JSON.stringify({ visitors: restored.visitors }));

  await page.clickAt(".ds-chat__icon", 1);
  const closed = await chatState(page);
  check("close returns to the launcher", closed.open === false && closed.expanded === "false", JSON.stringify({ open: closed.open, expanded: closed.expanded }));

  await page.click(".ds-chat__launcher");
  const reopened = await chatState(page);
  check("reopening keeps the conversation", reopened.open === true && reopened.visitors === 4, JSON.stringify({ visitors: reopened.visitors }));

  await page.evaluate(`(() => { document.querySelector(".ds-chat__question")?.focus(); return true; })()`);
  await page.press("Escape");
  const escaped = await page.evaluate(`(() => { const p = document.querySelector(".ds-chat__panel"); return JSON.stringify({ open: !!p?.classList.contains("is-open"), focused: document.activeElement?.className ?? "" }); })()`);
  check("Escape closes the assistant", escaped.open === false, JSON.stringify(escaped));
  check("focus returns to the launcher", String(escaped.focused).includes("ds-chat__launcher"), escaped.focused);

  await page.click(".ds-chat__launcher");
  const beforeNav = await chatState(page);
  await page.evaluate(`(() => { document.querySelector('.ds-nav__links a[href="/about"]')?.click(); return true; })()`);
  await new Promise((resolve) => setTimeout(resolve, 800));
  const afterNav = await chatState(page);
  check("conversation survives in-app navigation", afterNav.open === true && afterNav.visitors === beforeNav.visitors, JSON.stringify({ before: beforeNav.visitors, after: afterNav.visitors }));
  await page.evaluate(`(() => { document.querySelector('.ds-nav__links a[href="/"]')?.click(); return true; })()`);
  await new Promise((resolve) => setTimeout(resolve, 800));
  const backHome = await chatState(page);
  check("conversation survives the trip back", backHome.visitors === beforeNav.visitors, JSON.stringify({ visitors: backHome.visitors }));

  const errors = page.consoleErrors();
  check("no console errors during the conversation", errors.length === 0, errors.slice(0, 2).join(" | "));
}

/* ------------------------------------------------------------------ */

async function testMobile(page) {
  for (const [width, height, name] of [
    [320, 800, "home-320-sheet"],
    [768, 900, "home-768-sheet"],
  ]) {
    await page.visit("/", width, height);
    await page.click(".ds-chat__launcher");
    const fit = await page.evaluate(`(() => {
      const panel = document.querySelector(".ds-chat__panel");
      if (!panel) return JSON.stringify({ missing: true });
      const rect = panel.getBoundingClientRect();
      return JSON.stringify({
        left: Math.round(rect.left),
        right: Math.round(window.innerWidth - rect.right),
        top: Math.round(rect.top),
        bottom: Math.round(window.innerHeight - rect.bottom),
        within: rect.left >= 8 && rect.top >= 8 && rect.right <= window.innerWidth - 8 && rect.bottom <= window.innerHeight - 8,
        scrollX: document.documentElement.scrollWidth === document.documentElement.clientWidth,
      });
    })()`);
    const where = `@${width}`;
    check(`assistant panel fits the viewport ${where}`, fit.within === true, JSON.stringify(fit));
    check(`assistant does not widen the page ${where}`, fit.scrollX === true);

    await page.clickAt(".ds-chat__question", 0);
    await new Promise((resolve) => setTimeout(resolve, 900));
    await page.clickAt(".ds-chat__question", 1);
    await new Promise((resolve) => setTimeout(resolve, 900));
    const scrolled = await page.evaluate(`(() => { const log = document.querySelector(".ds-chat__log"); return JSON.stringify({ scrollable: log.scrollHeight > log.clientHeight, atBottom: Math.abs(log.scrollHeight - log.clientHeight - log.scrollTop) <= 2 }); })()`);
    check(`conversation history scrolls ${where}`, scrolled.scrollable === true && scrolled.atBottom === true, JSON.stringify(scrolled));
    await page.shot(name);
  }
}

async function testReducedMotion(page) {
  await page.reducedMotion(true);
  await page.visit("/", 1440, 1000);
  await page.click(".ds-chat__launcher");
  await page.clickAt(".ds-chat__question", 0);
  const reduced = await page.evaluate(`(() => {
    const panel = document.querySelector(".ds-chat__panel");
    const dots = document.querySelector(".ds-chat__typing span");
    return JSON.stringify({
      panelTransition: getComputedStyle(panel).transitionDuration,
      dotAnimation: dots ? getComputedStyle(dots).animationName : "",
    });
  })()`);
  check("reduced motion removes the panel transition", parseFloat(reduced.panelTransition) < 0.01, reduced.panelTransition);
  check("reduced motion stops the typing pulse", reduced.dotAnimation === "none", reduced.dotAnimation);
  await new Promise((resolve) => setTimeout(resolve, 900));
  await page.reducedMotion(false);
}

async function testKeyboard(page) {
  await page.visit("/", 1440, 1000);
  await page.evaluate(`(() => { document.querySelector(".ds-chat__launcher").focus(); return true; })()`);
  await page.press("Enter");
  const opened = await chatState(page);
  check("Enter opens the assistant", opened.open === true, String(opened.open));

  await page.press("Tab");
  const first = await page.evaluate(`document.activeElement?.getAttribute("aria-label") ?? ""`);
  check("Tab reaches the first header control", first === "Minimize assistant", first);
  await page.press("Tab");
  const second = await page.evaluate(`document.activeElement?.getAttribute("aria-label") ?? ""`);
  check("Tab reaches the close control", second === "Close assistant", second);
  await page.press("Escape");
  const escaped = await chatState(page);
  check("Escape closes from the keyboard", escaped.open === false && escaped.expanded === "false", JSON.stringify({ open: escaped.open, expanded: escaped.expanded }));
}

async function testRegression(page) {
  const routes = ["/", "/about", "/projects", "/projects/clinic-security", "/contact", "/design-system"];
  const sizes = [
    [320, 800],
    [390, 844],
    [768, 900],
    [1440, 1000],
  ];

  page.resetConsoleErrors();

  for (const route of routes) {
    for (const [width, height] of sizes) {
      await page.visit(route, width, height);
      await page.evaluate(
        `(async () => {
          const step = Math.max(320, window.innerHeight * 0.8);
          for (let y = 0; y < document.body.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((resolve) => setTimeout(resolve, 60));
          }
          window.scrollTo(0, 0);
          await new Promise((resolve) => setTimeout(resolve, 200));
          return true;
        })()`,
        true,
      );
      const state = await page.evaluate(`(() => {
        const images = [...document.images];
        return JSON.stringify({
          scrollX: document.documentElement.scrollWidth === document.documentElement.clientWidth,
          h1: document.querySelectorAll("h1").length,
          broken: images.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.currentSrc || img.src).slice(0, 2),
          chat: !!document.querySelector(".ds-chat__launcher"),
        });
      })()`);
      const where = `${route} @${width}`;
      check(`no horizontal scroll ${where}`, state.scrollX === true);
      check(`one page heading ${where}`, state.h1 === 1, String(state.h1));
      check(`images load ${where}`, state.broken.length === 0, state.broken.join(" | "));
      check(`assistant present ${where}`, state.chat === true);
    }
  }

  const errors = page.consoleErrors();
  const failedRequests = page.netFailures();
  // A dev server whose optimiser cache is missing answers 504 for
  // node_modules/.vite/deps/*, which in turn fails the lazy OrbScene import.
  // That is an environment fault, not a page fault: only ignore the OrbScene
  // error when the matching dependency 504 is present. Production has no
  // runtime dependency URLs, so the same check stays strict there.
  const depOutdated = failedRequests.some((entry) => entry.startsWith("504 ") && entry.includes("/node_modules/.vite/deps/"));
  const relevant = depOutdated ? errors.filter((entry) => !entry.includes("OrbScene")) : errors;
  if (depOutdated) console.log("NOTE ignoring the OrbScene import error caused by 504 dependency URLs");
  check(
    "no console errors across the sweep",
    relevant.length === 0,
    relevant.slice(0, 3).join(" | ") + (failedRequests.length ? ` || requests: ${failedRequests.slice(0, 3).join(" | ")}` : ""),
  );
}

/* ------------------------------------------------------------------ */

async function main() {
  const page = await connect();
  try {
    await page.visit("/", 1440, 1000);
    await page.evaluate(`(() => { localStorage.clear(); return true; })()`);
    await page.visit("/", 1440, 1000);

    await testShell(page);
    await testBehaviour(page);
    await testMobile(page);
    await testReducedMotion(page);
    await testKeyboard(page);
    await testRegression(page);

    await page.visit("/", 1440, 1000);
    await page.click(".ds-chat__launcher");
    await page.shot("home-1440-shell");
  } finally {
    page.close();
  }

  console.log(`\n${checks - failures}/${checks} checks passed`);
  if (failures > 0) {
    console.log(`FAILURES: ${failures}`);
    process.exitCode = 1;
  }
}

await main();
