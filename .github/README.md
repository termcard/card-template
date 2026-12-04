<div align="center">

<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/aepasahan/termcard/main/docs/logo-dark.png">
    <img src="https://raw.githubusercontent.com/aepasahan/termcard/main/docs/logo-light.png" alt="Termcard" width="318" height="80">
  </picture>
</h1>

**Card template: publish your terminal business card from GitHub.**

No installs. Edit one file, run one workflow, and anyone can meet you with `npx your-name`.

[![Use this template](https://img.shields.io/badge/Use%20this%20template-D7AF5F?style=for-the-badge&logo=github&logoColor=0A0A0B&labelColor=D7AF5F)](https://github.com/new?template_name=card-template&template_owner=termcard)
[![Build it in the browser](https://img.shields.io/badge/Build%20it%20in%20the%20browser-0A0A0B?style=for-the-badge&logo=googlechrome&logoColor=D7AF5F)](https://termcard.dev/build)

[![Check](https://github.com/termcard/card-template/actions/workflows/check.yml/badge.svg)](https://github.com/termcard/card-template/actions/workflows/check.yml)
[![termcard on npm](https://img.shields.io/npm/v/termcard?color=87afd7&label=termcard)](https://www.npmjs.com/package/termcard)
[![Languages](https://img.shields.io/badge/languages-31-D7AF5F)](https://termcard.dev/docs/configuration#languages)
[![Cost](https://img.shields.io/badge/cost-free-brightgreen)](#good-to-know)
[![Template license: MIT](https://img.shields.io/badge/template-MIT-blue)](https://github.com/aepasahan/termcard/blob/main/LICENSE)

<img src="https://raw.githubusercontent.com/aepasahan/termcard/main/docs/demo.gif" width="720" alt="Animated demo: npx aepasahan opens a business card in the terminal, the menu shows a QR code, and a phone scans it and saves the contact">

</div>

## What you get

| | |
|---|---|
| ⌨️ **A card people run** | `npx your-name` opens an interactive card: email you, save your contact, open your links. |
| 📱 **QR codes** | Visitors scan your card with a phone and save the contact in one step. |
| 🌍 **Their language** | The card speaks the visitor's language, right-to-left included. |
| 🤖 **AI-readable** | Assistants with [Termcard's MCP server](https://termcard.dev/mcp) can look you up. |
| 🔄 **Automatic updates** | Edit `card.config.json`, run **Publish**: the version goes up by itself. |
| 🔒 **Yours** | Published from your own npm account. No server in the middle. |

**Prefer the terminal?** `npm create termcard@latest` does the same on your computer.

## ![1](https://img.shields.io/badge/1-D7AF5F?style=flat-square) Create your repository

Click **Use this template › Create a new repository**. The repository name becomes the
command people type, so `janedoe` means `npx janedoe`.

Within a minute the **Set up** workflow names the card after the repository. Its run summary
(Actions tab) tells you whether the name is free on npm. If it's taken, change `name` and
`bin` in `package.json`, for example to `janedoe-card`.

> [!TIP]
> Short, personal names work best: your GitHub username is a good choice.

## ![2](https://img.shields.io/badge/2-D7AF5F?style=flat-square) Make it yours

Edit `card.config.json` on GitHub (the pencil icon), or build the card at
[termcard.dev/build](https://termcard.dev/build) with a live preview, download
`card.config.json` and upload it here.

Every change runs the **Check** workflow. Open its run to see problems, if any, and a preview
of the card. All options: [configuration guide](https://termcard.dev/docs/configuration).

## ![3](https://img.shields.io/badge/3-D7AF5F?style=flat-square) Connect npm (once)

1. Sign in at [npmjs.com](https://www.npmjs.com) (create a free account if you need one).
2. **Access Tokens › Generate New Token › Granular Access Token**: permission *Read and write*,
   packages *All packages* (the card doesn't exist yet), a short expiry is fine.
3. In this repository: **Settings › Secrets and variables › Actions › New repository secret**,
   name `NPM_TOKEN`, paste the token.

## ![4](https://img.shields.io/badge/4-D7AF5F?style=flat-square) Publish

**Actions › Publish to npm › Run workflow.** When the run is green, try it:

```bash
npx your-name
```

To update the card later, edit `card.config.json` and run **Publish to npm** again. The version
number goes up by itself.

> [!IMPORTANT]
> Everything in `card.config.json` is public once published. Only put details you want strangers to see.

## Good to know

- **No token to keep:** after the first publish, add this repository as a
  [trusted publisher](https://docs.npmjs.com/trusted-publishers) on the package's npm settings
  (workflow `publish.yml`), then delete the `NPM_TOKEN` secret. Publishing keeps working.
- **`README.md`** is the page people see on npm; this file is only shown on GitHub.
- **Show it off:** add your card to the [Termcard wall](https://termcard.dev/wall), and it can
  join the [Awesome Termcard](https://github.com/termcard/awesome-termcard) list.
- **Ask your AI assistant about it:** Termcard's [MCP server](https://termcard.dev/mcp) reads
  published cards.
- **Remove it:** `npx termcard remove your-name` takes the card off npm.

---

<div align="center">

Made by [Termcard](https://termcard.dev) · created by [Ahmet Erkan Paşahan](https://github.com/aepasahan)<br>
<sub>The template is MIT licensed. Your card's content stays yours.</sub>

</div>
