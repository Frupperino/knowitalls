# STATUS: KnowItAlls (mappen fjallkampen)

Senast kontrollerad: 2026-12-07 (lokala mappen `Grottan\fjallkampen` och GitHub `Frupperino/knowitalls`). Firestore-reglerna i konsolen kontrollerade 2026-12-13. Plan: `Grottan\knowitalls-plan\knowitalls-plan.md`.

Läs STATUS.md först och uppdatera den när en uppgift är klar.

## Viktigt: två olika versioner

GitHub och den lokala mappen har gått isär sedan 1 november 2026 (`d4f97e8`).

| | GitHub `Frupperino/knowitalls` (main `24cb6d6`) | Lokalt `Grottan\fjallkampen` (main) |
|---|---|---|
| Senaste ändring | 2026-12-13: insatser med minus och bilder som inte avslöjar svaret (`24cb6d6`, se nedan) | Commits som inte finns på GitHub: `1b3fa58`, `5fafdd2` (16 nov), `458023c` (7 dec, bara STATUS-raden i CLAUDE.md) och STATUS.md-commits från 13 dec |
| Vad det är | Statisk frågesport på GitHub Pages: solo och sällskap utan tak på fyra spelare, nya frågetyper, bild- och klippfrågor i `media/`, rum med inbjudningslänk (`online.js`) | Gamla familjefrågesporten med Firebase: barnläge, admin med PIN, "Leden mot toppen" |
| Firestore-regler i repot | Med datumgräns 15 december 2026, helt öppet fram till dess (även radering). Inte längre publicerade | Utan datumgräns, men skrivna för den gamla appens fält. Stoppar rummen i nya appen |

Ingen av filerna `firestore.rules` i repona är de publicerade reglerna. De publicerade finns i `Grottan\knowitalls-plan\filer\firestore.rules.forslag`.

`STATUS.md` är committad lokalt sedan 13 december (inte pushad).

**En vanlig `git push` av lokala main kommer att nekas, eftersom historiken har gått isär. Pusha inte med tvång (`--force`).**

## Insatser och bilder (2026-12-13, pushat och provat på telefon)

Gjort på grenen `insatser-och-bilder` från GitHub main och pushat till GitHub main som `24cb6d6` (vanlig push, ingen tvång). Lokala main har inte den här ändringen förrän sammanslagningen (steg A) görs.

- **Insatser** (`logic.js` `WAGERS`): Försiktig +400 / fel 0, Kaxig +800 / fel −200, All-in +1 200 / fel −500. Förut gav både Försiktig och Kaxig 0 vid fel, så Försiktig var meningslös. Knapparna visar vinst och vad fel kostar, och regeltexten i `game.js` är uppdaterad.
- **Bilder som avslöjade svaret**: `media/tomte.webp` (signaturen JENNY NYSTRÖM) och `media/bauer.webp` (signaturen JOHN BAUER 1913) är beskurna. `media/forvantan.svg` har inte längre rubrikerna FÖRVÄNTAN och VERKLIGHET. Noterat i `media/CREDITS.txt`.
- Nya bilder får inte visa svaret som text, signatur eller rubrik.

## Provslagning (gjord av Botbot 7 dec, på Botbots dator)

- Lokal main inslagen i GitHub main: **2 konflikter**, `index.html` och `CLAUDE.md`. Förslag: ta GitHub-versionen av `index.html`; i `CLAUDE.md` GitHub-texten plus raden "Läs STATUS.md först ...".
- `firestore.rules` slås ihop automatiskt men blir den lokala gamla versionen. Den ska bytas mot Botbots förslag.

## Firestore-regler: bedömning

- GitHub-reglerna: öppna för alla till 15 december, sedan stängda. Vem som helst kan radera data fram till dess.
- Lokala reglerna: inte vidöppna, men gjorda för gamla appen. I emulatorn nekades 16 av 19 av de skrivningar och läsningar som `online.js` gör. Tillåter radering i flera samlingar.
- **Botbots förslag** (`knowitalls/firestore.rules.forslag`): ingen datumgräns, ingen radering, bara rum (`game/{KOD}`) och spelare i rum (`players/s…`) med bestämda fält. Emulatorn: alla 19 av spelets skrivningar och läsningar tillåts, 29 av 31 missbruksfall stoppas.
- **Förslaget testat igen 2026-12-10** på den här datorn i emulatorn (firebase-tools 13, eftersom datorn har Java 17): 19 av 19 tillåts, 29 av 31 missbruksfall nekas, extratesterna 7 av 7. De två som släpps igenom är läsning av `players`, som rummet behöver.
- **2026-12-13: publicerat.** Botbots förslag är publicerat i Firebase-konsolen (aktiv version från 10 dec 22:16, utan datumgräns, med `isRoomCode`). Ett rum med två telefoner är provat och fungerar.

## Deadline

- **Klar.** Datumgränsen 15 december 2026 gäller inte längre, eftersom de nya reglerna är publicerade. Den gamla familjeappens samlingar (`points`, `custom`, `game/live` med flera) är stängda av de nya reglerna.

## Nästa steg

1. **A) Sammanslagning** på en ny gren `sammanslagning` från `origin/main`, efter att lokala main sparats som `lokal-2026-11-16`. Lös konflikterna enligt planen. Pusha inte.
2. **B) Regelfilen i repot**: lägg Botbots förslag (de publicerade reglerna) i `firestore.rules` och rätta datumtexten i `online.js`. Pusha inte. Reglerna är redan publicerade, så inget behöver publiceras igen.
3. **C) Pusha** `sammanslagning` till `main` själv med vanlig push.

## Kända problem

- Två versioner av spelet (se ovan).
- `firestore.rules` på GitHub har fortfarande datumgränsen i filen, men de reglerna är inte publicerade. Felmeddelandet i `online.js` nämner fortfarande 15 december.
- Utan inloggning kan den som känner en rumskod ändra poäng i just det rummet. Gäller alla regelversioner.
- Gratiskvoten i Firestore är 50 000 läsningar per dygn. Håll antalet läsningar lågt.
