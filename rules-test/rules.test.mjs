// Regeltest för Firestore-emulatorn. Kör från mappen fjallkampen:
//   npx firebase-tools emulators:exec --only firestore --project demo-knowitalls "node rules-test/rules.test.mjs"
// Kräver Node, Java och paketen @firebase/rules-unit-testing och firebase (npm i --no-save).
// Projekt-id demo-... gör att emulatorn aldrig rör den riktiga databasen.
import fs from "node:fs";
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, setDoc, updateDoc, deleteDoc, getDoc, getDocs, collection, query, where, runTransaction, writeBatch, serverTimestamp, deleteField, arrayUnion, arrayRemove } from "firebase/firestore";

const rulesFile = process.argv[2] || "firestore.rules";
const env = await initializeTestEnvironment({ projectId: "demo-knowitalls", firestore: { rules: fs.readFileSync(rulesFile, "utf8"), host: "127.0.0.1", port: 8089 } });

// Gamla familjedata från den tidigare versionen (läggs in utan regler)
await env.withSecurityRulesDisabled(async (ctx) => {
  const db = ctx.firestore();
  await setDoc(doc(db, "players/abc123"), { name: "Mamma", emoji: "🦊", kid: false, at: 1 });
  await setDoc(doc(db, "game/live"), { status: "lobby" });
  await setDoc(doc(db, "game/admin"), { pin: "a".repeat(64) });
  await setDoc(doc(db, "points/p1"), { player: "Mamma", pts: 10 });
  await setDoc(doc(db, "custom/c1"), { q: "Fråga", a: "Svar" });
});

const db = env.unauthenticatedContext().firestore();
const HOST = "sabc12345mjk1x2y3", GUEST = "sdef67890nml4z5w6";
const CODE = process.env.CODE || "K7QM";
let pass = 0, fail = 0;
async function t(name, expect, p) {
  try { await (expect === "ok" ? assertSucceeds(p) : assertFails(p)); pass++; console.log("  OK   ", expect === "ok" ? "tillåts " : "nekas   ", name); }
  catch (e) { fail++; console.log("  FEL  ", expect === "ok" ? "nekades " : "TILLÄTS ", name, "|", String(e.message || e).split("\n")[0].slice(0, 160)); }
}
const roomRef = doc(db, "game", CODE);

console.log("== Spelets egna skrivningar (online.js) ==");
await t("createRoom: skapa rum i transaktion", "ok", runTransaction(db, async (tx) => {
  const s = await tx.get(roomRef); if (s.exists()) throw new Error("taken");
  tx.set(roomRef, { app: "studio", code: CODE, hostId: HOST, phase: "lobby", qi: 0, qIds: [], preps: {}, playerIds: [HOST], length: 10, cat: "alla", type: "alla", created: serverTimestamp() });
}));
await t("createRoom: värdens spelardokument", "ok", setDoc(doc(db, "players", HOST), { app: "studio", room: CODE, name: "Snabb", score: 0, streak: 0, answeredQi: -1, joined: serverTimestamp() }));
await t("joinRoom: läsa rummet", "ok", getDoc(roomRef));
await t("joinRoom: gästens spelardokument", "ok", setDoc(doc(db, "players", GUEST), { app: "studio", room: CODE, name: "Dottern", score: 0, streak: 0, answeredQi: -1, joined: serverTimestamp() }));
await t("joinRoom: lägga till i playerIds", "ok", updateDoc(roomRef, { playerIds: arrayUnion(GUEST) }));
await t("joinRoom: samma gäst igen, bara namn", "ok", setDoc(doc(db, "players", GUEST), { name: "Dottern 2" }, { merge: true }));
await t("lyssna: rummet", "ok", getDoc(roomRef));
await t("lyssna: spelare i rummet (where room == kod)", "ok", getDocs(query(collection(db, "players"), where("room", "==", CODE))));
await t("begin: starta runda + nollställ spelare", "ok", (async () => {
  const b = writeBatch(db);
  b.update(roomRef, { phase: "play", qi: 0, qIds: ["sve-uni", "med-moon", "geo-bro"], preps: { "sve-uni": { oddOrder: ["mora", "lund"] }, "med-moon": { mediaOrder: ["moon"] }, "geo-bro": {} }, length: 10, cat: "alla", type: "alla" });
  for (const id of [HOST, GUEST]) b.set(doc(db, "players", id), { score: 0, streak: 0, answeredQi: -1, answer: deleteField() }, { merge: true });
  await b.commit();
})());
await t("submit: glidarsvar", "ok", setDoc(doc(db, "players", HOST), { answer: { qi: 0, guess: 1572, placed: [null, null, null, null], selected: null, wager: "lagom", streakBefore: 0 }, answeredQi: 0 }, { merge: true }));
await t("submit: ordningssvar", "ok", setDoc(doc(db, "players", GUEST), { answer: { qi: 0, guess: null, placed: ["Vänern", "Vättern", "Mälaren", "Hjälmaren"], selected: null, wager: "allin", streakBefore: 1 }, answeredQi: 0 }, { merge: true }));
await t("reveal: transaktion rum + poäng", "ok", runTransaction(db, async (tx) => {
  const r = await tx.get(roomRef); const a = await tx.get(doc(db, "players", HOST)); const g = await tx.get(doc(db, "players", GUEST));
  tx.update(roomRef, { phase: "reveal" });
  tx.update(a.ref, { score: Math.max(0, (a.data().score || 0) + 800), streak: 1 });
  tx.update(g.ref, { score: 0, streak: 0 });
}));
await t("advance: nästa fråga", "ok", runTransaction(db, async (tx) => { await tx.get(roomRef); tx.update(roomRef, { phase: "play", qi: 1 }); }));
await t("advance: slut", "ok", runTransaction(db, async (tx) => { await tx.get(roomRef); tx.update(roomRef, { phase: "end" }); }));
await t("leave: spelaren lämnar", "ok", setDoc(doc(db, "players", GUEST), { room: "", answeredQi: -1 }, { merge: true }));
await t("leave: ta bort ur playerIds", "ok", updateDoc(roomRef, { playerIds: arrayRemove(GUEST) }));

console.log("== Missbruk som ska nekas ==");
await t("radera rum", "nej", deleteDoc(roomRef));
await t("radera spelare i rum", "nej", deleteDoc(doc(db, "players", HOST)));
await t("radera gammal spelare", "nej", deleteDoc(doc(db, "players/abc123")));
await t("radera game/live", "nej", deleteDoc(doc(db, "game/live")));
await t("radera game/admin (PIN)", "nej", deleteDoc(doc(db, "game/admin")));
await t("radera points", "nej", deleteDoc(doc(db, "points/p1")));
await t("radera custom", "nej", deleteDoc(doc(db, "custom/c1")));
await t("skriva över game/admin", "nej", setDoc(doc(db, "game/admin"), { pin: "b".repeat(64) }));
await t("skriva skräp i points", "nej", setDoc(doc(db, "points/x"), { junk: "x".repeat(1000) }));
await t("skriva i ny samling", "nej", setDoc(doc(db, "annat/x"), { a: 1 }));
// players får läsas av alla med flit: rummet lyssnar med where("room", "==", kod), och regler är inte filter
await t("läsa gamla familjespelare (tillåts med flit)", "ok", getDoc(doc(db, "players/abc123")));
await t("läsa game/admin", "nej", getDoc(doc(db, "game/admin")));
await t("lista alla rum", "nej", getDocs(collection(db, "game")));
await t("lista alla spelare (tillåts med flit)", "ok", getDocs(collection(db, "players")));
await t("byta värd (hostId)", "nej", updateDoc(roomRef, { hostId: GUEST }));
await t("ändra created", "nej", updateDoc(roomRef, { created: serverTimestamp() }));
await t("lägga till okänt fält i rum", "nej", updateDoc(roomRef, { hack: true }));
await t("ogiltig fas", "nej", updateDoc(roomRef, { phase: "hej" }));
await t("rum med fel kod-format", "nej", setDoc(doc(db, "game", "live2"), { app: "studio", code: "live2", hostId: HOST, phase: "lobby", qi: 0, qIds: [], preps: {}, playerIds: [HOST], length: 10, cat: "alla", type: "alla", created: serverTimestamp() }));
await t("rum med påhittad created", "nej", setDoc(doc(db, "game", "AAAA"), { app: "studio", code: "AAAA", hostId: HOST, phase: "lobby", qi: 0, qIds: [], preps: {}, playerIds: [HOST], length: 10, cat: "alla", type: "alla", created: new Date(0) }));
await t("rum med 40 frågor", "nej", updateDoc(roomRef, { qIds: Array.from({ length: 40 }, (_, i) => "q" + i) }));
await t("spelare med för långt namn", "nej", setDoc(doc(db, "players", GUEST), { name: "x".repeat(200) }, { merge: true }));
await t("spelare med orimlig poäng", "nej", setDoc(doc(db, "players", GUEST), { score: 1e12 }, { merge: true }));
await t("spelare utan app studio", "nej", setDoc(doc(db, "players", "snytt111111"), { name: "X", room: CODE }));
await t("spelare med okänt fält", "nej", setDoc(doc(db, "players", GUEST), { admin: true }, { merge: true }));
await t("svar med okänt fält", "nej", setDoc(doc(db, "players", GUEST), { answer: { qi: 0, guess: 1, placed: [], selected: null, wager: "lagom", streakBefore: 0, extra: 1 } }, { merge: true }));
await t("skriva över gammal familjespelare", "nej", setDoc(doc(db, "players/abc123"), { app: "studio", room: CODE, name: "X", score: 0, streak: 0, answeredQi: -1, joined: serverTimestamp() }));


console.log("== Fler rum och koder ==");
const room = (code, extra = {}) => ({ app: "studio", code, hostId: HOST, phase: "lobby", qi: 0, qIds: [], preps: {}, playerIds: [HOST], length: 5, cat: "film", type: "media", created: serverTimestamp(), ...extra });
await t("skapa rum med bildfrågor (cat film, type media, 5 frågor)", "ok", setDoc(doc(db, "game/M3D7"), room("M3D7")));
await t("spelare går med", "ok", setDoc(doc(db, "players", HOST), { app: "studio", room: "M3D7", name: "Snabb", score: 0, streak: 0, answeredQi: -1, joined: serverTimestamp() }));
await t("joinRoom: samma spelare byter till annat rum (set utan merge, ny joined)", "ok", setDoc(doc(db, "players", HOST), { app: "studio", room: "BCDF", name: "Snabb", score: 0, streak: 0, answeredQi: -1, joined: serverTimestamp() }));
await t("rumskod med bokstaven I (finns inte i alfabetet)", "nej", setDoc(doc(db, "game/IKQM"), room("IKQM")));
await t("rumskod med siffran 0 (finns inte i alfabetet)", "nej", setDoc(doc(db, "game/K0QM"), room("K0QM")));
await t("rum med 20 i längd", "nej", setDoc(doc(db, "game/BBBB"), room("BBBB", { length: 20 })));
await t("rum med okänd kategori", "nej", setDoc(doc(db, "game/CCCC"), room("CCCC", { cat: "sport" })));
console.log(`\n${rulesFile}: ${pass} ok, ${fail} fel`);
await env.cleanup();
process.exit(fail ? 1 : 0);
