"use strict";

const sections = [
  ["profile", "Profile", `// Mohammad Aldaqqa
export const profile = {
  role: "Senior Software Engineer",
  leadership: "Acting Team Leader",
  company: "MadfoatCom",
  focus: "Backend & payments",
  basedIn: "Amman, Jordan",
  languages: ["Arabic (native)", "English (fluent)"]
};`],
  ["experience", "Experience", `// Experience
export const experience = [
  {
    company: "MadfoatCom",
    role: "Acting Team Leader / Senior Software Engineer",
    dates: "Sep 2021 — Present",
    work: [
      "Key contributor to MadfoatCom’s payment infrastructure, enhancing the E-Fawateercom real-time electronic bill presentment and payment gateway.",
      "Led development and integration with Saudi Arabia’s SADAD payment system as an aggregator, ensuring compliance with SAMA standards.",
      "Integrated multiple government authorities with the gateway, automating billing workflows.",
      "Serving as Acting Team Leader while continuing hands-on backend development, leading technical discussions and supporting project delivery.",
      "Mentored and onboarded multiple new engineers, providing technical and domain guidance to accelerate team productivity."
    ],
    impact: {
      multiCurrency: "Expansion into 3+ countries",
      automatedQA: "4× testing efficiency",
      dynamicFees: "10% revenue increase"
    }
  },
  {
    company: "Advanced Business Solutions",
    role: "SAP Software Developer",
    dates: "Sep 2020 — Sep 2021",
    work: [
      "Spearheaded web portal development for sales tracking and rebate management, increasing client yearly profits by at least 15%.",
      "Designed real-time integrations between SAP Business One and Delivery Management Systems for enhanced inventory tracking and inquiries.",
      "Built seamless integration connecting SAP Business One with third-party POS systems, streamlining transaction processes.",
      "Created a self-service Windows password reset portal for domain users, reducing IT support requests and improving user experience."
    ]
  }
];`],
  ["skills", "Skills", `// Technical skills
export const skills = {
  languages: ["C#", "Java", "JavaScript", "C++", "HTML", "CSS"],
  frameworks: [
    ".NET Core", ".NET Framework", "ASP.NET",
    "Entity Framework", "MVC", "LINQ", "Vert.x"
  ],
  databases: ["SQL Server", "MySQL", "Firebase", "SAP HANA"],
  tools: ["Git", "GitHub", "Jira", "Azure", "IIS", "SAP Business One"],
  architecture: ["OOP", "REST", "SOAP", "JWT", "WCF", "XML", "Windows Services"]
};`],
  ["education", "Education", `// Education
export const education = [
  {
    university: "Jordan University of Science and Technology",
    subject: "Software Engineering",
    graduated: "Jun 2020 · Irbid, Jordan",
    gpa: "3.21 / 4.0"
  },
  {
    university: "Masaryk University",
    subject: "Informatics · Erasmus exchange",
    location: "Brno, Czech Republic",
    selection: "Selected as one of only two students from the Faculty of Information Technology to represent JUST"
  }
];`],
  ["projects", "Projects", `// Outside work
export const projects = [
  {
    name: "Tareeqi",
    dates: "Feb — Jun 2020",
    idea: "A carpooling app to share travel costs and cut emissions."
  },
  {
    name: "Computergy",
    dates: "Mar 2019 — Jan 2020",
    role: "Team leader",
    summary: "Led a voluntary initiative helping IT College students at JUST navigate various aspects of their studies."
  }
];`],
  ["contact", "Contact", `// Get in touch
export const contact = {
  email: "mohaldaqqa@gmail.com",
  linkedIn: "linkedin.com/in/mohammad-aldaqqa",
  location: "Amman, Jordan"
};`]
];

const $ = selector => document.querySelector(selector);
const main = $("main"), stage = $(".stage"), hero = $(".hero");
const portrait = $(".portrait"), desk = $(".desk");
const identity = $(".identity"), scene = $(".scene"), orbit = $(".orbit");
const frames = $(".frames"), turn = $(".turn"), surface = turn.getContext("2d");
const machine = $(".machine"), keyboard = $(".keyboard"), bezel = $(".bezel");
const cover = $(".cover"), lidEdge = $(".lid-edge"), baseEdge = $(".base-edge"), lidRim = $(".lid-rim");
const reflection = $(".reflection"), outro = $(".outro"), sheet = $('link[rel="stylesheet"]');
const ide = $(".ide"), viewport = $(".viewport"), paper = $(".paper");
const outline = $("#outline"), jump = $("#jump"), connect = $(".connect");
const progress = $(".progress"), position = $("#position"), hint = $(".hint");
const reader = $(".reader"), reduced = matchMedia("(prefers-reduced-motion: reduce)");
const rows = [], chapters = [];
const caret = document.createElement("span");
caret.className = "caret";
paper.append(caret);

// Keep hyphenated words such as "E-Fawateercom" together when a line wraps.
function glue(parent, text) {
  text.split(/(\w+(?:-\w+)+)/).forEach((part, i) => {
    if (i % 2 === 0) return part && parent.append(part);
    const word = document.createElement("span");
    word.className = "keep";
    word.textContent = part;
    parent.append(word);
  });
}

function addRow(line) {
  const row = document.createElement("div");
  row.className = "row";
  // A wrapped line hangs under its own text: one column past an opening quote, two otherwise.
  const lead = line.search(/\S/);
  if (lead >= 0) row.style.setProperty("--hang", `${lead + (line[lead] === '"' ? 1 : 2)}ch`);
  const tokens = line.split(/(\/\/.*|"[^"]*"|\b(?:export|const)\b|\b\w+(?=:| =))/g);
  tokens.forEach((token, i) => {
    if (!token) return;
    if (i % 2 === 0) return row.append(token);
    const span = document.createElement("span");
    span.className = token.startsWith("//") ? "comment" : token.startsWith('"') ? "literal"
      : ["export", "const"].includes(token) ? "keyword" : "name";
    glue(span, token);
    row.append(span);
  });
  paper.append(row);
  rows.push({ row, line });
}

for (const [id, title, code] of sections) {
  const link = document.createElement("a");
  link.href = `#${id}`;
  link.textContent = title;
  outline.append(link);
  jump.add(new Option(title, id));
  const section = document.createElement("section");
  const heading = document.createElement("h2"), pre = document.createElement("pre");
  heading.textContent = title;
  pre.textContent = code;
  section.append(heading, pre);
  reader.append(section);
  if (rows.length) addRow("");
  const start = rows.length;
  code.split("\n").forEach(addRow);
  chapters.push({ id, link, section, start, end: rows.length - 1 });
}

const clamp = n => Math.max(0, Math.min(n, 1));
const interval = (value, a, b) => clamp((value - a) / (b - a));
const mix = (a, b, t) => a + (b - a) * t;
const move = (x, y, scale = 1) => `translate3d(${x}px,${y}px,0) scale(${scale})`;
const arc = (value, start, end) => (1 - Math.cos(Math.PI * interval(value, start, end))) / 2;
// Eases in from rest over `ramp`, then keeps a steady pace that lands exactly on 1 at `end`.
const glide = (value, start, ramp, end) => {
  const x = value - start, pace = 1 / (end - start - ramp / 2);
  return value >= end ? 1 : x <= 0 ? 0 : x < ramp ? pace * x * x / (2 * ramp) : pace * (x - ramp / 2);
};
// Critically damped spring from rest, normalised to land exactly at x = 1.
const settle = x => (1 - (1 + 6 * x) * Math.exp(-6 * x)) / (1 - 7 * Math.exp(-6));
// render() runs every frame; assigning inert its current value still costs a style recalculation.
const setInert = (element, value) => { if (element.inert !== value) element.inert = value; };
let width, height, unit, cameraEnd, codeEnd, total, viewHeight, lineHeight, panelHeight;
let lastRow, currentChapter, lastStep = -1, frame = 0, knots = [], rewinding = 0, interrupt;
// ready: everything has been measured at least once. failed: the animation broke, so the plain résumé is shown.
let ready = false, failed = false;
const steps = [];

// A fast fling must not skip the story. The picture trails the scroll position by
// a fraction of a second, and the camera and the closing never play faster than
// `play` units a second (a full camera move lasts at least 2.4 s). The typed
// résumé may go faster. Links and "Back to top" still land exactly.
const lag = .08, play = 1.2, skim = 8;
let shown = 0, shownAt = 0, snap = true, calm = Infinity;

// Measure only on layout changes. Cache the caret on each side of soft wraps
// so forward and reverse scrubbing use the exact same typesetting.
function measureCode() {
  const origin = paper.getBoundingClientRect();
  const range = document.createRange();
  lineHeight = parseFloat(getComputedStyle(paper).lineHeight);
  viewHeight = viewport.clientHeight;
  panelHeight = connect.offsetHeight;
  steps.length = 0;
  rows.forEach(({ row, line }, index) => {
    const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    const top = row.getBoundingClientRect().top - origin.top;
    const style = getComputedStyle(row);
    const x = parseFloat(style.paddingLeft) + parseFloat(style.textIndent);
    const start = steps.length;
    let col = 0, node;
    const push = (left, y) => steps.push({ index, col, x: left, y });
    push(x, top);
    while ((node = walker.nextNode())) {
      for (let i = 0; i < node.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect();
        const y = top + Math.floor((rect.top - origin.top - top) / lineHeight + .1) * lineHeight;
        col++;
        push(rect.right - origin.left, y);
      }
    }
    // Short lines and newlines need some scroll distance too.
    for (let i = line.length; i < 12; i++) steps.push(steps.at(-1));
    const bottom = steps.at(-1).y + lineHeight;
    for (let i = start; i < steps.length; i++) {
      steps[i].pan = mix(top, bottom, (i - start) / (steps.length - start));
    }
    Object.assign(rows[index], { start, end: steps.length - 1, top, bottom });
  });
  lastStep = -1;
}

function showCode(amount) {
  const step = Math.round(amount * (steps.length - 1));
  if (step === lastStep) return;
  lastStep = step;
  const { index, col, x, y, pan } = steps[step];
  const chapter = chapters.find(c => index <= c.end) || chapters.at(-1);
  if (chapter !== currentChapter) {
    currentChapter?.link.removeAttribute("aria-current");
    chapter.link.setAttribute("aria-current", "location");
    jump.value = chapter.id;
    currentChapter = chapter;
  }
  if (index !== lastRow) {
    rows[lastRow]?.row.classList.remove("current");
    rows[index].row.classList.add("current");
    lastRow = index;
  }
  const closing = interval(step, rows.at(-4).start, rows.at(-1).end);
  const baseline = Math.min(viewHeight * .78, viewHeight - lineHeight * 2);
  const limit = mix(baseline, Math.min(baseline, viewHeight - panelHeight - lineHeight * 1.5), closing);
  const offset = Math.min(lineHeight, limit - pan);
  paper.style.transform = move(0, offset);
  paper.style.clipPath = `polygon(0 0,100% 0,100% ${y}px,${x + 2}px ${y}px,${x + 2}px ${y + lineHeight}px,0 ${y + lineHeight}px)`;
  caret.style.transform = move(x, y);
  position.textContent = `Ln ${index + 1}, Col ${col + 1}`;
  progress.style.transform = `translateX(${(amount - 1) * 100}%)`;
  connect.style.opacity = closing;
  setInert(connect, closing < .25);
  hint.firstChild.textContent = amount === 1 ? "Scroll to close " : "Scroll to type ";
}

// The atlas contains depth-warped samples of the original portrait only.
// Blend adjacent samples so the camera can stop between frames in either direction.
// It is decoded once, off the scroll path, so the first turn never waits for it.
let atlas;
const fade = surface?.createLinearGradient(0, 0, turn.width, 0);
if (fade) for (const [stop, alpha] of [[0, 0], [.15, 1], [.93, 1], [1, 0]]) fade.addColorStop(stop, `rgba(0,0,0,${alpha})`);

function prepareAtlas() {
  if (atlas || reduced.matches || !surface || !frames.naturalWidth) return;
  atlas = frames;
  window.createImageBitmap?.(frames).then(bitmap => {
    atlas = bitmap;
    frames.remove();
    surface.drawImage(bitmap, 0, 0, turn.width, turn.height, 0, 0, turn.width, turn.height);
  }, () => {});
}

function turnPortrait(p) {
  if (!atlas) prepareAtlas();
  if (!surface || !atlas || p === 0 || p === 1) {
    turn.style.opacity = 0;
    return;
  }
  const at = 24 * p;
  const first = Math.floor(at);
  const draw = i => surface.drawImage(atlas, (i % 5) * turn.width, Math.floor(i / 5) * turn.height,
    turn.width, turn.height, 0, 0, turn.width, turn.height);
  surface.globalAlpha = 1;
  draw(first);
  surface.globalAlpha = at - first;
  draw(first + 1);
  // Soften the side edges on the small canvas, not with a CSS mask on the scaled-up layer.
  surface.globalAlpha = 1;
  surface.globalCompositeOperation = "destination-in";
  surface.fillStyle = fade;
  surface.fillRect(0, 0, turn.width, turn.height);
  surface.globalCompositeOperation = "source-over";
  turn.style.opacity = Math.min(1, at);
}

// Swing into the portrait's shadow, then pass the near shoulder. The desk
// and the live IDE share a projection until the camera is square to the laptop.
function camera(t) {
  const copy = interval(t, 0, .42);
  const sweep = arc(t, 0, .83);
  const rear = arc(t, .48, .86);
  const around = arc(t, .48, 1.52);
  // The pull-back is still settling when the push-in begins, so the camera turns
  // from moving away to moving in without a stop.
  const pull = arc(t, .48, 1.33);
  const zoom = glide(t, 1.03, .45, 2.85);
  const tall = width <= height;
  hero.style.opacity = 1 - copy;
  identity.style.translate = `${-copy * 8}% 0`;
  const pan = width * (tall ? -.095 : -.294) * arc(t, 0, .62);
  const push = 1 + (tall ? 1.28 : 1.08) * sweep ** 2;
  portrait.style.transform = `translateX(-50%) ${move(pan, height * sweep * (tall ? .19 : .045), push)} rotate(${-4 * sweep}deg)`;
  portrait.style.opacity = 1 - rear;
  turnPortrait(arc(t, .08, .86));
  orbit.style.opacity = 1 - copy;
  // A thin vector drawing that scales with the photo: keep it as one layer while it shows.
  orbit.style.willChange = copy < 1 ? "transform" : "auto";
  scene.style.setProperty("--shade", 1 - rear);

  const screen = { x: 608, y: 377, w: 532, h: 319 };
  const fit = Math.min(width / (tall ? 1050 : 1170), height / 940);
  const target = Math.max(width / screen.w, height / screen.h);
  const near = Math.max(width / 490, height / 390);
  // The pull-back stops while the laptop is still large, the frame that shows
  // his back and the screen together, and the push-in starts from there.
  const floor = fit * 1.3;
  const scale = floor * (near / floor) ** (1 - pull) * (target / floor) ** zoom;
  const sw = screen.w * scale, sh = screen.h * scale;
  const cx = width / 2 + mix(654 * scale, Math.min(width * .135, 150 * fit), pull) * (1 - zoom);
  const cy = height / 2 + mix(122 * scale, .01 * height, pull) * (1 - zoom);
  const left = cx - sw / 2, top = cy - sh / 2;
  const yaw = 1 - around;
  const angle = yaw === 0 ? "" : `${move(width/2, height/2)} perspective(${width * 2}px) rotateY(${yaw * 42}deg) rotateZ(${-4 * yaw}deg) ${move(-width/2,-height/2)} `;
  desk.style.transform = zoom === 1 ? "none" : angle + move(left - screen.x * scale, top - screen.y * scale, scale);
  desk.style.opacity = zoom === 1 ? 0 : rear;
  // Crop instead of stretching the editor when the phone is taller than the laptop.
  const ratio = Math.min(1, Math.max(sw / width, sh / height));
  const right = Math.max(0, width - sw / ratio);
  const bottom = Math.max(0, height - sh / ratio);
  ide.style.transform = angle + move(Math.max(0, left), Math.max(0, top), ratio);
  ide.style.clipPath = `inset(0 ${right}px ${bottom}px 0)`;
  ide.style.opacity = rear;
}

// All parts use the same hinge and focal length in a 1000 x 630 local frame.
// The two sides of the lid meet the keyboard at the same projected edge.
function closeLaptop(p) {
  const pull = arc(p, .06, .47);
  const fold = arc(p, .39, .86);
  const settle = arc(p, .59, .98);
  const fill = Math.max(width / 960, height / 580);
  const open = Math.min(width * .00069, height * .00082);
  const shut = Math.min(width * .00069, height * .00061);
  const scale = fill * (open / fill) ** pull * (shut / open) ** settle;
  const cx = width / 2;
  const cy = height / 2 + (317 - 134 * pull) * scale * (1 - settle) + height * .09 * settle;
  const hinge = `${move(cx,cy,scale)} perspective(3200px) `;
  const deckAngle = 70 - 7 * settle;
  const angle = fold * (180 - deckAngle);
  const lid = `${hinge}rotateX(${-angle}deg) translate(-500px,-630px)`;
  const plane = a => `${hinge}rotateX(${a}deg) translateX(-500px)`;
  const edge = (a, offset) => {
    const rad = a * Math.PI / 180;
    const size = scale / (1 - 630 * Math.sin(rad) / 3200);
    return move(cx - 500 * size, cy + (630 * Math.cos(rad) - offset) * size, size);
  };
  // The thickness is a copy of the plane pushed down behind it, so it shares the
  // plane's perspective and rounded corners and only shows below its front edge.
  const rim = (a, thickness) => {
    const rad = a * Math.PI / 180;
    const size = scale / (1 - 630 * Math.sin(rad) / 3200);
    return `translateY(${thickness * Math.sin(rad) * size}px) ${plane(a)} translateY(510px)`;
  };
  keyboard.style.transform = plane(deckAngle);
  baseEdge.style.transform = rim(deckAngle, 12);
  bezel.style.transform = lid;
  cover.style.transform = plane(180 - angle);
  lidRim.style.transform = rim(180 - angle, 6);
  lidRim.style.opacity = interval(angle, 91.5, 92.5);
  lidEdge.style.transform = edge(180 - angle, 6);
  lidEdge.style.opacity = interval(angle, 65, 89) * (1 - interval(angle, 92.5, 93.5));
  reflection.style.transform = move(cx - 850 * scale, cy + 90 * scale, scale) + " scaleX(1.7)";
  const ratio = Math.min(1 / scale, Math.max(960 / width, 580 / height));
  // Keep the last lines, not the top of the file, in view on portrait screens.
  const dx = Math.max(0, (960 - width * ratio) / 2);
  const gap = 580 - height * ratio;
  const dy = gap < 0 ? gap : gap / 2;
  ide.style.transform = `${lid} ${move(20 + dx, 23 + dy, ratio)}`;
  ide.style.clipPath = `inset(${Math.max(0,-dy/ratio)}px ${Math.max(0, width - 960 / ratio)}px 0 0)`;
  ide.style.opacity = 1 - interval(angle, 35, 86);
  const reveal = arc(p, .72, .98);
  outro.style.opacity = reveal;
  outro.style.transform = move(0, (1 - reveal) * 24);
  setInert(outro, reveal < .05);
}

// The scroll position the picture is drawn from.
function follow(target) {
  const now = performance.now(), elapsed = now - shownAt;
  shownAt = now;
  // The first scroll after loading may be the browser restoring the last visit.
  if (snap || rewinding || now < calm) {
    snap = false;
    return shown = target;
  }
  // A slow frame or a long idle pauses the story instead of skipping part of it.
  const seconds = elapsed > 120 ? 1 / 60 : Math.min(elapsed, 50) / 1000;
  const reach = (shown >= cameraEnd && shown < codeEnd ? skim : play) * unit * seconds;
  const step = (target - shown) * (1 - Math.exp(-seconds / lag));
  return shown = Math.abs(target - shown) < .5 ? target : shown + Math.max(-reach, Math.min(reach, step));
}

function render() {
  cancelAnimationFrame(frame);
  frame = 0;
  if (!ready || reduced.matches || failed) return;
  try {
    paint();
  } catch (error) {
    giveUp(error);
  }
}

// A broken animation must never leave a page that cannot be scrolled: show the plain résumé instead.
function giveUp(error) {
  console.error(error);
  if (failed) return;
  failed = true;
  layout();
}

function paint() {
  const target = Math.min(total, Math.max(0, window.scrollY));
  const y = follow(target);
  const t = y >= cameraEnd - 1 ? 2.85 : y / unit;
  const finish = interval(y, codeEnd, total - 1);
  const wasClosing = machine.style.visibility === "visible";
  if (finish > 0) {
    if (!wasClosing) {
      camera(2.85);
      machine.style.visibility = "visible";
    }
    closeLaptop(finish);
  } else {
    machine.style.visibility = "hidden";
    outro.style.opacity = 0;
    setInert(outro, true);
    if (t < 2.85 || ide.inert || wasClosing) camera(t);
  }
  setInert(hero, t >= .42);
  setInert(ide, t < 2.85 || finish > .06);
  const preview = rows[6].end / (steps.length - 1);
  const amount = t < 2.85 ? preview * interval(t, .95, 2.85)
    : mix(preview, 1, interval(y, cameraEnd, codeEnd));
  showCode(amount);
  if (y !== target) frame = requestAnimationFrame(render);
}

function goTo(id, smooth = false) {
  stopRewind();
  const chapter = chapters.find(c => c.id === id);
  if (!chapter && id !== "intro") return;
  if (reduced.matches || failed) {
    (chapter?.section || main).scrollIntoView();
    return;
  }
  if (!chapter && smooth) return rewind();
  let destination = 0;
  if (chapter) {
    const first = rows[chapter.start];
    let row = chapter.end;
    while (row > chapter.start && rows[row].bottom - first.top > viewHeight * .72) row--;
    const start = rows[6].end;
    const fraction = clamp((rows[row].end - start) / (steps.length - 1 - start));
    destination = id === "contact" ? codeEnd : mix(cameraEnd, codeEnd, fraction);
  }
  snap = !smooth;
  window.scrollTo({ top: destination, behavior: smooth ? "smooth" : "instant" });
  if (snap) render();
}

// Map scroll position to and from rewind progress. Each act gets screen time
// rather than its share of the page length.
function through(value, from, to) {
  let i = 1;
  while (i < knots.length - 1 && value > knots[i][from]) i++;
  const a = knots[i - 1], b = knots[i];
  return mix(a[to], b[to], clamp((value - a[from]) / (b[from] - a[from])));
}

// Play the scroll story in reverse instead of jumping to the top.
// Scrolling, touching, or pressing a key gives control back immediately.
// The clock advances at most 50 ms per frame, so a slow frame pauses the
// story instead of skipping part of it.
function rewind() {
  const progress = through(shown, 0, 1);
  if (progress < .001) return window.scrollTo(0, 0);
  // The picture may still be catching up with the scroll, so start from what is on screen.
  window.scrollTo(0, shown);
  const duration = 2200 * Math.sqrt(progress);
  let elapsed = 0, previous, last = window.scrollY;
  const step = now => {
    if (Math.abs(window.scrollY - last) > 2) return stopRewind();
    elapsed += previous === undefined ? 1000 / 60 : Math.min(50, now - previous);
    previous = now;
    const x = Math.min(1, elapsed / duration);
    window.scrollTo(0, x === 1 ? 0 : through(progress * (1 - settle(x)), 1, 0));
    last = window.scrollY;
    render();
    if (x < 1) rewinding = requestAnimationFrame(step);
    else stopRewind();
  };
  interrupt = new AbortController();
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
    window.addEventListener(type, stopRewind, { passive: true, signal: interrupt.signal });
  }
  rewinding = requestAnimationFrame(step);
}

function stopRewind() {
  if (!interrupt) return;
  cancelAnimationFrame(rewinding);
  interrupt.abort();
  interrupt = undefined;
  rewinding = 0;
  if (!frame) frame = requestAnimationFrame(render);
}

function layout() {
  // The stylesheet decides every size measured here, and Safari can start this script before it is applied.
  if (!sheet.sheet) return;
  try {
    arrange();
  } catch (error) {
    giveUp(error);
  }
}

function arrange() {
  const plain = reduced.matches || failed;
  main.className = plain ? "plain" : "animated";
  hero.inert = false;
  ide.inert = true;
  ide.style.transform = paper.style.transform = "none";
  if (plain) {
    snap = true;
    main.style.height = "";
    for (const el of [hero, portrait, identity, orbit, scene, outro]) el.removeAttribute("style");
    outro.inert = false;
    return;
  }
  const reflow = width !== stage.clientWidth || !steps.length;
  // A new layout moves every position, so draw straight from the scroll position.
  if (reflow) snap = true;
  width = stage.clientWidth;
  height = stage.clientHeight;
  unit = Math.max(480, Math.min(960, document.documentElement.clientWidth * .65));
  cameraEnd = unit * 2.85;
  if (reflow) measureCode();
  else {
    viewHeight = viewport.clientHeight;
    panelHeight = connect.offsetHeight;
    lastStep = -1;
  }
  codeEnd = Math.ceil(cameraEnd + steps.length * Math.max(2.15, lineHeight / 12));
  total = codeEnd + Math.round(unit * 2.35);
  // A full rewind takes 2.2 s: the lid reopens by 0.45 s, the typing unwinds by
  // 0.65 s, the push-in unwinds by 1.07 s, the shoulder pass ends at 1.6 s, then
  // the name returns.
  const at = seconds => 1 - settle(seconds / 2.2);
  knots = [[0, 0], [unit * .42, at(1.6)], [unit * 1.28, at(1.07)], [cameraEnd, at(.65)], [codeEnd, at(.45)], [total, 1]];
  // A height the browser cannot use is dropped without a word and leaves nothing to scroll.
  if (!(total > 0)) throw new Error(`Unusable page length: ${total}`);
  main.style.height = `calc(100vh + ${total}px)`;
  main.style.height = `calc(100dvh + ${total}px)`; // browsers without dvh keep the line above
  ready = true;
  render();
}

document.addEventListener("click", event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const exploreByPointer = anchor.classList.contains("explore") && event.detail !== 0;
  goTo(anchor.hash.slice(1), anchor.hash === "#intro" || exploreByPointer);
});
jump.addEventListener("change", () => goTo(jump.value));
window.addEventListener("scroll", () => {
  if (!frame && !rewinding) frame = requestAnimationFrame(render);
}, { passive: true });
window.addEventListener("resize", layout);
window.addEventListener("load", () => { calm = performance.now() + 600; });
frames.addEventListener("load", () => { prepareAtlas(); render(); });
prepareAtlas();
window.addEventListener("hashchange", () => goTo(location.hash.slice(1) || "intro"));
reduced.addEventListener("change", () => { window.scrollTo(0, 0); layout(); });
function boot() {
  layout();
  document.fonts.ready.then(() => {
    steps.length = 0;
    layout();
    if (location.hash) goTo(location.hash.slice(1));
  });
}
if (sheet.sheet) boot();
else sheet.addEventListener("load", boot, { once: true });

// Decode the other large images while the visitor is still reading the intro.
(window.requestIdleCallback || (run => setTimeout(run, 300)))(() => {
  for (const image of [desk, Object.assign(new Image(), { src: "assets/keyboard.webp" })]) image.decode?.().catch(() => {});
}, { timeout: 2000 });

// Quiet visitor count in the outro. It counts once per browser and only on the live
// site, so previews, tests and the offline copy never change the number. Opening the
// site once with ?nocount keeps that browser out of the count.
(() => {
  const site = "maldaqqa.github.io", label = $("#visitors");
  if (!label || location.hostname !== site) return;
  const memory = {
    read: () => { try { return localStorage.getItem("visitor-counted"); } catch { return null; } },
    write: value => { try { localStorage.setItem("visitor-counted", value); return true; } catch { return false; } },
    clear: () => { try { localStorage.removeItem("visitor-counted"); } catch {} }
  };
  if (new URLSearchParams(location.search).has("nocount")) memory.write("skip");
  const automated = navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse/i.test(navigator.userAgent);
  // Without working storage a visit can't be remembered, so it is only read, never counted.
  const counting = !automated && memory.read() === null && memory.write("1");
  fetch(`https://abacus.jasoncameron.dev/${counting ? "hit" : "get"}/${site}/visitors`, {
    cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer"
  })
    .then(response => response.ok ? response.json() : Promise.reject())
    .then(({ value }) => {
      if (!Number.isInteger(value) || value < 0) return Promise.reject();
      label.textContent = `${value.toLocaleString("en-US")} ${value === 1 ? "visitor" : "visitors"}`;
    })
    .catch(() => { if (counting) memory.clear(); });
})();
