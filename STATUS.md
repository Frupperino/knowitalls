# STATUS: KnowItAlls (mappen fjallkampen)

Senast kontrollerad: 2026-12-07 (lokala mappen `Grottan\fjallkampen` och GitHub `Frupperino/knowitalls`). Plan: `knowitalls-plan.md` hos Botbot.

Läs STATUS.md först och uppdatera den när en uppgift är klar.

## Viktigt: två olika versioner

GitHub och den lokala mappen har gått isär sedan 1 november 2026 (`d4f97e8`).

| | GitHub `Frupperino/knowitalls` (main `cc308c5`) | Lokalt `Grottan\fjallkampen` (main `458023c`) |
|---|---|---|
| Senaste ändring | 2026-11-26: PR #1 och #2 sammanslagna | 3 commits som inte finns på GitHub: `1b3fa58`, `5fafdd2` (16 nov) och `458023c` (7 dec, bara STATUS-raden i CLAUDE.md) |
| Vad det är | Statisk frågesport på GitHub Pages: solo och sällskap utan tak på fyra spelare, nya frågetyper, bild- och klippfrågor i `media/`, rum med inbjudningslänk (`online.js`) | Gamla familjefrågesporten med Firebase: barnläge, admin med PIN, "Leden mot toppen" |
| Firestore-regler i repot | Med datumgräns 15 december 2026, helt öppet fram till dess (även radering) | Utan datumgräns, men skrivna för den gamla appens fält. Stoppar rummen i nya appen |

`STATUS.md` i projektmappen är ospårad (inte committad).

**En vanlig `git push` från `fjallkampen` kommer att nekas, eftersom historiken har gått isär. Pusha inte med tvång (`--force`).**

## Provslagning (gjord av Botbot 7 dec, på Botbots dator)

- Lokal main inslagen i GitHub main: **2 konflikter**, `index.html` och `CLAUDE.md`. Förslag: ta GitHub-versionen av `index.html`; i `CLAUDE.md` GitHub-texten plus raden "Läs STATUS.md först ...".
- `firestore.rules` slås ihop automatiskt men blir den lokala gamla versionen. Den ska bytas mot Botbots förslag.

## Firestore-regler: bedömning

- GitHub-reglerna: öppna för alla till 15 december, sedan stängda. Vem som helst kan radera data fram till dess.
- Lokala reglerna: inte vidöppna, men gjorda för gamla appen. I emulatorn nekades 16 av 19 av de skrivningar och läsningar som `online.js` gör. Tillåter radering i flera samlingar.
- **Botbots förslag** (`knowitalls/firestore.rules.forslag`): ingen datumgräns, ingen radering, bara rum (`game/{KOD}`) och spelare i rum (`players/s…`) med bestämda fält. Emulatorn: alla 19 av spelets skrivningar och läsningar tillåts, 29 av 31 missbruksfall stoppas.
- **Okänt:** vilka regler som faktiskt är publicerade i Firebase-konsolen. Kolla Firestore Database > Rules i projektet knowitalls-ca9a9.
- **2026-12-13: publicerat.** Botbots förslag är publicerat i Firebase-konsolen (aktiv version från 10 dec 22:16, utan datumgräns, med `isRoomCode`). Ett rum med två telefoner är provat och fungerar.

## Deadline

- **15 december 2026 kl. 01:00 svensk tid:** GitHub-reglerna (om de är de publicerade) slutar släppa igenom läsning och skrivning. Rummen slutar då fungera. Solo och sällskap på samma enhet påverkas inte.

## Nästa tre steg

1. **A) Sammanslagning** på en ny gren `sammanslagning` från `origin/main`, efter att lokala main sparats som `lokal-2026-11-16`. Lös konflikterna enligt planen. Pusha inte.
2. **B) Nya regler**: test i Firestore-emulatorn först (ska visa fel med nuvarande regler), sedan Botbots förslag, rätta datumtexten i `online.js`. Pusha inte, publicera inte.
3. **Publicera reglerna** i Firebase-konsolen (Snabb själv), prova ett rum med två telefoner, och **C) pusha** `sammanslagning` till `main` själv med vanlig push.

## Kända problem

- Två versioner av spelet (se ovan).
- Datumgränsen i reglerna på GitHub.
- Utan inloggning kan den som känner en rumskod ändra poäng i just det rummet. Gäller alla regelversioner.
- Gratiskvoten i Firestore är 50 000 läsningar per dygn. Håll antalet läsningar lågt.
