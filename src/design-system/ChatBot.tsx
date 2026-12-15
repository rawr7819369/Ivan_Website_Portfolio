import { useEffect, useRef, useState, type ReactNode } from "react";
import Button from "./Button";
import { chatAssistant, chatWelcome, faqEntries, type FaqEntry } from "../data/faq";
import { cx } from "./utils";

export type ChatBotProps = {
  /** Questions and answers. Defaults to the portfolio's seven. */
  entries?: FaqEntry[];
  /** The assistant's opening message. */
  welcome?: string;
  className?: string;
};

type ChatMessage = { id: number; role: "assistant" | "visitor"; text: string };

const STORAGE_KEY = "ds-chat-opened";
const REPLY_DELAY = 600;

function hasOpenedBefore() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

const BULLET = /^[-•]\s+/;
const NUMBERED = /^\d+\.\s+/;

/** Renders the predefined answer format: paragraphs, labels, lists. */
function formatAnswer(text: string): ReactNode {
  return text.split(/\n{2,}/).map((block, blockIndex) => {
    const lines = block
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const nodes: ReactNode[] = [];
    let paragraph: string[] = [];
    let list: { ordered: boolean; items: string[] } | null = null;

    const flushParagraph = () => {
      if (paragraph.length === 0) return;
      nodes.push(<p key={`p${nodes.length}`}>{paragraph.join(" ")}</p>);
      paragraph = [];
    };

    const flushList = () => {
      if (!list) return;
      const items = list.items.map((item, index) => <li key={index}>{item}</li>);
      nodes.push(
        list.ordered ? (
          <ol className="ds-chat__list" key={`l${nodes.length}`}>
            {items}
          </ol>
        ) : (
          <ul className="ds-chat__list" key={`l${nodes.length}`}>
            {items}
          </ul>
        ),
      );
      list = null;
    };

    lines.forEach((line, lineIndex) => {
      const isListLine = BULLET.test(line) || NUMBERED.test(line);
      const nextIsList = lineIndex + 1 < lines.length && (BULLET.test(lines[lineIndex + 1]) || NUMBERED.test(lines[lineIndex + 1]));

      if (isListLine) {
        flushParagraph();
        const ordered = NUMBERED.test(line);
        if (!list || list.ordered !== ordered) {
          flushList();
          list = { ordered, items: [] };
        }
        list.items.push(line.replace(BULLET, "").replace(NUMBERED, ""));
        return;
      }

      flushList();

      if (line.endsWith(":") && nextIsList) {
        flushParagraph();
        nodes.push(
          <p className="ds-chat__label" key={`h${nodes.length}`}>
            {line.slice(0, -1)}
          </p>,
        );
        return;
      }

      paragraph.push(line);
    });

    flushList();
    flushParagraph();

    return <div key={`b${blockIndex}`}>{nodes}</div>;
  });
}

function ChatGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path
        d="M12 3.5c-4.8 0-8.5 3.2-8.5 7.2 0 2.3 1.2 4.3 3.2 5.6-.1 1.1-.5 2.2-1.3 3.2 1.7-.1 3.2-.7 4.4-1.7 .7.1 1.4.2 2.2.2 4.8 0 8.5-3.2 8.5-7.3S16.8 3.5 12 3.5Z"
        fill="currentColor"
      />
      <circle cx="8.6" cy="10.8" r="1.15" fill="var(--color-highlight)" />
      <circle cx="12" cy="10.8" r="1.15" fill="var(--color-highlight)" />
      <circle cx="15.4" cy="10.8" r="1.15" fill="var(--color-highlight)" />
    </svg>
  );
}

export default function ChatBot({ entries = faqEntries, welcome = chatWelcome, className }: ChatBotProps) {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [seen, setSeen] = useState(hasOpenedBefore);
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 0, role: "assistant", text: welcome }]);
  const [pending, setPending] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const nextId = useRef(1);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const openPanel = () => {
    setOpen(true);
    setMinimized(false);
    if (!seen) {
      setSeen(true);
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* private mode: the dot simply returns next visit */
      }
    }
  };

  const closePanel = () => {
    setOpen(false);
    setMinimized(false);
    launcherRef.current?.focus({ preventScroll: true });
  };

  const ask = (entry: FaqEntry) => {
    if (pending !== null) return;
    setMessages((current) => [...current, { id: nextId.current++, role: "visitor", text: entry.question }]);
    setPending(entry.id);
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      setMessages((current) => [...current, { id: nextId.current++, role: "assistant", text: entry.answer }]);
      setPending(null);
      timerRef.current = null;
    }, REPLY_DELAY);
  };

  const restart = () => {
    clearTimer();
    setPending(null);
    setMessages([{ id: nextId.current++, role: "assistant", text: welcome }]);
  };

  useEffect(() => clearTimer, []);

  useEffect(() => {
    if (!open) return;

    // The panel transitions out of visibility:hidden, so focus only once it is
    // actually visible — focusing a hidden element is silently ignored.
    let frame = 0;
    let stopped = false;

    const focusWhenVisible = () => {
      if (stopped) return;
      const panel = panelRef.current;
      if (panel && getComputedStyle(panel).visibility === "visible") {
        panel.focus({ preventScroll: true });
        return;
      }
      frame = window.requestAnimationFrame(focusWhenVisible);
    };

    frame = window.requestAnimationFrame(focusWhenVisible);

    return () => {
      stopped = true;
      window.cancelAnimationFrame(frame);
    };
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (!log || !open || minimized) return;

    // While the reply is "typing", stay at the newest message. Once an answer
    // arrives, align its start so long answers are read from the top instead
    // of landing halfway down.
    if (pending !== null) {
      log.scrollTop = log.scrollHeight;
      return;
    }

    const bubbles = log.querySelectorAll<HTMLElement>(".ds-chat__msg");
    const latest = bubbles[bubbles.length - 1];
    if (!latest) {
      log.scrollTop = log.scrollHeight;
      return;
    }

    const paddingTop = Number.parseFloat(getComputedStyle(log).paddingTop) || 0;
    log.scrollTop = latest.offsetTop - log.offsetTop - paddingTop;
  }, [messages, pending, minimized, open]);

  return (
    <div
      className={cx("ds-chat", className)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          closePanel();
        }
      }}
    >
      <div
        className={cx("ds-chat__panel", open && "is-open")}
        id="ds-chat-panel"
        role="dialog"
        aria-labelledby="ds-chat-title"
        aria-hidden={!open}
        tabIndex={-1}
        ref={panelRef}
      >
        <header className="ds-chat__head">
          <span className="ds-chat__avatar" aria-hidden="true">
            <ChatGlyph />
          </span>
          <div className="ds-chat__ident">
            <h2 className="ds-chat__title" id="ds-chat-title">
              {chatAssistant.name}
            </h2>
            <div className="ds-chat__meta">
              <p className="ds-chat__subtitle">{chatAssistant.subtitle}</p>
              <p className="ds-chat__status">
                <span className="ds-chat__status-dot" aria-hidden="true" />
                Online
              </p>
            </div>
          </div>
          <div className="ds-chat__actions">
            <button
              type="button"
              className="ds-chat__icon"
              aria-label={minimized ? "Expand assistant" : "Minimize assistant"}
              aria-expanded={!minimized}
              aria-controls="ds-chat-body"
              onClick={() => setMinimized((value) => !value)}
            >
              <span aria-hidden="true">{minimized ? "▢" : "—"}</span>
            </button>
            <button type="button" className="ds-chat__icon" aria-label="Close assistant" onClick={closePanel}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
        </header>

        <div className="ds-chat__body" id="ds-chat-body" hidden={minimized}>
          <div className="ds-chat__log" role="log" aria-live="polite" aria-relevant="additions" ref={logRef}>
            {messages.map((message) => (
              <div className={cx("ds-chat__msg", `ds-chat__msg--${message.role}`)} key={message.id}>
                <div className="ds-chat__bubble">
                  {message.role === "assistant" ? formatAnswer(message.text) : <p>{message.text}</p>}
                </div>
              </div>
            ))}

            {pending !== null ? (
              <div className="ds-chat__msg ds-chat__msg--assistant">
                <div className="ds-chat__typing">
                  <span aria-hidden="true" />
                  <span aria-hidden="true" />
                  <span aria-hidden="true" />
                  <span className="ds-chat__sr">Assistant is typing</span>
                </div>
              </div>
            ) : null}

            <ul className="ds-chat__answers" aria-label="Frequently asked questions">
              {entries.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    className="ds-chat__question"
                    disabled={pending !== null}
                    onClick={() => ask(entry)}
                  >
                    {entry.question}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {!minimized ? (
          <div className="ds-chat__foot">
            <Button variant="text" size="sm" icon="↺" onClick={restart}>
              Restart conversation
            </Button>
          </div>
        ) : null}
      </div>

      <button
        type="button"
        ref={launcherRef}
        className="ds-chat__launcher"
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={open}
        aria-controls="ds-chat-panel"
        onClick={() => (open ? closePanel() : openPanel())}
      >
        <ChatGlyph />
        {!seen ? <span className="ds-chat__dot" aria-hidden="true" /> : null}
      </button>
    </div>
  );
}
