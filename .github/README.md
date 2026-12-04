# Termcard card template

Publish your own terminal business card from GitHub, without installing anything.
When you're done, anyone can run `npx your-name` and get your card: a menu to email you,
save your contact, scan a QR code or open your links, in their own language.

**Prefer the terminal?** `npm create termcard@latest` does the same on your computer.

## 1. Create your repository

Click **Use this template › Create a new repository**. The repository name becomes the
command people type, so `janedoe` means `npx janedoe`.

Within a minute the **Set up** workflow names the card after the repository. Its run summary
(Actions tab) tells you whether the name is free on npm. If it's taken, change `name` and
`bin` in `package.json`, for example to `janedoe-card`.

## 2. Make it yours

Edit `card.config.json` on GitHub (the pencil icon), or build the card at
[termcard.dev/build](https://termcard.dev/build) with a live preview, download
`card.config.json` and upload it here.

Every change runs the **Check** workflow. Open its run to see problems, if any, and a preview
of the card. All options: [configuration guide](https://termcard.dev/docs/configuration).

## 3. Connect npm (once)

1. Sign in at [npmjs.com](https://www.npmjs.com) (create a free account if you need one).
2. **Access Tokens › Generate New Token › Granular Access Token**: permission *Read and write*,
   packages *All packages* (the card doesn't exist yet), a short expiry is fine.
3. In this repository: **Settings › Secrets and variables › Actions › New repository secret**,
   name `NPM_TOKEN`, paste the token.

## 4. Publish

**Actions › Publish to npm › Run workflow.** When the run is green, try `npx your-name`.

To update the card later, edit `card.config.json` and run **Publish to npm** again. The version
number goes up by itself.

## Good to know

- **No token to keep:** after the first publish, add this repository as a
  [trusted publisher](https://docs.npmjs.com/trusted-publishers) on the package's npm settings
  (workflow `publish.yml`), then delete the `NPM_TOKEN` secret. Publishing keeps working.
- **What's public:** everything in `card.config.json`. Only put details you want strangers to see.
- **`README.md`** is the page people see on npm; this file is only shown on GitHub.
- **Show it off:** add your card to the [Termcard wall](https://termcard.dev/wall), and it can
  join the [Awesome Termcard](https://github.com/termcard/awesome-termcard) list.
- **Ask your AI assistant about it:** Termcard's [MCP server](https://termcard.dev/mcp) reads
  published cards.
- **Remove it:** `npx termcard remove your-name` takes the card off npm.

Made by [Termcard](https://termcard.dev) · template MIT licensed · your card's content stays yours.
