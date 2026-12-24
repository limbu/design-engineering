# Unknot

A self-massage trainer for knots all over the body: 15 spots, front and back. Runs locally, no account, no server.

**Run it:** double-click `index.html`, or open the folder in VS Code and use Live Server.

**Put it on your phone:** host the folder on GitHub Pages, open the link on the phone, then:
- iPhone: in Safari, Share, then Add to Home Screen.
- Android: in Chrome, menu, then Add to Home screen or Install app.

**Native iPhone and iPad app:** open `ios/Unknot.xcodeproj` in Xcode, choose your team under Signing & Capabilities, pick your device and press Run. With a free Apple account it stops opening after 7 days; press Run again to renew it.

**Learn from it:** open this folder in Claude Code (`cd unknot`, then `claude`) and say: "Start lesson 1 in LEARN.md".

| File | What it holds |
| --- | --- |
| `index.html` | The page shell: header, navigation, one empty `<main>` |
| `style.css` | All the styling, with colours as variables at the top |
| `data.js` | All the words: spots, tools, steps, videos, quiz |
| `app.js` | State, drawings, timer, voice and screens |
| `notes.js` | Photos with crosses, videos and voice notes, saved on the device |
| `ios/` | The native app: a small Swift shell around the same files |
| `pwa.js`, `sw.js`, `manifest.webmanifest` | What makes it installable, offline and full screen |

Unknot teaches self-massage. It does not diagnose pain. See "When not to" in the app.
