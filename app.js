import * as Tone from "https://cdn.jsdelivr.net/npm/tone@15.1.22/+esm";

const KEYS = [
  ..."ZXCVBNMASDFGHJKLQWERTYUIOP1234567890",
];

const KEY_LAYOUT = [
  [
    { label: "`", span: 2, kind: "special" },
    ...["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((key) => ({ key, span: 2 })),
    { label: "-", span: 2, kind: "special" }, { label: "=", span: 2, kind: "special" },
    { label: "backspace", span: 4, kind: "special" },
  ],
  [
    { label: "tab", span: 3, kind: "special" },
    ...[..."QWERTYUIOP"].map((key) => ({ key, span: 2 })),
    { label: "[", span: 2, kind: "special" }, { label: "]", span: 2, kind: "special" },
    { label: "\\", span: 3, kind: "special" }, { gap: 2 },
  ],
  [
    { label: "caps", span: 4, kind: "special" },
    ...[..."ASDFGHJKL"].map((key) => ({ key, span: 2 })),
    { label: ";", span: 2, kind: "special" }, { label: "'", span: 2, kind: "special" },
    { label: "return", span: 4, kind: "special" }, { gap: 2 },
  ],
  [
    { label: "shift", span: 5, kind: "special" },
    ...[..."ZXCVBNM"].map((key) => ({ key, span: 2 })),
    { label: ",", span: 2, kind: "special" }, { label: ".", span: 2, kind: "special" }, { label: "/", span: 2, kind: "special" },
    { label: "shift", span: 5, kind: "special" }, { gap: 2 },
  ],
  [
    { label: "ctrl", span: 3, kind: "special" }, { label: "os", span: 3, kind: "special" }, { label: "alt", span: 3, kind: "special" },
    { label: "", span: 12, kind: "special space-key" }, { label: "alt", span: 3, kind: "special" },
    { label: "os", span: 3, kind: "special" }, { label: "ctrl", span: 3, kind: "special" },
  ],
];

const frequencies = new Map(KEYS.map((key) => [key, 0]));
const pressedKeys = new Set();
const activePresses = new Map();
const keyElements = new Map();
const keyboard = document.querySelector("#keyboard");
const tuningSelect = document.querySelector("#tuning-select");
const editButton = document.querySelector("#edit-button");
const saveButton = document.querySelector("#save-button");
const sustainButton = document.querySelector("#sustain-button");
const activeCount = document.querySelector("#active-count");
const keyboardHint = document.querySelector("#keyboard-hint");
const noteMessage = document.querySelector("#note-message");
const themeSwitch = document.querySelector("#theme-switch");

let editing = false;
let sustain = false;
let audio;
let audioPromise;
let tuningDiscoveryWarning = "";

function makeKey(item) {
  if (item.gap) {
    const gap = document.createElement("span");
    gap.className = "key gap";
    gap.style.gridColumn = `span ${item.gap}`;
    return gap;
  }

  const element = document.createElement("button");
  element.type = "button";
  element.className = `key${item.kind ? ` ${item.kind}` : ""}`;

  const label = document.createElement("span");
  label.className = "key-label";
  label.textContent = item.key ?? item.label;
  element.append(label);

  if (item.key) {
    element.dataset.key = item.key;
    element.setAttribute("aria-label", `${item.key}, ${formatFrequency(frequencies.get(item.key))} hertz`);
    const frequency = document.createElement("span");
    frequency.className = "key-frequency";
    element.append(frequency);
    keyElements.set(item.key, element);
    const wrapper = document.createElement("div");
    wrapper.className = "key-wrap";
    wrapper.style.gridColumn = `span ${item.span}`;
    wrapper.append(element);
    element.addEventListener("pointerdown", (event) => {
      if (editing) return;
      event.preventDefault();
      startNote(item.key);
    });
    element.addEventListener("pointerup", () => stopNote(item.key));
    element.addEventListener("pointercancel", () => stopNote(item.key));
    element.addEventListener("pointerleave", (event) => {
      if (event.buttons !== 0) stopNote(item.key);
    });
    element.addEventListener("click", (event) => {
      if (!editing) return;
      event.preventDefault();
      const input = wrapper.querySelector("input");
      if (input) input.focus();
    });
    return wrapper;
  }
  element.style.gridColumn = `span ${item.span}`;
  return element;
}

function renderKeyboard() {
  keyboard.replaceChildren(...KEY_LAYOUT.flatMap((row) => {
    return row.map(makeKey);
  }));
  refreshKeys();
}

function formatFrequency(value) {
  return value === 0 ? "—" : `${Number(value.toFixed(2))}`;
}

function refreshKeys() {
  for (const [key, element] of keyElements) {
    const value = frequencies.get(key);
    const wrapper = element.parentElement;
    const existingInput = wrapper.querySelector("input");
    element.classList.toggle("is-editing", editing);
    element.classList.toggle("is-muted", value === 0);
    element.setAttribute("aria-label", `${key}, ${formatFrequency(value)} hertz${editing ? ", edit frequency" : ""}`);
    if (editing) {
      if (!existingInput) {
        const input = document.createElement("input");
        input.className = "key-frequency-input";
        input.type = "number";
        input.min = "0";
        input.max = "20000";
        input.step = "any";
        input.inputMode = "decimal";
        input.setAttribute("aria-label", `${key} frequency in hertz`);
        input.addEventListener("click", (event) => event.stopPropagation());
        input.addEventListener("pointerdown", (event) => event.stopPropagation());
        input.addEventListener("change", () => setFrequency(key, input.value));
        input.addEventListener("keydown", (event) => {
          if (event.key === "Enter") input.blur();
        });
        wrapper.append(input);
      }
      existingInput ? existingInput.value = String(value) : wrapper.querySelector("input").value = String(value);
    } else {
      existingInput?.remove();
      let label = element.querySelector(".key-frequency");
      if (!label) {
        label = document.createElement("span");
        label.className = "key-frequency";
        element.append(label);
      }
      label.textContent = formatFrequency(value);
    }
  }
}

function setFrequency(key, inputValue) {
  const value = Number(inputValue);
  if (inputValue.trim() === "" || !Number.isFinite(value) || value < 0 || value > 20000) {
    noteMessage.textContent = "Enter a frequency from 0 to 20,000 Hz.";
    const input = keyElements.get(key).parentElement.querySelector("input");
    input.value = String(frequencies.get(key));
    return;
  }
  frequencies.set(key, value);
  saveButton.hidden = false;
  refreshKeys();
  noteMessage.textContent = `${key} is now tuned to ${formatFrequency(value)} Hz.`;
}

function loadTone() {
  const startPromise = Tone.start();
  if (!audioPromise) {
    audioPromise = startPromise.then(() => {
      const synth = new Tone.PolySynth(Tone.Synth, {
        maxPolyphony: 36,
        oscillator: { type: "sine" },
        envelope: { attack: 0.015, decay: 0.08, sustain: 0.65, release: 0.28 },
      });
      synth.volume.value = -12;
      synth.connect(new Tone.Limiter(-3).toDestination());
      audio = { Tone, synth };
      noteMessage.textContent = "Sound is ready. Play a note or explore a different tuning.";
      return audio;
    }).catch((error) => {
      audioPromise = undefined;
      throw error;
    });
  }
  return Promise.all([startPromise, audioPromise]).then(([, engine]) => engine);
}

async function startNote(key) {
  if (editing || pressedKeys.has(key)) return;
  const frequency = frequencies.get(key);
  if (!frequency) {
    noteMessage.textContent = `${key} is silent in this tuning. Edit its frequency to add a note.`;
    return;
  }
  pressedKeys.add(key);
  const pressId = Symbol(key);
  activePresses.set(key, pressId);
  keyElements.get(key).classList.add("is-playing");
  activeCount.textContent = String(pressedKeys.size);
  try {
    const { Tone, synth } = await loadTone();
    synth.triggerAttack(frequency, Tone.now());
    if (activePresses.get(key) !== pressId) releaseNote(frequency);
  } catch (error) {
    pressedKeys.delete(key);
    activePresses.delete(key);
    keyElements.get(key).classList.remove("is-playing");
    activeCount.textContent = String(pressedKeys.size);
    noteMessage.textContent = `Audio could not start: ${error.message}`;
  }
}

function stopNote(key) {
  if (!pressedKeys.delete(key)) return;
  activePresses.delete(key);
  keyElements.get(key)?.classList.remove("is-playing");
  activeCount.textContent = String(pressedKeys.size);
  if (audio) releaseNote(frequencies.get(key));
}

function releaseNote(frequency) {
  audio.synth.set({ envelope: { release: sustain ? 3 : 0.28 } });
  audio.synth.triggerRelease(frequency, audio.Tone.now());
}

function setEditing(value) {
  editing = value;
  if (editing) {
    for (const key of [...pressedKeys]) stopNote(key);
  }
  editButton.setAttribute("aria-pressed", String(editing));
  keyboardHint.textContent = editing ? "EDIT FREQUENCIES BELOW · PLAYING IS PAUSED" : "PLAY WITH YOUR KEYBOARD OR CLICK A KEY";
  noteMessage.textContent = editing
    ? "Edit mode is on. Set any key to 0–20,000 Hz; 0 makes it silent."
    : "Tap any key to start the instrument. Sound begins after your first interaction.";
  refreshKeys();
}

function parseTuning(text, name) {
  const rows = text.trim().split(/\r?\n/).filter(Boolean);
  if (rows.length < KEYS.length + 1 || !/^key\s+frequency$/i.test(rows[0].trim())) {
    throw new Error(`${name} must start with “Key Frequency” and contain all 36 keys.`);
  }
  const parsed = new Map();
  for (const row of rows.slice(1)) {
    const parts = row.trim().split(/[\t, ]+/);
    const key = parts[0]?.toUpperCase();
    const value = Number(parts[1]);
    if (!KEYS.includes(key) || !Number.isFinite(value) || value < 0 || value > 20000 || parsed.has(key)) {
      throw new Error(`${name} has an invalid or duplicate key entry: ${row}`);
    }
    parsed.set(key, value);
  }
  if (parsed.size !== KEYS.length) throw new Error(`${name} must define each of the 36 keys exactly once.`);
  return parsed;
}

async function discoverTunings() {
  let listing = null;
  try {
    listing = await githubTuningListing();
  } catch (error) {
    tuningDiscoveryWarning = `Live tuning discovery failed (${error.message}); showing the local catalog.`;
  }
  if (listing) {
    const choices = listing.filter((file) => file.name.toLowerCase().endsWith(".txt") && file.type === "file");
    if (choices.length) {
      tuningSelect.replaceChildren(...choices.map((file) => {
        const option = document.createElement("option");
        option.value = file.download_url;
        option.textContent = file.name.replace(/\.txt$/i, "");
        option.dataset.filename = file.name;
        return option;
      }));
      const initial = choices.find((file) => file.name === "PianoC4.txt");
      if (initial) tuningSelect.value = initial.download_url;
      return;
    }
  }
  const manifestResponse = await fetch("./Tunings/index.json");
  if (!manifestResponse.ok) throw new Error(`Tuning catalog could not be loaded (${manifestResponse.status}).`);
  const filenames = await manifestResponse.json();
  tuningSelect.replaceChildren();
  for (const filename of filenames) {
    if (filename === "index.json" || !filename.toLowerCase().endsWith(".txt")) continue;
    const option = document.createElement("option");
    option.value = `./Tunings/${encodeURIComponent(filename)}`;
    option.textContent = filename.replace(/\.txt$/i, "");
    option.dataset.filename = filename;
    tuningSelect.append(option);
  }
  const pianoTuning = [...tuningSelect.options].find((option) => option.dataset.filename === "PianoC4.txt");
  if (pianoTuning) tuningSelect.value = pianoTuning.value;
  if (!tuningDiscoveryWarning && listing) {
    tuningDiscoveryWarning = "No tuning files were found in the repository folder; showing the local catalog.";
  }
}

async function githubTuningListing() {
  const hostname = window.location.hostname;
  if (!hostname.endsWith(".github.io")) return null;
  const owner = hostname.slice(0, -".github.io".length);
  const segments = window.location.pathname.split("/").filter(Boolean);
  const repository = segments[0] || `${owner}.github.io`;
  const response = await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/contents/Tunings`);
  if (response.status === 404) throw new Error("The GitHub repository or Tunings folder could not be found.");
  if (!response.ok) throw new Error(`GitHub tuning discovery failed (${response.status}).`);
  return response.json();
}

async function selectTuning() {
  const selected = tuningSelect.selectedOptions[0];
  if (!selected) return;
  try {
    const response = await fetch(selected.value);
    if (!response.ok) throw new Error(`Could not load ${selected.dataset.filename} (${response.status}).`);
    const tuning = parseTuning(await response.text(), selected.dataset.filename);
    for (const key of [...pressedKeys]) stopNote(key);
    frequencies.clear();
    for (const key of KEYS) frequencies.set(key, tuning.get(key));
    saveButton.hidden = true;
    refreshKeys();
    noteMessage.textContent = `${selected.textContent} loaded · ${KEYS.length} keys ready to play.`;
  } catch (error) {
    noteMessage.textContent = `Tuning could not be loaded: ${error.message}`;
  }
}

function downloadTuning() {
  const lines = ["Key\tFrequency", ...KEYS.map((key) => `${key}\t${frequencies.get(key)}`)];
  const blob = new Blob([`${lines.join("\n")}\n`], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "NewTuning.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  noteMessage.textContent = "Your tuning has been downloaded as NewTuning.txt.";
}

function handleKeyboardDown(event) {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || editing) return;
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName))) return;
  const key = event.key.length === 1 ? event.key.toUpperCase() : "";
  if (!frequencies.has(key)) return;
  event.preventDefault();
  startNote(key);
}

function handleKeyboardUp(event) {
  const key = event.key.length === 1 ? event.key.toUpperCase() : "";
  if (frequencies.has(key)) stopNote(key);
}

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeSwitch.setAttribute("aria-checked", String(dark));
  themeSwitch.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
  try {
    localStorage.setItem("regayov-theme", dark ? "dark" : "light");
  } catch (error) {
    noteMessage.textContent = `Theme preference could not be saved: ${error.message}`;
  }
}

renderKeyboard();
editButton.addEventListener("click", () => setEditing(!editing));
saveButton.addEventListener("click", downloadTuning);
sustainButton.addEventListener("click", () => {
  sustain = !sustain;
  sustainButton.setAttribute("aria-pressed", String(sustain));
  noteMessage.textContent = sustain ? "Sustain is on. Released notes fade out over 3 seconds." : "Sustain is off.";
});
themeSwitch.addEventListener("click", () => setTheme(document.documentElement.dataset.theme !== "dark"));
tuningSelect.addEventListener("change", selectTuning);
window.addEventListener("keydown", handleKeyboardDown);
window.addEventListener("keyup", handleKeyboardUp);
window.addEventListener("blur", () => {
  for (const key of [...pressedKeys]) stopNote(key);
});

try {
  setTheme(localStorage.getItem("regayov-theme") === "dark");
} catch (error) {
  setTheme(false);
  noteMessage.textContent = `Theme preference could not be loaded: ${error.message}`;
}

try {
  await discoverTunings();
  await selectTuning();
  if (tuningDiscoveryWarning) noteMessage.textContent = `${noteMessage.textContent} ${tuningDiscoveryWarning}`;
} catch (error) {
  noteMessage.textContent = `Tunings could not be discovered: ${error.message}`;
}
