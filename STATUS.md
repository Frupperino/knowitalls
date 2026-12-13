# STATUS: KnowItAlls (mappen fjallkampen)

Senast kontrollerad: 2026-12-13 (lokala mappen `Grottan\fjallkampen`, GitHub `Frupperino/knowitalls` och Firestore-reglerna i konsolen). Plan: `Grottan\knowitalls-plan\knowitalls-plan.md`.

Läs STATUS.md först och uppdatera den när en uppgift är klar.

## Läget: sammanslaget lokalt (steg A klart 2026-12-13)

GitHub och den lokala mappen gick isär 1 november 2026 (`d4f97e8`). De är nu sammanslagna på den lokala grenen `sammanslagning`, som inte är pushad.

| Gren | Vad |
|---|---|
| `sammanslagning` | GitHub main (`24cb6d6`) + lokala historiken, med en merge-commit. Spelet är GitHub-versionen: statisk frågesport, solo och sällskap, rum med inbjudningslänk (`online.js`), bild- och klippfrågor. Spelfilerna är exakt som på GitHub; bara `CLAUDE.md`, `STATUS.md` och `firestore.rules` skiljer. |
| `lokal-2026-11-16` | Sparat läge av gamla lokala main (`fc8d36c`): gamla familjefrågesporten med barnläge, admin-PIN och "Leden mot toppen", plus STATUS-commits. Rör den inte. |
| `main` (lokal) | Samma som `lokal-2026-11-16`. Används inte längre. |
| `insatser-och-bilder` | Samma som GitHub main `24cb6d6`. Kan tas bort. |
| GitHub `main` | `24cb6d6`, det som syns på https://frupperino.github.io/knowitalls/. |

Vid sammanslagningen:
- `index.html`: GitHub-versionen (laddar `questions.js`, `logic.js`, `online.js`, `game.js`). Gamla lokala ändringar (senast körda frågor per dag, fotokrympning) hörde till gamla appen och följde inte med. Nya appen sparar senast körda frågor i `localStorage` (`stats.recentIds`).
- `CLAUDE.md`: GitHub-texten plus raden "Läs STATUS.md först ...". Gamla appens beskrivningar borttagna.
- `firestore.rules`: slogs ihop automatiskt till **den gamla lokala versionen**, som inte är den publicerade och som stoppar rummen. Byts i steg B.
- Provat lokalt: `node check-questions.mjs` ok (97 frågor), solo startar, inga konsolfel. "Skapa rum" provades inte här, för det skriver ett rum i riktiga databasen som inte går att radera. `online.js` är oförändrad mot GitHub, där rummen provades på två telefoner 13 dec.

**Pusha aldrig lokala `main` eller `lokal-2026-11-16`. Pusha inte med tvång (`--force`).**

## Insatser och bilder (2026-12-13, pushat och provat på telefon)

Pushat till GitHub main som `24cb6d6` (vanlig push) och finns i `sammanslagning`.

- **Insatser** (`logic.js` `WAGERS`): Försiktig +400 / fel 0, Kaxig +800 / fel −200, All-in +1 200 / fel −500. Förut gav både Försiktig och Kaxig 0 vid fel, så Försiktig var meningslös. Knapparna visar vinst och vad fel kostar, och regeltexten i `game.js` är uppdaterad.
- **Bilder som avslöjade svaret**: `media/tomte.webp` (signaturen JENNY NYSTRÖM) och `media/bauer.webp` (signaturen JOHN BAUER 1913) är beskurna. `media/forvantan.svg` har inte längre rubrikerna FÖRVÄNTAN och VERKLIGHET. Noterat i `media/CREDITS.txt`.
- Nya bilder får inte visa svaret som text, signatur eller rubrik.

## Firestore-regler

- **Publicerade** (sedan 10 dec 22:16, kontrollerat 13 dec): Botbots förslag, `Grottan\knowitalls-plan\filer\firestore.rules.forslag`. Ingen datumgräns, ingen radering, bara rum (`game/{KOD}`) och spelare i rum (`players/s…`) med bestämda fält. Ett rum med två telefoner är provat och fungerar.
- Testat i emulatorn 2026-12-10 på den här datorn (firebase-tools 13, eftersom datorn har Java 17): 19 av 19 av spelets skrivningar och läsningar tillåts, 29 av 31 missbruksfall nekas, extratesterna 7 av 7. De två som släpps igenom är läsning av `players`, som rummet behöver.
- `firestore.rules` i `sammanslagning` är den gamla lokala versionen (för gamla appen). På GitHub main är filen den gamla med datumgräns 15 december. Ingen av dem är publicerad.
- Den gamla familjeappens samlingar (`points`, `custom`, `game/live` med flera) är stängda av de publicerade reglerna.

## Nästa steg

1. **B) Regelfilen i repot**: på `sammanslagning`, lägg de publicerade reglerna (`firestore.rules.forslag`) i `firestore.rules`, och ändra texten i `online.js` som nämner 15 december till "Rummet gick inte att öppna. Kolla reglerna i Firebase." Ta bort meningen om den gamla filen i `CLAUDE.md`. Pusha inte. Inget behöver publiceras i Firebase igen.
2. **C) Pusha** `sammanslagning` till GitHub main själv: `git push origin sammanslagning:main` (vanlig push, ingen tvång).

## Kända problem

- `firestore.rules` i repot är inte de publicerade reglerna (se ovan). Felmeddelandet i `online.js` nämner fortfarande 15 december.
- Utan inloggning kan den som känner en rumskod ändra poäng i just det rummet. Gäller alla regelversioner.
- Gratiskvoten i Firestore är 50 000 läsningar per dygn. Håll antalet läsningar lågt.
