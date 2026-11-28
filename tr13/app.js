"use strict";
// Flow per sentence: Persian audio -> wait for a tap -> Turkish text + audio (replay at will) -> next.
const $ = (id) => document.getElementById(id);
const { cards, sections } = window.LESSON;
const STORE = `${window.LESSON.code.toLowerCase()}.index`;
const audio = new Audio();
const num = (n) => n.toLocaleString("fa-IR");
let index = 0;
let revealed = false;
let playing = 0; // id of the latest play request; errors from older ones are ignored

const load = () => { try { return Number(localStorage.getItem(STORE)) || 0; } catch { return 0; } };
const save = (i) => { try { localStorage.setItem(STORE, String(i)); } catch { /* private mode */ } };

// label for what the teacher's audio does not have ("" when both clips exist)
const gap = (c) => c.faAudio && c.trAudio ? "" : c.trAudio ? "بدون فارسی" : c.faAudio ? "بدون ترکی" : "بدون صدا";

function play(lang) {
  const id = ++playing;
  audio.pause();
  $("msg").textContent = "";
  const src = cards[index][lang + "Audio"];
  if (!src) return; // the card already says so
  audio.src = src;
  audio.play().catch(() => {
    if (id === playing) $("msg").textContent = "پخش نشد؛ دکمهٔ صدا را بزن.";
  });
}

function render() {
  const c = cards[index];
  $("section").textContent = sections[c.section];
  $("count").textContent = `جملهٔ ${num(index + 1)} از ${num(cards.length)}`;
  $("bar").value = (index + 1) / cards.length;
  $("fa").textContent = c.fa;
  // Turkish text is not put in the page before the tap
  $("tr").textContent = revealed ? c.tr : "";
  $("tr-line").hidden = !revealed;
  const unconfirmed = c.unconfirmed.length ? " · صدا هنوز تأیید نشده" : "";
  $("key").textContent = c.key + unconfirmed;
  $("card").classList.toggle("waiting", !revealed);
  $("na").textContent = gap(c);
  $("na").hidden = !gap(c);
  $("show").hidden = revealed;
  $("show").textContent = c.trAudio ? "نمایش و پخش ترکی" : "نمایش ترکی";
  // no clip, no player
  $("again-tr").hidden = !revealed || !c.trAudio;
  $("again-fa").hidden = !c.faAudio;
  $("prev").disabled = index === 0;
  $("next").textContent = index === cards.length - 1 ? "پایان" : "بعدی";}

function go(i) {
  index = i;
  revealed = false;
  save(index);
  render();
  $("card").scrollTop = 0;
  play("fa");
}

function reveal() {
  if (revealed) return;
  revealed = true;
  render();
  play("tr");
}

function open(i) {
  $("start").hidden = true;
  $("player").hidden = false;
  go(i);
}

function home() {
  playing++;
  audio.pause();
  $("player").hidden = true;
  $("start").hidden = false;
  const saved = load();
  const has = saved > 0 && saved < cards.length;
  $("resume").hidden = !has;
  if (has) $("resume").textContent = `ادامه از جملهٔ ${num(saved + 1)}`;
  $("begin").classList.toggle("primary", !has);
}

// the lesson list is one folder up on the web; the Android app has no list
if (location.protocol.startsWith("http")) document.querySelectorAll(".to-list").forEach((a) => { a.hidden = false; });
sections.forEach((title, i) => $("from").add(new Option(title, i)));
const gaps = {};
cards.map(gap).filter(Boolean).forEach((g) => { gaps[g] = (gaps[g] || 0) + 1; });
$("note").textContent = [`${num(cards.length)} جمله`,
  ...Object.entries(gaps).map(([g, n]) => `${num(n)} جمله ${g}`)].join(" · ");

$("begin").onclick = () => open(cards.findIndex((c) => c.section === Number($("from").value)));
$("resume").onclick = () => open(load());
$("home").onclick = home;
$("show").onclick = reveal;
$("card").onclick = (e) => { if (!e.target.closest("button")) reveal(); };
$("again-fa").onclick = () => play("fa");
$("again-tr").onclick = () => play("tr");
$("prev").onclick = () => { if (index > 0) go(index - 1); };
$("next").onclick = () => {
  if (index < cards.length - 1) return go(index + 1);
  save(0);
  home();
};
document.addEventListener("visibilitychange", () => { if (document.hidden) audio.pause(); });
home();

// Android back button (android/MainActivity.java): true = handled here, false = close the app.
window.goBack = () => {
  if ($("player").hidden) return false;
  home();
  return true;
};

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js");
}
