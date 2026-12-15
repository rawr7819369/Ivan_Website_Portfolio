# SDD ledger — plan: docs/superpowers/plans/2026-12-14-floating-portfolio-faq-chatbot.md

Setup: Ruling: workspace is not a git repository — work in place, no branch, no commits — cost if wrong: no git rollback for this feature; verified instead by tsc, build, harness, and screenshots.
Setup: Ruling: no test runner in the repo — RED/GREEN runs through scripts/verify-chatbot.mjs (headless Chrome) instead of npm test — cost if wrong: regression coverage needs Chrome and the dev server.
Pre-flight: Task 2 consumes Task 1 exports (chatAssistant, chatWelcome, faqEntries, FaqEntry); Task 3 consumes Task 2 ChatBot internals; names match, no conflict.
