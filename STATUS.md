# STATUS: KnowItAlls (mappen fjallkampen)

Senast kontrollerad: 2026-12-24 (lokala mappen `Grottan\fjallkampen` och GitHub `Frupperino/knowitalls`). Firestore-reglerna i konsolen kontrollerades senast 2026-12-23. Plan: `Grottan\knowitalls-plan\knowitalls-plan.md`.

Läs STATUS.md först och uppdatera den när en uppgift är klar.

## Läget: sammanslaget lokalt (steg A klart 2026-12-13)

GitHub och den lokala mappen gick isär 1 november 2026 (`d4f97e8`). De är nu sammanslagna på grenen `sammanslagning`, som är pushad till GitHub main.

| Gren | Vad |
|---|---|
| `sammanslagning` | GitHub main (`24cb6d6`) + lokala historiken, med en merge-commit, plus steg B (publicerade regler i `firestore.rules`, regeltest, ny feltext i `online.js`). Spelet är GitHub-versionen: statisk frågesport, solo och sällskap, rum med inbjudningslänk (`online.js`), bild- och klippfrågor. |
| `lokal-2026-11-16` | Sparat läge av gamla lokala main (`fc8d36c`): gamla familjefrågesporten med barnläge, admin-PIN och "Leden mot toppen", plus STATUS-commits. Rör den inte. |
| `main` (lokal) | Samma som `lokal-2026-11-16`. Används inte längre. |
| `insatser-och-bilder` | Gammalt läge av GitHub main (`24cb6d6`). Kan tas bort. |
| GitHub `main` | `aec1cf2` plus en STATUS-commit, 330 frågor och rumsknappar högst upp (pushat 2026-12-24), det som syns på https://frupperino.github.io/knowitalls/. |

Vid sammanslagningen:
- `index.html`: GitHub-versionen (laddar `questions.js`, `logic.js`, `online.js`, `game.js`). Gamla lokala ändringar (senast körda frågor per dag, fotokrympning) hörde till gamla appen och följde inte med. Nya appen sparar senast körda frågor i `localStorage` (`stats.recentIds`).
- `CLAUDE.md`: GitHub-texten plus raden "Läs STATUS.md först ...". Gamla appens beskrivningar borttagna.
- `firestore.rules`: slogs ihop automatiskt till den gamla lokala versionen. Bytt mot de publicerade reglerna i steg B.
- Provat lokalt: `node check-questions.mjs` ok (97 frågor), solo startar, inga konsolfel. "Skapa rum" provades inte här, för det skriver ett rum i riktiga databasen som inte går att radera. `online.js` är oförändrad mot GitHub, där rummen provades på två telefoner 13 dec.

**Pusha aldrig lokala `main` eller `lokal-2026-11-16`. Pusha inte med tvång (`--force`).**

## Insatser och bilder (2026-12-13, pushat och provat på telefon)

Pushat till GitHub main som `24cb6d6` (vanlig push) och finns i `sammanslagning`.

- **Insatser** (`logic.js` `WAGERS`): Försiktig +400 / fel 0, Kaxig +800 / fel −200, All-in +1 200 / fel −500. Förut gav både Försiktig och Kaxig 0 vid fel, så Försiktig var meningslös. Knapparna visar vinst och vad fel kostar, och regeltexten i `game.js` är uppdaterad.
- **Bilder som avslöjade svaret**: `media/tomte.webp` (signaturen JENNY NYSTRÖM) och `media/bauer.webp` (signaturen JOHN BAUER 1913) är beskurna. `media/forvantan.svg` har inte längre rubrikerna FÖRVÄNTAN och VERKLIGHET. Noterat i `media/CREDITS.txt`.
- Nya bilder får inte visa svaret som text, signatur eller rubrik.

## Fler frågor och färre repriser (2026-12-23, pushat som `0185610`)

- Frågebanken är utökad från 97 till 330 frågor. Film har nu även textfrågor. 25 nya bildfrågor använder egna SVG-teckningar (flaggor, stjärnbilder, synvillor, vägmärken med mera).
- De 330 frågorna ligger på GitHub main.
- **Faktagranskat 2026-12-24:** alla 57 nya glidarfrågor är kollade (facit, spann, enhet och förklaring): Sverige 7, Historia 8, Vetenskap 9, Kultur 7, Geografi 8, Vardag 8 och Film 10. De flesta är kollade mot källor på nätet, rena räknefrågor är uträknade. Inga fel hittades, så `questions.js` och `?v=` är oförändrade.
- Vättern (`sve-vattern`): källorna är oense om största djupet. Jönköpings kommun och Länsstyrelsen anger 128 m, SMHI anger 120 m. Facit 128 är kvar, och en gissning på 120 ger också full poäng.
- Tv-starten (`fil-svt`): SVT anger officiell start 4 september 1956, medan SOU 1997:60 och norska SNL anger 1957. Facit 1956 är kvar.
- De nya frågorna av andra typer (ordning, udda fågeln, bluff, bild) är bara stickprovskollade mot källor (åtta uppslag). Rätta i `questions.js` om något facit ser fel ut.
- Orsaker till repriserna, utöver en liten bank: rum på egna enheter hade ingen historik alls, historiken rymde bara 48 frågor, avbrutna rundor sparades inte och repriser valdes slumpvis i stället för äldst först. Alla fyra är lagade i `logic.js` och `game.js`.
- I rum gäller värdens historik. Firestore-reglerna är oförändrade.
- Bildkällan visas först i facit, eftersom den avslöjade svaret på några frågor.
- Skripten i `index.html` fick `?v=20261223` så att gamla cachade frågor inte blandas med nya.
- Provat lokalt: `node check-questions.mjs`, solo i webbläsaren och rumsflödet med en låtsas-Firebase. Inte provat mot riktiga databasen.

## Rumsknappar högst upp (2026-12-24, pushat som `aec1cf2`)

- Startsidan har nu "Gå med i rum" och "Skapa rum" direkt under rubriken. Kortet "Spela ihop" och länken "Har du en kod?" är borttagna, knapparna ersätter dem.
- "Jag har en kod" ligger överst på sidan "Öppna ett rum" i stället för längst ner. Där finns nu också en Tillbaka-knapp.
- Skripten har `?v=20261224`.
- Provat lokalt i mobil- och datorstorlek: knapparna leder rätt. Inget rum skapades, för det skriver i riktiga databasen.

## Firestore-regler

- **Publicerade** (sedan 10 dec 22:16, kontrollerat 13 dec): Botbots förslag, `Grottan\knowitalls-plan\filer\firestore.rules.forslag`. Ingen datumgräns, ingen radering, bara rum (`game/{KOD}`) och spelare i rum (`players/s…`) med bestämda fält. Ett rum med två telefoner är provat och fungerar.
- Testat i emulatorn 2026-12-10 på den här datorn (firebase-tools 13, eftersom datorn har Java 17): 19 av 19 av spelets skrivningar och läsningar tillåts, 29 av 31 missbruksfall nekas, extratesterna 7 av 7. De två som släpps igenom är läsning av `players`, som rummet behöver.
- **Steg B klart 2026-12-13** på `sammanslagning`: `firestore.rules` är byte för byte de publicerade reglerna. `rules-test/rules.test.mjs` (test.mjs + extra.mjs från planen, 50 fall) och `firebase.json` finns i repot. Emulatorn: gamla lokala regler 27 ok / 23 fel (16 av 19 av spelets egna anrop nekades), publicerade regler 50 ok / 0 fel. Testet förväntar nu att läsning och listning av `players` tillåts, eftersom rummet behöver det.
- `online.js`: feltexten är nu "Rummet gick inte att öppna. Kolla reglerna i Firebase." i stället för att nämna 15 december.
- `firestore.rules` på GitHub main är samma fil som i `sammanslagning`. Filen påverkar inget, det är konsolen som gäller.
- Den gamla familjeappens samlingar (`points`, `custom`, `game/live` med flera) är stängda av de publicerade reglerna.

## Steg C klart 2026-12-13

`sammanslagning` är pushad till GitHub main senast 2026-12-24 med `aec1cf2` (vanlig push, ingen tvång) och syns på https://frupperino.github.io/knowitalls/. Fortsätt jobba på `sammanslagning` (eller en ny gren från `origin/main`), inte på lokala `main`.

## Kända problem
- Utan inloggning kan den som känner en rumskod ändra poäng i just det rummet. Gäller alla regelversioner.
- Gratiskvoten i Firestore är 50 000 läsningar per dygn. Håll antalet läsningar lågt.
