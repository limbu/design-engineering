# Unknot: working notes for Claude Code

A local self-massage trainer. The owner is a product designer with an HTML and CSS background who is learning JavaScript, React and TypeScript to become a design engineer. This project is for learning as much as for using.

## How to work here
- Teach as you build. Before a change, say in two or three sentences what you will do and which concept it uses.
- Make small changes, one concept at a time. Then point to the lines that matter.
- During a lesson, let the owner try first. Offer a hint before the answer, and only write the full solution when asked.
- End each lesson with one short question that checks understanding.
- Follow the order in LEARN.md. Tick a lesson off only when the owner says it is done.

## Rules for the product
- MVP scope. Visual polish comes later and belongs to the owner.
- It must keep running locally with no account and no server-side code.
- Keep the safety content: the "When not to" screen, the Stop button, and staying off the spine and the front and sides of the neck. Check any new health advice against a reliable source such as the NHS.
- Photos, videos and voice notes stay on the device (IndexedDB, `notes.js`). Never upload them.
- The log stays in the browser (localStorage, keys start with `unknot.`).

## Code map
- `data.js`: content only. `app.js`: state in `S`, screens in `V`, button actions in `DO`, and `render()` redraws `<main>`.
- Check changes by opening `index.html`: pick a spot, run a session, save it, reload, and confirm the log is still there.
