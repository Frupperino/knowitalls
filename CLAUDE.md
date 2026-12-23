# KnowItAlls

Läs STATUS.md först och uppdatera den när en uppgift är klar.

Frågesport på svenska, en statisk webbapp som kan ligga på GitHub Pages. Ingen backend, inga nycklar, inget byggsteg.

- `index.html` ritar skalet och utseendet.
- `questions.js` är frågebanken. Varje post har en förklaring som börjar med "Visste du att" och är en enda mening.
- `logic.js` är poäng, svit, kortgivning och titlar, utan DOM.
- `game.js` är vyerna: solo, sällskap utan tak på fyra, glidare, ordning, udda fågeln, sant eller bluff, bild och klipp.
- `media/` är lokala bilder och korta mp4-klipp. Inga externa länkar. Se `media/CREDITS.txt`.
- `dealRound` i `logic.js` tar ospelade frågor först och därefter den som visades för längst sedan. Historiken (`recentIds` i `localStorage`) sparas när en fråga visas, i alla spellägen. I rum styr värdens historik. Ändra aldrig ett befintligt fråge-id.
- Höj `?v=` på skripten i `index.html` när `questions.js` eller annan kod ändras, så att alla i ett rum har samma bank.
- `check-questions.mjs` kollar att banken och poängen hänger ihop: `node check-questions.mjs`.
- Rekord för en blandad tiorunda sparas i `localStorage` under `kia-studio-v1`.
- `online.js` sköter rummet i Firestore. Rum = `game/{KOD}` (fyra tecken), spelare i rum = `players/{spelar-id}` (börjar på "s").
- `firebase-config.js` är webbappens config.
- `firestore.rules` klistras in under Firestore > Regler i Firebase-konsolen och publiceras där. Ingen datumgräns. Ingen får radera dokument. Bara rum och spelare i rum får skrivas, med bestämda fält och storlekar. Filen är exakt de publicerade reglerna (publicerade 10 december 2026). Lägger du till ett fält eller en skrivning i `online.js` måste reglerna uppdateras och testas i emulatorn.
- `rules-test/rules.test.mjs` testar reglerna i Firestore-emulatorn (projekt `demo-knowitalls`, port 8089 i `firebase.json`, rör aldrig riktiga databasen): `npx firebase-tools emulators:exec --only firestore --project demo-knowitalls "node rules-test/rules.test.mjs"`. Kräver paketen `@firebase/rules-unit-testing` och `firebase`. Nyaste firebase-tools kräver Java 21+; med Java 17 fungerar `firebase-tools@13`.
- Lokal test: `python3 -m http.server 8765`.
