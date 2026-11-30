<div align="center">

<img src="./build/stable_app_icon.png" width="88" alt="Stable app icon">

# Stable

**A personal AI agent for Windows, built on the Claude Agent SDK, with custom API connections and a multi-account gateway**

*The Claude harness runs the agent loop. Connect a compatible model API and use Stable as a desktop app, or customize its UI and features in the source.*

[![Windows x64](https://img.shields.io/badge/Windows-x64-0078D4?logo=windows)](https://github.com/LLucas88/Stable/releases/latest)
[![GitHub Release](https://img.shields.io/github/v/release/LLucas88/Stable?label=Release)](https://github.com/LLucas88/Stable/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?logo=electron)](https://www.electronjs.org/)

[简体中文](./README.md) · **English**

[Features](#features) · [Desktop tabs](#client-tabs) · [Quick start](#quick-start) · [Architecture](#architecture) · [Developer docs](#documentation)

</div>

---

![Stable for Windows showing a new conversation, with sidebar navigation, a project selector, and a message box](./docs/images/stable-windows-client.png)

*Screenshot of the Windows client on the new conversation screen.*

<a name="why-stable"></a>

## Why Stable?

Stable is an open-source desktop agent for everyday work. It runs tasks with the Claude Agent SDK and lets you connect your own compatible model API. Keep source material and generated files together in a project, review deliverables in the app, and turn recurring work into reusable Skills, workflows, or scheduled tasks.

<a name="features"></a>

## From a request to a finished file

### 01 | Work in a project

Choose a project in Chat, add files, or reference materials and Skills from the Repository. Tell the agent what to work with, what to change, and what file you need back. Stable makes files, scripts, and browser tools available according to the task's permissions. The activity log shows tool calls, approvals, and failures. Open generated files from the conversation or the project folder.

### 02 | Review and edit HTML in the app

Open an HTML file in the built-in browser and click the pencil near the address bar to enter the [visual editor](./docs/HTML_VISUAL_EDITOR.md). Edit text, styles, and images directly, undo changes, or save a copy. For a larger revision, select a region and use AI Edit. Stable adds the **original HTML, a screenshot of the selection, and your instructions** to a chat draft for you to review and send.

### 03 | Reuse instructions, resources, and workflows

- **Skills:** Save a writing guide, naming convention, or review checklist in a `SKILL.md` file. Select it in Chat when you need it, or install an existing Skill from the marketplace.
- **Repository:** Manage documents, reference material, scripts, and saved HTML projects in one place.
- **Workflow canvas:** Connect source files, knowledge, scripts, and Skills to AI and output nodes. Build the flow manually or start from an AI-generated draft. Check the status of each node and open the resulting HTML, Excel, PowerPoint, or Markdown file.

### 04 | Schedule recurring work

Create one-time, daily, weekly, or monthly tasks. Run a task manually to test it, then check run history for results and errors. **Scheduled tasks run on this computer while Stable is running. They do not run after the app has fully quit.** The current scheduler uses Full Access mode without waiting for interactive approvals, subject to runtime tool limits. Test with non-sensitive files and specify what may be read, written, or overwritten.

> The desktop app, project files, and tool execution run on Windows. If a task uses an online model, web tools, or cloud services, request content may be sent to the relevant service. Review model settings and task permissions before using sensitive files.

<a name="client-tabs"></a>

## Desktop tabs

| Area | Tab | What it does |
| --- | --- | --- |
| Work | Chat | Start a task in a project, add files, and review activity and deliverables. |
| Work | Schedule | Set up scheduled tasks, run them manually, and inspect run history. |
| Work | Repository | Manage local resources in four subtabs: Data, Reports, Skills, and Knowledge. |
| Work | Skill Marketplace | Browse and install reusable instructions. |
| Work | Templates | Preview a template and use it to start a new task. |
| Lab | Workflows | Connect nodes, run a workflow, and inspect its output. |
| Lab | Team | Create or join a team on a local network and view device status and roles. |

| Repository tab | What it does |
| --- | --- |
| Data | Import searchable documents and tables, and manage local scripts and processing instructions. |
| Reports | Import, edit, and export HTML files; keep reusable report projects. |
| Skills | Inspect and manage installed Skills and select them in Chat. |
| Knowledge | Import, search, and preview local Markdown reference documents. |

<a name="quick-start"></a>

## Quick start

1. Open [GitHub Releases](https://github.com/LLucas88/Stable/releases/latest) and download **`Stable-Setup-<version>-x64.exe`** from **Assets**. Use **Setup**, not **Update**, for a first install.
2. Connect a compatible custom model API or sign in with an existing Stable Cloud account. You can also authorize ChatGPT under **Settings → Model Connections → ChatGPT Subscription** and select an available model in Chat. Model usage is not included with the installer.
3. Create a project, add files, and send a task with a clear deliverable. Open the resulting file from the conversation.

<a name="architecture"></a>

## System and SDK architecture

```text
React + TypeScript ── Electron IPC ──► Electron main process
                                       ├─ SQLite + project folders: sessions, runs, files
                                       └─ Stable runtime adapter → Claude Agent SDK
                                            ├─ Tool calls → permission checks → local tools / Stable MCP
                                            └─ Model calls → local protocol bridge → configured provider
```

1. **Stable prepares the task.** The Electron main process selects the project, attachments, referenced material, Skills, model route, and permissions.
2. **The Claude Agent SDK runs the loop.** It coordinates model requests and tool results across turns, streams output, and supports context compaction and resuming compatible sessions. Session resumption does not automatically replay interrupted work or undo file changes.
3. **Stable checks tools before execution.** Local files, commands, browser actions, and MCP extensions run under the relevant permissions. Interactive chats can ask for approval, use assisted approvals, or use Full Access. See [native Bash and permissions](./docs/CLAUDE_NATIVE_BASH.md).
4. **The bridge routes inference; deliverables stay in the project.** A ChatGPT subscription route uses OpenAI Responses. Stable Cloud and compatible custom endpoints use their configured routes. Tool activity and links to generated files return to the client.

The Claude Agent SDK runs the agent, regardless of which supported model connection you choose. **Codex import** reads existing local conversations; it is not a second execution engine. The multi-account gateway refers to Stable Cloud; the desktop ChatGPT connection stores one account per Stable data directory.

<a name="documentation"></a>

## Developer docs

- [Source layout](./docs/ARCHITECTURE.md): renderer, Electron main process, and import modules.
- [HTML visual editor](./docs/HTML_VISUAL_EDITOR.md): editing, region-based AI revisions, and saving a copy.
- [ChatGPT subscription connection](./docs/chatgpt-subscription.md): authorization, model selection, and usage limits.
- [Windows build pipeline](./.github/workflows/release.yml): packaging and validation.
- [Releases](https://github.com/LLucas88/Stable/releases): installers and release history.

<a name="testing"></a>

## Build and test from source

Install Git and Node.js on Windows. The release workflow uses Node.js 24.14.0.

```powershell
git clone https://github.com/LLucas88/Stable.git
cd Stable
npm ci
npm run typecheck
npm run build
npm start
```

Run `npm test` for the repository tests. Type checking and building do not replace testing installation, upgrades, or a live model connection on Windows.

<a name="faq"></a>

## FAQ

**Which operating systems are supported?** Public installers are available for Windows x64. The Releases page does not currently offer macOS or Linux installers.

**Is this Stable Diffusion?** No. Stable is a personal desktop agent for everyday work and workflow automation.

**Can it run offline?** The app and workspace are local. Online model connections and web tools require network access.

**Is model usage free?** The source is MIT-licensed. Model availability, pricing, and limits depend on your provider and account.

## Contributing

When filing an [issue](https://github.com/LLucas88/Stable/issues), include your Stable and Windows versions, reproduction steps, and the expected result. Remove API keys, tokens, and sensitive contents from attachments, screenshots, and logs.

## License

Stable is maintained by [LLucas88](https://github.com/LLucas88) and licensed under the [MIT License](./LICENSE). Third-party components and model services have their own terms.

---

<div align="center">

[Download for Windows](https://github.com/LLucas88/Stable/releases/latest) · [Report an issue](https://github.com/LLucas88/Stable/issues)

</div>
