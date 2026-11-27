<p align="center"><img src="lib/icon.svg" width="96" alt=""></p>

<h1 align="center">dsh-portal</h1>

<p align="center">English | <a href="README.zh.md">中文</a></p>

A dropdown in the title bar of **DeepSeek Harness (DSH) Desktop on Windows** that switches the whole window between the local DSH and any DSH WebUI you add, such as a DSH running on your Mac or a home server and reached over Tailscale or your LAN.

![A remote DSH fills the window under a slim title bar that holds the reload button and the workspace dropdown](assets/remote-bar.png)

## What you get

- One dropdown at the right end of the title row: **Local** plus every remote you add.
- A remote takes over the whole window. While it is open, a slim title bar replaces the local title row, so the local session title, tabs and menus never sit above the remote's own header. See [Why a slim title bar](#why-a-slim-title-bar).
- A **Reload** button next to the dropdown loads the open remote again and re-checks that it is reachable. It spins while the page loads.
- Remotes are added, edited and removed from the dropdown itself. No config file and no host restart.
- Every row shows its state at a glance. The open workspace has its icon highlighted, and the star marks the workspace a new window opens on. A remote's pencil (edit or remove) appears when you hover the row or reach it with the keyboard. Controls keep fixed columns, so nothing shifts.
- A remote loads the first time you open it and then stays loaded while you work elsewhere, so switching back does not reload it.
- A new window opens on the workspace you pinned with the star, otherwise on the first remote, otherwise on Local. The choice you make inside a window survives a reload of that window.
- On Local nothing changes: the button sits in the free part of the title row and re-measures as the layout changes, so it stays clear of the host's own buttons. It shrinks to an icon when space is tight.
- A remote that cannot be reached shows a status page with **Retry**, **Use local** and **Open anyway**.
- Labels follow the DSH UI language (English or 简体中文).

## Install

In DSH, open **Plugins**, choose **Add plugin**, and enter:

```
github:Vocllum/dsh-portal
```

Or from a terminal:

```sh
dsh plugin --profile desktop add "github:Vocllum/dsh-portal"
```

For DSH Desktop, open it once, quit it fully, run the command, then open it again. If your terminal has no `dsh`, install it from the app menu: **Manage dsh Command…**. Use `--profile web` for `dsh web`.

## Use

1. Open the dropdown and choose **Add remote…**.
2. Enter the address of a DSH WebUI, for example `http://my-mac:3080/`. A missing `http://` is added for you. The name is optional and defaults to the host name.
3. Save. The remote opens at once and becomes the selected workspace.
4. Press a row's star to open that workspace on startup, or hover a remote and press its pencil to edit or remove it.
5. While a remote is open, press the reload button to the left of the dropdown to load the page again. Text you typed in the remote's input box but did not send is lost, as with a browser refresh.

![The dropdown open, listing two remotes and Local](assets/menu-en.png)

## Why a slim title bar

Letting the remote run edge to edge would be tidier, but three things in the title row cannot be handed to a page inside a frame:

- The system draws the window buttons (minimize, maximize, close) on top of the page, over its top-right corner. A remote that reached the top of the window would have its own right-hand buttons hidden under them.
- A page inside an `<iframe>` cannot mark part of itself as a place to drag the window, so without a title bar of our own the window could not be moved by its top edge.
- The dropdown needs a spot that never collides with the remote's own controls.

So while a remote is open, the plugin paints a 40 px bar over the local title row, in the local theme's title color, and hides the local menus, title and buttons under it. The bar holds the reload button and the dropdown, and you can drag the window by it. The window buttons stay where they are, and the remote fills everything below the bar. On Local the title row is left exactly as DSH draws it.

The bar, the dropdown and the remote's frame are mounted on `<body>`, above DSH's own overlay layer. That keeps controls that other skins and plugins float into the title row, such as a session title or view tabs, from showing through the bar.

## Requirements and limits

- Windows DSH Desktop only. Tested with DSH 0.2.2-rc.5. Nothing is shown in the macOS or Linux desktop app or in the browser WebUI.
- A remote is shown in an `<iframe>`. It must be reachable from this PC and must allow framing: no `X-Frame-Options` block and no restrictive `frame-ancestors`. A sign-in that does not work inside a frame, for example one that depends on third-party cookies, will not work here either.
- While a remote is open, the local title bar controls (menus, sidebar and panel buttons) are covered by the bar. Switch to Local to reach them; the remote has its own.
- Only `http://` and `https://` addresses without a user name or password are accepted.
- The reachability check is a plain request to the address. It shows that something answers, not that the page can be framed.
- The list is kept in this app's `localStorage` (key `@vocllum/dsh-portal/settings`) and is not synced between PCs. The workspace chosen in a window is kept in that window's `sessionStorage`.
- An address is saved exactly as you type it, query string included. If it carries a token such as `?token=...`, the token is kept in plain text in local storage and shows again when you edit that remote. Anyone who can read this app's profile folder can read it.
- A remote is embedded with clipboard read and write allowed, and DSH Desktop (0.2.2-rc.5) grants permission requests other than the microphone without asking. Only add DSH servers you trust.
- An `http://` address is not encrypted. Outside a network you trust, use Tailscale or `https://`.

## Uninstall

Remove the plugin in **Plugins**. The stored list stays in local storage and nothing else reads it.

## Development

`npm test` runs the Node checks and `npm run check` the syntax checks. The client is one hand-written file, `lib/client.js`, with no build step.
