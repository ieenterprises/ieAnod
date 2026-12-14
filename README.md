<p align="center">
  <img src="public/ieanod-logo.png" alt="ieAnod by Innovative Euforia Enterprises" width="120" height="120" style="border-radius: 50%;" />
</p>

<h1 align="center">ieAnod</h1>

<p align="center">
  <strong>AI personal assistant & workflow automation platform by Innovative Euforia Enterprises.</strong><br />
  It chases invoices, preps your calls, connects 230+ apps, and runs on your own server or machine with the model you choose.
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: Apache 2.0" src="https://img.shields.io/badge/license-Apache_2.0-ff91ac?style=flat-square&labelColor=191919" /></a>
  <a href="https://github.com/ieenterprises/ieAnod"><img alt="GitHub" src="https://img.shields.io/badge/github-ieenterprises%2FieAnod-ff91ac?style=flat-square&labelColor=191919&logo=github" /></a>
</p>

<br />

## What ieAnod Does

* **Connected across 230+ apps.** Works across Gmail, Calendar, Slack, Notion, and the web with one-click OAuth sign-in, and asks before acting externally.
* **Daily call & task briefs.** Reads your threads, calendar, and context to prepare briefs and drafts—and sends only after you approve.
* **Scheduled checks & watches.** Runs tasks on a schedule and notifies you when something changes.
* **Browser & workspace automation.** ieAnod has its own workspace and browser to complete multi-step web workflows.
* **Persistent memory.** Remembers your preferences, edits, and learned workflows across conversations, with full visibility to inspect or delete any note.

## Architecture & Security

* **Runs on your server or computer.** Files, memory, user accounts, and saved logins stay in your PostgreSQL database and server storage.
* **Uses the model you choose.** OpenAI, Anthropic, Gemini, OpenRouter, Bedrock, Vertex AI, Azure, 20+ more, or your own server—or sign in with ChatGPT Plus or Pro.
* **Policy lives in the server.** Trust checks, Vault, approvals, and user authentication run in the server, not just the prompt.
* **Keys stay out of the sandbox.** Provider keys never enter the workspace or browser container.
* **Built with** TypeScript on Node.js 24, Fastify, React, PostgreSQL with pg-boss, the [Pi](https://github.com/earendil-works/pi) agent runtime, agent-browser, Composio, and MCP.

## Run From Source

Install Node.js 24.21 or later, `pnpm`, and Docker, then run:

```sh
git clone https://github.com/ieenterprises/ieAnod.git
cd ieAnod
corepack enable
pnpm dev
```

## Contributing & Security

* Read [CONTRIBUTING.md](CONTRIBUTING.md) before sending a pull request.
* Read [SECURITY.md](SECURITY.md) for responsible vulnerability reporting.
* Report issues on [GitHub Issues](https://github.com/ieenterprises/ieAnod/issues).

---

<p align="center">
  <sub>ieAnod · Innovative Euforia Enterprises · <a href="LICENSE">Apache License 2.0</a> · <a href="NOTICE">Notice</a><br />Bundled third-party assets keep their own terms: <a href="public/fonts/Geist-OFL.txt">Geist</a> and <a href="public/logos/SOURCES.md">provider logos</a>.</sub>
</p>
