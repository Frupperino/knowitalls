# KnowItAlls

Läs STATUS.md först och uppdatera den när en uppgift är klar.

Frågesport på svenska, en statisk webbapp som kan ligga på GitHub Pages. Ingen backend, inga nycklar, inget byggsteg.

- `index.html` ritar skalet och utseendet.
- `questions.js` är frågebanken. Varje post har en förklaring som börjar med "Visste du att" och är en enda mening.
- `logic.js` är poäng, svit, kortgivning och titlar, utan DOM.
- `game.js` är vyerna: solo, sällskap utan tak på fyra, glidare, ordning, udda fågeln, sant eller bluff, bild och klipp.
- `media/` är lokala bilder och korta mp4-klipp. Inga externa länkar. Se `media/CREDITS.txt`.
- `check-questions.mjs` kollar att banken och poängen hänger ihop: `node check-questions.mjs`.
- Rekord för en blandad tiorunda sparas i `localStorage` under `kia-studio-v1`.
- `online.js` sköter rummet i Firestore. Rum = `game/{KOD}` (fyra tecken), spelare i rum = `players/{spelar-id}` (börjar på "s").
- `firebase-config.js` är webbappens config.
- `firestore.rules` klistras in under Firestore > Regler i Firebase-konsolen och publiceras där. Ingen datumgräns. Ingen får radera dokument. Bara rum och spelare i rum får skrivas, med bestämda fält och storlekar. Lägger du till ett fält eller en skrivning i `online.js` måste reglerna uppdateras och testas i emulatorn. Just nu är filen i repot den gamla lokala versionen; den byts mot de publicerade reglerna i steg B (se STATUS.md).
- Lokal test: `python3 -m http.server 8765`.
