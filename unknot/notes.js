// "Show where it hurts": photos with crosses, short videos and voice notes.
// Everything is saved in IndexedDB, a small database inside this browser.
// Nothing is uploaded.

/* ---------- 1. the database ---------- */
function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("unknot", 1);
    req.onupgradeneeded = () =>
      req.result.createObjectStore("notes", { keyPath: "id" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
// Runs one database action, such as "getAll", "put" or "delete".
async function notesDb(action, value) {
  const db = await openDb();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(
        "notes",
        action === "getAll" ? "readonly" : "readwrite",
      );
      const req = tx.objectStore("notes")[action](value);
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

/* ---------- 2. the screen ---------- */
let draft = null; // the note being made: { kind, blob, marks, text }
let recorder = null;
let urls = []; // temporary links to photos and recordings, tidied up on each redraw
const toUrl = (blob) => {
  const u = URL.createObjectURL(blob);
  urls.push(u);
  return u;
};
const escapeHtml = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const KINDS = { photo: "Photo", video: "Video", voice: "Voice note" };

V.notes = () => {
  setTimeout(drawNotes);
  return `<div class="stack" style="max-width:820px"><h1>Show where it hurts</h1>
    <p>Take a photo and put a cross on the sore spot, film it, or say it out loud. It helps you find the same spot again and see if it moves.</p>
    <div class="row">
      <button class="opt" data-do="addPhoto">Photo<small>tap to mark the spot</small></button>
      <button class="opt" data-do="addVideo">Short video<small>show where it’s tight</small></button>
      <button class="opt" data-do="addVoice">Voice note<small>say what you feel</small></button>
    </div>
    <p class="muted">For your back, ask someone to take it or use the timer in your camera app. Everything stays on this device, and the app doesn’t examine it.</p>
    <p id="noteMsg" role="status"></p>
    <div id="draft"></div>
    <div id="noteList" class="stack"></div></div>`;
};

function media(note) {
  const url = toUrl(note.blob);
  if (note.kind === "voice") return `<audio controls src="${url}"></audio>`;
  if (note.kind === "video")
    return `<video controls playsinline src="${url}"></video>`;
  const crosses = note.marks
    .map(
      (m) =>
        `<i class="cross" style="left:${m.x * 100}%;top:${m.y * 100}%"></i>`,
    )
    .join("");
  return `<div class="photo"><img src="${url}" alt="Your photo, with ${note.marks.length} marked">${crosses}</div>`;
}

async function drawNotes() {
  if (!$("#draft")) return;
  drawDraft();
  let notes = [];
  try {
    notes = await notesDb("getAll");
  } catch {
    noteMessage(
      "This browser won’t let the app save here. Private browsing can cause that.",
    );
  }
  if (!$("#noteList")) return;
  $("#noteList").innerHTML = notes
    .sort((a, b) => b.id - a.id)
    .map(
      (
        n,
      ) => `<article class="stack" style="gap:10px"><h3>${KINDS[n.kind]}, ${new Date(n.id).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</h3>
        ${media(n)}${n.text ? `<p>${escapeHtml(n.text)}</p>` : ""}
        <div><button class="plain" data-do="deleteNote" data-id="${n.id}">Delete</button></div></article>`,
    )
    .join("");
}

function drawDraft() {
  const box = $("#draft");
  if (!box) return;
  if (!draft) return (box.innerHTML = "");
  if (draft.kind === "recording") {
    box.innerHTML = `<div class="warn stack"><h3>Recording <span id="recTime">0</span> seconds</h3><p>Say which side, where it is, and what it feels like.</p><div><button class="go" data-do="stopVoice">Finish recording</button></div></div>`;
    return;
  }
  box.innerHTML = `<div class="stack">${draft.kind === "photo" ? "<h2>Tap where it’s sore</h2>" : ""}${media(draft)}
    ${draft.kind === "photo" ? `<div><button class="opt" data-do="undoMark">Undo last cross</button></div>` : ""}
    <label>Anything to add?<textarea id="noteText" rows="2">${escapeHtml(draft.text)}</textarea></label>
    <div class="row"><button class="go" data-do="saveNote">Save note</button><button class="plain" data-do="dropNote">Don’t save</button></div></div>`;
}
const noteMessage = (t) => $("#noteMsg") && ($("#noteMsg").textContent = t);
function newDraft(kind, blob) {
  draft = { kind, blob, marks: [], text: "" };
  noteMessage("");
  drawDraft();
}

/* ---------- 3. photo and video ---------- */
// Opens the phone's own camera or photo picker.
function pickFile(accept, done) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = accept;
  input.onchange = () => input.files[0] && done(input.files[0]);
  input.click();
}
// Shrinks a photo so it saves quickly.
async function shrink(file) {
  const img = new Image();
  const url = URL.createObjectURL(file);
  try {
    img.src = url;
    await img.decode();
    const scale = Math.min(
      1,
      1400 / Math.max(img.naturalWidth, img.naturalHeight),
    );
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.85));
    if (!blob) throw new Error("no image");
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}
document.addEventListener("click", (e) => {
  const photo = e.target.closest("#draft .photo");
  if (!photo || !draft) return;
  const box = photo.getBoundingClientRect();
  draft.marks.push({
    x: (e.clientX - box.left) / box.width,
    y: (e.clientY - box.top) / box.height,
  });
  drawDraft();
});
document.addEventListener("input", (e) => {
  if (e.target.id === "noteText" && draft) draft.text = e.target.value;
});

/* ---------- 4. voice ---------- */
async function recordVoice() {
  if (recorder) return;
  let mic;
  try {
    mic = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    return noteMessage(
      "The microphone is off for this app. Allow it in your browser or phone settings, then try again.",
    );
  }
  if (!$("#draft")) return mic.getTracks().forEach((t) => t.stop());
  const chunks = [];
  const started = Date.now();
  recorder = new MediaRecorder(mic);
  recorder.ondataavailable = (e) => chunks.push(e.data);
  draft = { kind: "recording" };
  noteMessage("");
  drawDraft();
  const clock = setInterval(() => {
    const secs = Math.floor((Date.now() - started) / 1000);
    if ($("#recTime")) $("#recTime").textContent = secs;
    // Stop at two minutes, or if you leave the screen.
    if ((secs >= 120 || !$("#recTime")) && recorder?.state === "recording")
      recorder.stop();
  }, 250);
  recorder.onstop = () => {
    clearInterval(clock);
    mic.getTracks().forEach((t) => t.stop());
    const type = recorder.mimeType;
    recorder = null;
    newDraft("voice", new Blob(chunks, { type }));
  };
  recorder.start();
}

/* ---------- 5. buttons ---------- */
// Don't replace a note that hasn't been saved yet.
function canStart() {
  if (!draft) return true;
  noteMessage("Save or discard the note below first.");
  return false;
}
Object.assign(DO, {
  addPhoto() {
    if (canStart())
      pickFile("image/*", async (file) => {
        try {
          newDraft("photo", await shrink(file));
        } catch {
          noteMessage("That photo couldn’t be opened. Try a JPEG or PNG.");
        }
      });
  },
  addVideo() {
    if (canStart())
      pickFile("video/*", (file) => {
        if (file.size > 100e6)
          return noteMessage(
            "That video is too big. Keep it to about 20 seconds.",
          );
        newDraft("video", file);
      });
  },
  addVoice() {
    if (canStart()) recordVoice();
  },
  stopVoice() {
    if (recorder?.state === "recording") recorder.stop();
  },
  undoMark() {
    draft.marks.pop();
    drawDraft();
  },
  dropNote() {
    draft = null;
    drawDraft();
  },
  async saveNote() {
    try {
      await notesDb("put", { ...draft, id: Date.now() });
      navigator.storage?.persist?.(); // ask the browser not to clear it
      draft = null;
      await drawNotes();
      noteMessage("Saved on this device.");
    } catch {
      noteMessage(
        "That didn’t save. Your phone may be low on space, so try a shorter video or delete an old note.",
      );
    }
  },
  async deleteNote(button) {
    if (!confirm("Delete this note? This can’t be undone.")) return;
    await notesDb("delete", +button.dataset.id);
    drawNotes();
  },
});
