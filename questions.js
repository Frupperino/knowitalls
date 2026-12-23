/* Frågebank för KnowItAlls. Varje förklaring är en mening.
   Siffror i de första 97 frågorna är kollade mot bland annat SCB, SMHI, riksdagen, STF,
   Øresundsbron, Tarfala/Stockholms universitet och Eurovision, läget hösten 2026. */
window.KIA_QUESTIONS = [
  {
    id: "sve-landskap", cat: "sverige", type: "slider",
    q: "Hur många landskap har Sverige?",
    unit: "landskap", min: 8, max: 48, step: 1, start: 21, answer: 25, perfect: 0, zero: 14,
    explain: "Visste du att Sverige har 25 landskap, men att det är de 21 länen och 290 kommunerna som faktiskt styr?"
  },
  {
    id: "sve-riksdag", cat: "sverige", type: "slider",
    q: "Hur många ledamöter sitter i riksdagen?",
    unit: "ledamöter", min: 100, max: 600, step: 1, start: 300, answer: 349, perfect: 0, zero: 120,
    explain: "Visste du att riksdagen har 349 ledamöter, ett udda tal så att en omröstning inte ska kunna sluta oavgjort?"
  },
  {
    id: "sve-langd", cat: "sverige", type: "slider",
    q: "Hur långt är Sverige fågelvägen från Treriksröset till Smygehuk?",
    unit: "km", min: 400, max: 2800, step: 2, start: 2000, answer: 1572, perfect: 20, zero: 800,
    explain: "Visste du att fågelvägen från Treriksröset i norr till Smygehuk i söder är cirka 1 572 kilometer?"
  },
  {
    id: "sve-oar", cat: "sverige", type: "slider",
    q: "Hur många öar, holmar och skär räknade SCB ihop i Sverige 2013?",
    unit: "öar", min: 1000, max: 400000, step: 10, start: 20000, answer: 267570, perfect: 8000, zero: 220000,
    explain: "Visste du att SCB 2013 räknade 267 570 öar ned till nio kvadratmeter, och att en del av dem är pirar, dammholmar och vallgravsslott?"
  },
  {
    id: "sve-kommuner", cat: "sverige", type: "slider",
    q: "Hur många kommuner har Sverige?",
    unit: "kommuner", min: 40, max: 560, step: 1, start: 200, answer: 290, perfect: 0, zero: 90,
    explain: "Visste du att Sverige har 290 kommuner, från Stockholm med nästan en miljon invånare till små kommuner med några tusen?"
  },
  {
    id: "sve-sjoar", cat: "sverige", type: "order",
    q: "Lägg sjöarna i ordning, störst yta först.",
    hint: "Störst yta först",
    items: ["Vänern", "Vättern", "Mälaren", "Hjälmaren"],
    explain: "Visste du att SMHI anger ungefär 5 450 km² för Vänern, 1 886 för Vättern, 1 073 för Mälaren och 464 för Hjälmaren?"
  },
  {
    id: "sve-norr", cat: "sverige", type: "order",
    q: "Lägg orterna från norr till söder.",
    hint: "Nordligast först",
    items: ["Kiruna", "Sundsvall", "Stockholm", "Malmö"],
    explain: "Visste du att Kiruna ligger längst norrut av de här, därefter Sundsvall, sedan Stockholm och längst söderut Malmö?"
  },
  {
    id: "sve-broar", cat: "sverige", type: "order",
    q: "Lägg broarna efter invigningsår, äldst först.",
    hint: "Äldst invigning först",
    items: ["Ölandsbron", "Tjörnbron", "Öresundsbron", "Sundsvallsbron"],
    explain: "Visste du att Ölandsbron invigdes 1972, nuvarande Tjörnbron 1981, Öresundsbron 2000 och Sundsvallsbron 2014?"
  },
  {
    id: "sve-uni", cat: "sverige", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "uppsala", label: "Uppsala" },
      { id: "lund", label: "Lund" },
      { id: "umea", label: "Umeå" },
      { id: "mora", label: "Mora" }
    ],
    odd: "mora",
    explain: "Visste du att Uppsala, Lund och Umeå har universitet, medan Mora inte har någon högskola?"
  },
  {
    id: "sve-stadsdel", cat: "sverige", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "sodermalm", label: "Södermalm" },
      { id: "ostermalm", label: "Östermalm" },
      { id: "kungsholmen", label: "Kungsholmen" },
      { id: "majorna", label: "Majorna" }
    ],
    odd: "majorna",
    explain: "Visste du att Majorna är en stadsdel i Göteborg, medan Södermalm, Östermalm och Kungsholmen ligger i Stockholm?"
  },
  {
    id: "sve-lan", cat: "sverige", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "dalarna", label: "Dalarna" },
      { id: "jamtland", label: "Jämtland" },
      { id: "lappland", label: "Lappland" },
      { id: "vg", label: "Västra Götaland" }
    ],
    odd: "vg",
    explain: "Visste du att Dalarna, Jämtland och Lappland är landskap, medan Västra Götaland är ett län som samlar flera landskap?"
  },
  {
    id: "sve-feb30", cat: "sverige", type: "bluff",
    q: "Sant eller bluff?",
    claim: "I den svenska almanackan har det funnits en 30 februari.",
    answer: true,
    explain: "Visste du att Sverige 1712 lade in en 30 februari för att ställa tillbaka den misslyckade svenska kalendern till den julianska?"
  },
  {
    id: "sve-barnaga", cat: "sverige", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Sverige var 1979 först i världen med att förbjuda barnaga.",
    answer: true,
    explain: "Visste du att Sverige den 1 juli 1979 blev första landet som uttryckligen förbjöd all kroppslig bestraffning av barn, även hemma?"
  },
  {
    id: "sve-sydtopp", cat: "sverige", type: "bluff", group: "keb",
    q: "Sant eller bluff?",
    claim: "Kebnekaises sydtopp är Sveriges högsta punkt.",
    answer: false,
    explain: "Visste du att den fasta nordtoppen på 2 096,8 meter har varit högst sedan 2019, och att sydtoppens glaciär mättes till 2 088,4 meter i september 2025?"
  },
  {
    id: "sve-kiruna", cat: "sverige", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Kiruna håller på att flytta sin stadskärna på grund av gruvan.",
    answer: true,
    explain: "Visste du att LKAB bryter malm under staden, så Kiruna flyttar centrum ungefär tre kilometer österut?"
  },

  {
    id: "his-vasa", cat: "historia", type: "slider",
    q: "Vilket år sjönk regalskeppet Vasa?",
    unit: "", min: 1400, max: 1900, step: 1, start: 1700, answer: 1628, perfect: 0, zero: 80,
    explain: "Visste du att Vasa kantrade och sjönk på jungfrufärden den 10 augusti 1628, efter bara någon kilometer?"
  },
  {
    id: "his-berlin", cat: "historia", type: "slider",
    q: "Vilket år föll Berlinmuren?",
    unit: "", min: 1945, max: 2015, step: 1, start: 1961, answer: 1989, perfect: 0, zero: 36,
    explain: "Visste du att Berlinmuren öppnades kvällen den 9 november 1989, efter att en presskonferens råkat säga att utresorna gällde genast?"
  },
  {
    id: "his-mane", cat: "historia", type: "slider", group: "rymd",
    q: "Vilket år klev en människa ut på månen för första gången?",
    unit: "", min: 1940, max: 2005, step: 1, start: 1957, answer: 1969, perfect: 0, zero: 30,
    explain: "Visste du att Neil Armstrong klev ut på månen den 20 juli 1969, under färden med Apollo 11?"
  },
  {
    id: "his-gustav", cat: "historia", type: "slider",
    q: "Vilket år valdes Gustav Vasa till kung?",
    unit: "", min: 1300, max: 1800, step: 1, start: 1397, answer: 1523, perfect: 0, zero: 120,
    explain: "Visste du att Gustav Vasa valdes till kung i Strängnäs den 6 juni 1523, datumet som senare blev Sveriges nationaldag?"
  },
  {
    id: "his-dagenh", cat: "historia", type: "slider",
    q: "Vilket år införde Sverige högertrafik, dagen som kallades Dagen H?",
    unit: "", min: 1900, max: 2000, step: 1, start: 1955, answer: 1967, perfect: 0, zero: 30,
    explain: "Visste du att Sverige bytte till högertrafik den 3 september 1967, och att skyltarna byttes under en enda natt?"
  },
  {
    id: "his-eu", cat: "historia", type: "slider",
    q: "Vilket år blev Sverige medlem i EU?",
    unit: "", min: 1950, max: 2030, step: 1, start: 1973, answer: 1995, perfect: 0, zero: 30,
    explain: "Visste du att Sverige gick med i EU den 1 januari 1995, efter en folkomröstning i november 1994?"
  },
  {
    id: "his-nato", cat: "historia", type: "slider",
    q: "Vilket år blev Sverige medlem i Nato?",
    unit: "", min: 1949, max: 2030, step: 1, start: 1949, answer: 2024, perfect: 0, zero: 40,
    explain: "Visste du att Sverige blev Natomedlem den 7 mars 2024, efter att ha stått utanför ända sedan alliansen bildades?"
  },
  {
    id: "his-hand", cat: "historia", type: "order",
    q: "Lägg händelserna i tidsordning, äldst först.",
    hint: "Äldst först",
    items: ["Stockholms blodbad", "Vasa sjunker", "Gustav III skjuts", "Dagen H"],
    explain: "Visste du att Stockholms blodbad var 1520, att Vasa sjönk 1628, att Gustav III sköts 1792 och att Dagen H var 1967?"
  },
  {
    id: "his-kungar", cat: "historia", type: "order",
    q: "Lägg kungarna efter när de började regera, äldst först.",
    hint: "Började regera först",
    items: ["Gustav Vasa", "Gustav II Adolf", "Karl XII", "Gustav III"],
    explain: "Visste du att Gustav Vasa började regera 1523, Gustav II Adolf 1611, Karl XII 1697 och Gustav III 1771?"
  },
  {
    id: "his-varld", cat: "historia", type: "order",
    q: "Lägg världshändelserna i tidsordning, äldst först.",
    hint: "Äldst först",
    items: ["Columbus når Amerika", "Franska revolutionen", "Första världskriget börjar", "Berlinmuren faller"],
    explain: "Visste du att Columbus nådde Amerika 1492, att franska revolutionen bröt ut 1789, att första världskriget började 1914 och att Berlinmuren föll 1989?"
  },
  {
    id: "his-hedeby", cat: "historia", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "birka", label: "Birka" },
      { id: "sigtuna", label: "Sigtuna" },
      { id: "uppsala", label: "Uppsala" },
      { id: "hedeby", label: "Hedeby" }
    ],
    odd: "hedeby",
    explain: "Visste du att Birka, Sigtuna och Uppsala ligger i Sverige, medan vikingastaden Hedeby låg vid nuvarande Schleswig i Tyskland?"
  },
  {
    id: "his-potatis", cat: "historia", type: "odd", group: "viking",
    q: "Vilken hör inte hemma i vikingatiden?",
    items: [
      { id: "skepp", label: "Långskepp" },
      { id: "runor", label: "Runsten" },
      { id: "mjod", label: "Mjöd" },
      { id: "potatis", label: "Potatis" }
    ],
    odd: "potatis",
    explain: "Visste du att potatisen kom till Europa först på 1500-talet, långt efter vikingarnas långskepp, runstenar och mjöd?"
  },
  {
    id: "his-nobel", cat: "historia", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "selma", label: "Selma Lagerlöf" },
      { id: "heidenstam", label: "Verner von Heidenstam" },
      { id: "tomas", label: "Tomas Tranströmer" },
      { id: "astrid", label: "Astrid Lindgren" }
    ],
    odd: "astrid",
    explain: "Visste du att Selma Lagerlöf, Verner von Heidenstam och Tomas Tranströmer har fått Nobelpriset i litteratur, men inte Astrid Lindgren?"
  },
  {
    id: "his-horn", cat: "historia", type: "bluff", group: "viking",
    q: "Sant eller bluff?",
    claim: "Vikingarna gick omkring i hjälmar med horn på.",
    answer: false,
    explain: "Visste du att hornhjälmen är en 1800-talsmyt från opera och nationalromantik, och att vikingahjälmar som har hittats är släta?"
  },
  {
    id: "his-kleo", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Kleopatra levde närmare vår tid än den tid då Cheopspyramiden byggdes.",
    answer: true,
    explain: "Visste du att Cheopspyramiden stod klar omkring år 2560 före vår tideräkning, medan Kleopatra dog år 30 före vår tideräkning, alltså närmare oss än pyramidbygget?"
  },
  {
    id: "his-napoleon", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Napoleon var ovanligt kort, bara omkring 150 centimeter.",
    answer: false,
    explain: "Visste du att Napoleon var omkring 168 till 170 centimeter, ungefär medellängd på sin tid, och att dvärgmyten kommer från karikatyrer och en förväxling av tum?"
  },

  {
    id: "vet-ben", cat: "vetenskap", type: "slider",
    q: "Hur många ben har en vuxen människa normalt?",
    unit: "ben", min: 80, max: 360, step: 1, start: 180, answer: 206, perfect: 0, zero: 80,
    explain: "Visste du att en vuxen människa normalt har 206 ben, medan ett nyfött barn har fler som senare växer ihop?"
  },
  {
    id: "vet-krom", cat: "vetenskap", type: "slider",
    q: "Hur många kromosomer har en människa i vanliga fall?",
    unit: "kromosomer", min: 10, max: 92, step: 1, start: 23, answer: 46, perfect: 0, zero: 24,
    explain: "Visste du att människan har 46 kromosomer i 23 par, och att ägg och spermier bara bär med sig hälften?"
  },
  {
    id: "vet-mane", cat: "vetenskap", type: "slider",
    q: "Hur långt är det i snitt från jorden till månen?",
    unit: "km", min: 20000, max: 800000, step: 100, start: 100000, answer: 384400, perfect: 5000, zero: 280000,
    explain: "Visste du att medelavståndet från jorden till månen är cirka 384 400 kilometer, ungefär trettio jordklot lagda på rad?"
  },
  {
    id: "vet-tjikko", cat: "vetenskap", type: "slider",
    q: "Hur många år har rotsystemet hos granen Old Tjikko i Fulufjället daterats till?",
    unit: "år", min: 100, max: 15000, step: 10, start: 800, answer: 9550, perfect: 200, zero: 6000,
    explain: "Visste du att Old Tjikkos rotsystem i Fulufjället har daterats till omkring 9 550 år, även om stammen som syns är mycket yngre?"
  },
  {
    id: "vet-ljus", cat: "vetenskap", type: "slider",
    q: "Hur snabbt rör sig ljuset i vakuum?",
    unit: "km/s", min: 10000, max: 500000, step: 100, start: 150000, answer: 299792, perfect: 1500, zero: 200000,
    explain: "Visste du att ljuset i vakuum färdas 299 792 kilometer i sekunden, nog för att runda jorden mer än sju gånger på en sekund?"
  },
  {
    id: "vet-sol", cat: "vetenskap", type: "order", group: "planeter",
    q: "Lägg planeterna i ordning från solen och utåt.",
    hint: "Närmast solen först",
    items: ["Merkurius", "Venus", "Jorden", "Mars"],
    explain: "Visste du att ordningen närmast solen är Merkurius, Venus, Jorden och sedan Mars?"
  },
  {
    id: "vet-storlek", cat: "vetenskap", type: "order", group: "planeter",
    q: "Lägg planeterna från minst till störst.",
    hint: "Minst diameter först",
    items: ["Merkurius", "Mars", "Venus", "Jorden"],
    explain: "Visste du att Merkurius är minst av de fyra, Mars nästa, och att Venus är aningen mindre än jorden?"
  },
  {
    id: "vet-berg", cat: "vetenskap", type: "order", group: "keb",
    q: "Lägg bergen från lägst till högst topp.",
    hint: "Lägst först",
    items: ["Helagsfjället", "Kebnekaise", "Mont Blanc", "Mount Everest"],
    explain: "Visste du att Helags är 1 796 meter, Kebnekaises nordtopp 2 097 meter, Mont Blanc cirka 4 808 meter och Mount Everest 8 849 meter?"
  },
  {
    id: "vet-pluto", cat: "vetenskap", type: "odd", group: "planeter",
    q: "Vilken hör inte hit?",
    items: [
      { id: "merkurius", label: "Merkurius" },
      { id: "venus", label: "Venus" },
      { id: "mars", label: "Mars" },
      { id: "pluto", label: "Pluto" }
    ],
    odd: "pluto",
    explain: "Visste du att Pluto räknas som dvärgplanet sedan 2006, medan Merkurius, Venus och Mars fortfarande är planeter?"
  },
  {
    id: "vet-orm", cat: "vetenskap", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "huggorm", label: "Huggorm" },
      { id: "snok", label: "Snok" },
      { id: "hassel", label: "Hasselsnok" },
      { id: "koppar", label: "Kopparödla" }
    ],
    odd: "koppar",
    explain: "Visste du att huggorm, snok och hasselsnok är ormar, medan kopparödlan är en benlös ödla som bara ser ut som en orm?"
  },
  {
    id: "vet-alg", cat: "vetenskap", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "bjorn", label: "Björn" },
      { id: "igelkott", label: "Igelkott" },
      { id: "fladdermus", label: "Fladdermus" },
      { id: "alg", label: "Älg" }
    ],
    odd: "alg",
    explain: "Visste du att björn, igelkott och fladdermus tillbringar vintern i ide eller dvala, medan älgen är vaken ute i snön?"
  },
  {
    id: "vet-fisk", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "En guldfisk minns bara i tre sekunder.",
    answer: false,
    explain: "Visste du att guldfiskar kan minnas i månader och till exempel lära sig vägen genom en enkel labyrint?"
  },
  {
    id: "vet-venus", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Ett varv som Venus snurrar runt sin egen axel tar längre tid än ett varv runt solen.",
    answer: true,
    explain: "Visste du att Venus behöver cirka 243 jorddygn för ett axelvarv, men bara cirka 225 jorddygn för att gå runt solen?"
  },
  {
    id: "vet-banan", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Bananer är bär, men jordgubbar är inte bär.",
    answer: true,
    explain: "Visste du att bananen är ett bär botaniskt sett, medan jordgubbens prickar är själva frukterna på en uppsvälld blombotten?"
  },

  {
    id: "kul-abba", cat: "kultur", type: "slider", group: "esc",
    q: "Vilket år vann ABBA Eurovision med Waterloo?",
    unit: "", min: 1950, max: 2010, step: 1, start: 1982, answer: 1974, perfect: 0, zero: 24,
    explain: "Visste du att ABBA vann Eurovision i Brighton 1974 med Waterloo, Sveriges första seger i tävlingen?"
  },
  {
    id: "kul-hp", cat: "kultur", type: "slider",
    q: "Vilket år gavs den första Harry Potter-boken ut?",
    unit: "", min: 1970, max: 2012, step: 1, start: 2005, answer: 1997, perfect: 0, zero: 20,
    explain: "Visste du att Harry Potter och de vises sten gavs ut i Storbritannien 1997, efter att ha refuserats av flera förlag?"
  },
  {
    id: "kul-ikea", cat: "kultur", type: "slider", group: "ikea",
    q: "Vilket år registrerade Ingvar Kamprad IKEA?",
    unit: "", min: 1900, max: 2000, step: 1, start: 1958, answer: 1943, perfect: 0, zero: 30,
    explain: "Visste du att Ingvar Kamprad registrerade IKEA 1943, när han var 17 år, flera år innan möblerna tog över sortimentet?"
  },
  {
    id: "kul-esc", cat: "kultur", type: "slider", group: "esc",
    q: "Hur många gånger har Sverige vunnit Eurovision, till och med tävlingen 2026?",
    unit: "segrar", min: 0, max: 18, step: 1, start: 3, answer: 7, perfect: 0, zero: 6,
    explain: "Visste du att de sju segrarna är ABBA 1974, Herreys 1984, Carola 1991, Charlotte Nilsson 1999, Loreen 2012, Måns Zelmerlöw 2015 och Loreen igen 2023?"
  },
  {
    id: "kul-escordning", cat: "kultur", type: "order", group: "esc",
    q: "Lägg de svenska Eurovisionvinsterna i tidsordning, äldst först.",
    hint: "Äldsta vinsten först",
    items: ["Waterloo (ABBA)", "Diggi-Loo Diggi-Ley (Herreys)", "Fångad av en stormvind (Carola)", "Euphoria (Loreen)"],
    explain: "Visste du att Sverige vann med Waterloo 1974, Diggi-Loo Diggi-Ley 1984, Fångad av en stormvind 1991 och Euphoria 2012?"
  },
  {
    id: "kul-forf", cat: "kultur", type: "order",
    q: "Lägg författarna efter födelseår, äldst först.",
    hint: "Äldst född först",
    items: ["August Strindberg", "Selma Lagerlöf", "Astrid Lindgren", "Stieg Larsson"],
    explain: "Visste du att Strindberg föddes 1849, Selma Lagerlöf 1858, Astrid Lindgren 1907 och Stieg Larsson 1954?"
  },
  {
    id: "kul-film", cat: "kultur", type: "order",
    q: "Lägg filmerna efter svensk premiär, äldst först.",
    hint: "Äldst premiär först",
    items: ["Fanny och Alexander", "Så som i himmelen", "Låt den rätte komma in", "Triangle of Sadness"],
    explain: "Visste du att Fanny och Alexander hade premiär 1982, Så som i himmelen 2004, Låt den rätte komma in 2008 och Triangle of Sadness 2022?"
  },
  {
    id: "kul-zara", cat: "kultur", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "loreen", label: "Loreen" },
      { id: "carola", label: "Carola" },
      { id: "mans", label: "Måns Zelmerlöw" },
      { id: "zara", label: "Zara Larsson" }
    ],
    odd: "zara",
    explain: "Visste du att Loreen, Carola och Måns Zelmerlöw har vunnit Eurovision för Sverige, men inte Zara Larsson?"
  },
  {
    id: "kul-bamse", cat: "kultur", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "pippi", label: "Pippi Långstrump" },
      { id: "emil", label: "Emil i Lönneberga" },
      { id: "madicken", label: "Madicken" },
      { id: "bamse", label: "Bamse" }
    ],
    odd: "bamse",
    explain: "Visste du att Pippi, Emil och Madicken är påhittade av Astrid Lindgren, medan Bamse skapades av Rune Andréasson?"
  },
  {
    id: "kul-europe", cat: "kultur", type: "odd", group: "esc",
    q: "Vilken hör inte hit?",
    items: [
      { id: "waterloo", label: "Waterloo" },
      { id: "dancing", label: "Dancing Queen" },
      { id: "mamma", label: "Mamma Mia" },
      { id: "final", label: "The Final Countdown" }
    ],
    odd: "final",
    explain: "Visste du att Waterloo, Dancing Queen och Mamma Mia är ABBA-låtar, medan The Final Countdown är Europe?"
  },
  {
    id: "kul-ikeanamn", cat: "kultur", type: "bluff", group: "ikea",
    q: "Sant eller bluff?",
    claim: "IKEA är en förkortning för Ingvar Kamprad, Elmtaryd och Agunnaryd.",
    answer: true,
    explain: "Visste du att Ingvar Kamprad tog IKEA från sitt namn, gården Elmtaryd och byn Agunnaryd i Småland?"
  },
  {
    id: "kul-bt", cat: "kultur", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Bluetooth är uppkallat efter en vikingakung.",
    answer: true,
    explain: "Visste du att namnet kommer från Harald Blåtand, kungen som enade Danmark och Norge, för att tekniken skulle ena datorer och telefoner?"
  },
  {
    id: "kul-tomten", cat: "kultur", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Dikten Tomten är skriven av Astrid Lindgren.",
    answer: false,
    explain: "Visste du att Tomten skrevs av Viktor Rydberg och publicerades 1881, långt före Astrid Lindgrens böcker?"
  },

  {
    id: "geo-eiffel", cat: "geografi", type: "slider",
    q: "Hur högt är Eiffeltornet i dag, antennen inräknad?",
    unit: "m", min: 40, max: 700, step: 1, start: 180, answer: 330, perfect: 2, zero: 200,
    explain: "Visste du att Eiffeltornet var 300 meter vid invigningen 1889 och i dag är 330 meter högt med antenn?"
  },
  {
    id: "geo-bro", cat: "geografi", type: "slider",
    q: "Hur lång är själva Öresundsbron, utan tunnel och Pepparholm?",
    unit: "m", min: 1000, max: 20000, step: 5, start: 16000, answer: 7845, perfect: 50, zero: 9000,
    explain: "Visste du att själva bron är 7 845 meter, medan hela förbindelsen med ön Pepparholm och tunneln är 15,9 kilometer?"
  },
  {
    id: "geo-iphone", cat: "geografi", type: "slider",
    q: "Vilket år visades den första iPhonen upp?",
    unit: "", min: 1990, max: 2020, step: 1, start: 2012, answer: 2007, perfect: 0, zero: 12,
    explain: "Visste du att Steve Jobs visade upp den första iPhonen i januari 2007, och att den började säljas i USA i juni samma år?"
  },
  {
    id: "geo-karla", cat: "geografi", type: "slider",
    q: "Hur högt är Karlatornet i Göteborg?",
    unit: "m", min: 40, max: 420, step: 1, start: 120, answer: 246, perfect: 3, zero: 140,
    explain: "Visste du att Karlatornet är 246 meter och blev Sveriges högsta byggnad när det stod klart 2024, högre än Turning Torso?"
  },
  {
    id: "geo-spotify", cat: "geografi", type: "slider",
    q: "Vilket år grundades Spotify?",
    unit: "", min: 1990, max: 2024, step: 1, start: 2012, answer: 2006, perfect: 0, zero: 14,
    explain: "Visste du att Spotify grundades i Stockholm 2006 av Daniel Ek och Martin Lorentzon?"
  },
  {
    id: "geo-vast", cat: "geografi", type: "order",
    q: "Lägg städerna från väster till öster.",
    hint: "Västligast först",
    items: ["Göteborg", "Malmö", "Stockholm", "Helsingfors"],
    explain: "Visste du att Göteborg ligger västligast, att Malmö faktiskt ligger öster om Göteborg, och att Helsingfors ligger längst österut?"
  },
  {
    id: "geo-hav", cat: "geografi", type: "order",
    q: "Lägg haven från minst till störst yta.",
    hint: "Minst yta först",
    items: ["Norra ishavet", "Indiska oceanen", "Atlanten", "Stilla havet"],
    explain: "Visste du att Norra ishavet är minst, sedan kommer Indiska oceanen, Atlanten och till sist det väldiga Stilla havet?"
  },
  {
    id: "geo-teknik", cat: "geografi", type: "order",
    q: "Lägg teknikmilstolparna i tidsordning, äldst först.",
    hint: "Äldst först",
    items: ["Första sms:et", "Google", "Wikipedia", "iPhone"],
    explain: "Visste du att det första sms:et skickades 1992, att Google grundades 1998, att Wikipedia öppnade 2001 och att iPhonen kom 2007?"
  },
  {
    id: "geo-lego", cat: "geografi", type: "odd", group: "lego",
    q: "Vilken hör inte hit?",
    items: [
      { id: "volvo", label: "Volvo" },
      { id: "ikea", label: "IKEA" },
      { id: "hm", label: "H&M" },
      { id: "lego", label: "LEGO" }
    ],
    odd: "lego",
    explain: "Visste du att Volvo, IKEA och H&M är svenska, medan LEGO grundades i Billund i Danmark?"
  },
  {
    id: "geo-oken", cat: "geografi", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "sahara", label: "Sahara" },
      { id: "gobi", label: "Gobi" },
      { id: "kalahari", label: "Kalahari" },
      { id: "sibirien", label: "Sibirien" }
    ],
    odd: "sibirien",
    explain: "Visste du att Sahara, Gobi och Kalahari är öknar, medan Sibirien mest är taiga och tundra?"
  },
  {
    id: "geo-html", cat: "geografi", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "python", label: "Python" },
      { id: "js", label: "JavaScript" },
      { id: "java", label: "Java" },
      { id: "html", label: "HTML" }
    ],
    odd: "html",
    explain: "Visste du att Python, JavaScript och Java är programmeringsspråk, medan HTML är ett märkspråk som beskriver hur en sida är uppbyggd?"
  },
  {
    id: "geo-sms", cat: "geografi", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Världens första sms löd Merry Christmas.",
    answer: true,
    explain: "Visste du att Neil Papworth skickade det första sms:et den 3 december 1992, från en dator till en telefon, med texten Merry Christmas?"
  },
  {
    id: "geo-mur", cat: "geografi", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Kinesiska muren syns från månen med blotta ögat.",
    answer: false,
    explain: "Visste du att muren är för smal för att synas från månen utan hjälpmedel, även om den är tusentals kilometer lång?"
  },
  {
    id: "geo-lego1958", cat: "geografi", type: "bluff", group: "lego",
    q: "Sant eller bluff?",
    claim: "LEGO-klossar från 1958 passar ihop med klossar som tillverkas i dag.",
    answer: true,
    explain: "Visste du att kopplingen med rör under klossen patenterades 1958 och är oförändrad, så gamla och nya klossar fortfarande klickar i varandra?"
  },

  {
    id: "var-schack", cat: "vardag", type: "slider",
    q: "Hur många rutor har ett vanligt schackbräde?",
    unit: "rutor", min: 16, max: 144, step: 1, start: 32, answer: 64, perfect: 0, zero: 40,
    explain: "Visste du att ett schackbräde har 64 rutor, åtta gånger åtta, varannan ljus och varannan mörk?"
  },
  {
    id: "var-kort", cat: "vardag", type: "slider",
    q: "Hur många kort har en vanlig fransk kortlek, utan jokrar?",
    unit: "kort", min: 20, max: 100, step: 1, start: 36, answer: 52, perfect: 0, zero: 28,
    explain: "Visste du att en fransk kortlek har 52 kort i fyra färger, medan den svenska stubben som används i vira har 36?"
  },
  {
    id: "var-alfa", cat: "vardag", type: "slider",
    q: "Hur många bokstäver har det svenska alfabetet?",
    unit: "bokstäver", min: 16, max: 48, step: 1, start: 26, answer: 29, perfect: 0, zero: 12,
    explain: "Visste du att det svenska alfabetet har 29 bokstäver, eftersom å, ä och ö kommer efter z?"
  },
  {
    id: "var-maraton", cat: "vardag", type: "slider",
    q: "Hur långt är ett maratonlopp?",
    unit: "m", min: 20000, max: 60000, step: 5, start: 40000, answer: 42195, perfect: 15, zero: 12000,
    explain: "Visste du att maraton är 42 195 meter, ett mått som fastnade efter OS i London 1908 och blev internationell standard 1921?"
  },
  {
    id: "var-system", cat: "vardag", type: "slider",
    q: "Vilket år bildades det rikstäckande Systembolaget?",
    unit: "", min: 1850, max: 2010, step: 1, start: 1919, answer: 1955, perfect: 0, zero: 40,
    explain: "Visste du att det rikstäckande Systembolaget bildades 1955, även om lokala systembolag och motbok fanns långt tidigare?"
  },
  {
    id: "var-ar", cat: "vardag", type: "order",
    q: "Lägg dagarna i den ordning de infaller under året.",
    hint: "Tidigast på året först",
    items: ["Nyårsdagen", "Våffeldagen", "Midsommarafton", "Luciadagen"],
    explain: "Visste du att våffeldagen alltid är 25 mars, att midsommarafton infaller i juni och att lucia är den 13 december?"
  },
  {
    id: "var-matt", cat: "vardag", type: "order",
    q: "Lägg måtten från minst till störst volym.",
    hint: "Minst volym först",
    items: ["Tesked", "Matsked", "Deciliter", "Liter"],
    explain: "Visste du att en tesked är 5 milliliter, en matsked 15, en deciliter 100 och en liter 1 000?"
  },
  {
    id: "var-hem", cat: "vardag", type: "order",
    q: "Lägg prylarna efter när de blev vanliga i svenska hem, äldst först.",
    hint: "Blev vanligt först",
    items: ["Kylskåp", "Mikrovågsugn", "Internet hemma", "Smartphone"],
    explain: "Visste du att kylskåpet blev vanligt på 1950-talet, mikron på 1980-talet, heminternet på 1990-talet och smartphonen efter 2007?"
  },
  {
    id: "var-tarta", cat: "vardag", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "kanel", label: "Kanelbulle" },
      { id: "lusse", label: "Lussekatt" },
      { id: "semla", label: "Semla" },
      { id: "prinsess", label: "Prinsesstårta" }
    ],
    odd: "prinsess",
    explain: "Visste du att kanelbulle, lussekatt och semla är bullar, medan prinsesstårtan är en gräddtårta med marsipanlock?"
  },
  {
    id: "var-jul", cat: "vardag", type: "odd",
    q: "Vilken hör inte till julbordet?",
    items: [
      { id: "skinka", label: "Julskinka" },
      { id: "janssons", label: "Janssons frestelse" },
      { id: "prins", label: "Prinskorv" },
      { id: "pask", label: "Påskmust" }
    ],
    odd: "pask",
    explain: "Visste du att julskinka, Janssons frestelse och prinskorv hör till julbordet, medan påskmust är samma typ av must fast till påsk?"
  },
  {
    id: "var-hygge", cat: "vardag", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "fika", label: "Fika" },
      { id: "lagom", label: "Lagom" },
      { id: "ombudsman", label: "Ombudsman" },
      { id: "hygge", label: "Hygge" }
    ],
    odd: "hygge",
    explain: "Visste du att fika, lagom och ombudsman är svenska ord som rest ut i världen, medan hygge är danska?"
  },
  {
    id: "var-tunga", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Man känner sött bara längst fram på tungan.",
    answer: false,
    explain: "Visste du att tungkartan är en myt, och att hela tungan kan känna sött, salt, surt, beskt och umami?"
  },
  {
    id: "var-glas", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Gamla fönsterrutor är tjockare nertill för att glaset långsamt har runnit nedåt.",
    answer: false,
    explain: "Visste du att glas är fast i rumstemperatur, och att gamla rutor är ojämna för att de blåstes och skars för hand?"
  },
  {
    id: "var-honung", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Honung kan hålla sig ätbar i tusentals år.",
    answer: true,
    explain: "Visste du att honung har så lite vatten och så mycket socker att bakterier inte trivs, och att man har hittat ätbar honung i flera tusen år gamla gravar?"
  },

  {
    id: "med-moon", cat: "film", type: "media", group: "moon",
    q: "Vilken film är det här?",
    media: { kind: "image", src: "media/moon.webp", alt: "En handkolorerad stumfilmsbild där en raket har träffat månens öga.", credit: "Georges Méliès, 1902. Public domain." },
    choices: [
      { id: "moon", label: "Resan till månen" },
      { id: "metro", label: "Metropolis" },
      { id: "kong", label: "King Kong" },
      { id: "nos", label: "Nosferatu" }
    ],
    answer: "moon",
    explain: "Visste du att Georges Méliès lät en raket träffa månen i ögat 1902, i Resan till månen, en av de första filmerna som hittade på en hel värld?"
  },
  {
    id: "med-moon-year", cat: "film", type: "media", group: "moon",
    q: "Vilket år hade den här filmen premiär?",
    media: { kind: "image", src: "media/moon.webp", alt: "Månen med ett ansikte får en raket i ögat.", credit: "Georges Méliès, 1902. Public domain." },
    choices: [
      { id: "y1896", label: "1896" },
      { id: "y1902", label: "1902" },
      { id: "y1920", label: "1920" },
      { id: "y1927", label: "1927" }
    ],
    answer: "y1902",
    explain: "Visste du att Resan till månen hade premiär 1902 och spelades in i en glashall, med kulisser i stället för rymdfart?"
  },
  {
    id: "med-caligari", cat: "film", type: "media",
    q: "Vem är mannen med de uppspärrade ögonen?",
    media: { kind: "image", src: "media/caligari.webp", alt: "Svartvitt porträtt av en man med mörkt hår, stirrande ögon och händerna mot bröstet.", credit: "Franz Xaver Setzer, omkring 1920. Public domain." },
    choices: [
      { id: "cesare", label: "Cesare i Dr Caligaris kabinett" },
      { id: "orlok", label: "Greve Orlok i Nosferatu" },
      { id: "phantom", label: "Fantomen på operan" },
      { id: "frank", label: "Dr Frankenstein" }
    ],
    answer: "cesare",
    explain: "Visste du att mannen är Cesare, sömngångaren i Dr Caligaris kabinett från 1920, spelad av Conrad Veidt med ett smink som fortfarande känns igen?"
  },
  {
    id: "med-train", cat: "film", type: "media",
    q: "Vilken film slutar med att den här mannen siktar rakt in i kameran?",
    media: { kind: "image", src: "media/train.webp", alt: "En mustaschprydd man i cowboyhatt pekar en revolver mot betraktaren.", credit: "The Great Train Robbery, 1903. Public domain." },
    choices: [
      { id: "train", label: "Den stora tågplundringen" },
      { id: "noon", label: "Sheriffen" },
      { id: "samurai", label: "De sju samurajerna" },
      { id: "moon", label: "Resan till månen" }
    ],
    answer: "train",
    explain: "Visste du att mannen som siktar rakt in i kameran är banditen i Den stora tågplundringen från 1903, ett av filmhistoriens första riktiga slutklipp?"
  },
  {
    id: "med-orlok", cat: "film", type: "media", group: "nosferatu",
    q: "Vem står i dörröppningen?",
    media: { kind: "image", src: "media/nosferatu.webp", alt: "En lång, blek figur med spetsiga öron står stilla i en spetsig dörr.", credit: "Nosferatu, 1922. Public domain." },
    choices: [
      { id: "orlok", label: "Greve Orlok" },
      { id: "cesare", label: "Cesare" },
      { id: "dracula", label: "Dracula från 1931" },
      { id: "frank", label: "Dr Frankenstein" }
    ],
    answer: "orlok",
    explain: "Visste du att figuren i dörren är greve Orlok i Nosferatu från 1922, Murnaus vampyrfilm som gjordes utan lov av Dracula-rättigheterna?"
  },
  {
    id: "med-lumiere", cat: "film", type: "media",
    q: "Vilken berömd kortfilm är de här rutorna tagna från?",
    media: { kind: "image", src: "media/lumiere.webp", alt: "Ett rutnät av svartvita bildrutor där ett ånglok kommer närmare.", credit: "Bröderna Lumière, 1896. Public domain." },
    choices: [
      { id: "ciotat", label: "Tåget anländer till La Ciotat" },
      { id: "robbery", label: "Den stora tågplundringen" },
      { id: "moon", label: "Resan till månen" },
      { id: "trip", label: "En resa jorden runt" }
    ],
    answer: "ciotat",
    explain: "Visste du att rutorna kommer från Bröderna Lumières film där ett tåg ångar in i La Ciotat 1896, och att publiken ska ha ryckt till på riktigt?"
  },
  {
    id: "med-kiss", cat: "film", type: "media",
    q: "Vad är det som händer i klippet?",
    media: { kind: "video", src: "media/kiss.mp4", poster: "media/kiss.webp", alt: "Ett par i 1890-talskläder lutar sig mot varandra och kysses.", credit: "The Kiss, 1896. Public domain." },
    choices: [
      { id: "kiss", label: "Filmhistoriens första kyss" },
      { id: "song", label: "En sångrepetition" },
      { id: "dentist", label: "Ett tandläkarbesök" },
      { id: "box", label: "En boxningsmatch" }
    ],
    answer: "kiss",
    explain: "Visste du att May Irwin och John C Rice kysstes på film redan 1896, i en liten scen som kallades The Kiss och som chockade en del tittare?"
  },
  {
    id: "med-trappa", cat: "film", type: "media", group: "nosferatu",
    q: "Vem är skuggan som tar sig uppför trappan?",
    media: { kind: "video", src: "media/orlok-trappa.mp4", poster: "media/orlok-trappa.webp", alt: "En kloförsedd skugga rör sig längs ett trappräcke.", credit: "Nosferatu, 1922. Public domain." },
    choices: [
      { id: "orlok", label: "Greve Orlok" },
      { id: "caligari", label: "Dr Caligari" },
      { id: "cesare", label: "Cesare" },
      { id: "phantom", label: "Fantomen på operan" }
    ],
    answer: "orlok",
    explain: "Visste du att skuggan som tar sig uppför trappan är greve Orlok i Nosferatu från 1922, Murnaus sätt att låta monstret synas utan att visa hela kroppen?"
  },
  {
    id: "med-forvantan", cat: "film", type: "media",
    q: "Vad kallas det här upplägget?",
    media: { kind: "image", src: "media/forvantan.svg", alt: "Två rutor: en prydlig pannkakshög och en rykande kolbit.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "forv", label: "Förväntan mot verklighet" },
      { id: "tid", label: "En tidslinje" },
      { id: "slakt", label: "Ett släktträd" },
      { id: "bruk", label: "En bruksanvisning" }
    ],
    answer: "forv",
    explain: "Visste du att förväntan mot verklighet blev ett eget meme-format just för att klyftan mellan den snygga planen och utfallet är så lätt att känna igen?"
  },
  {
    id: "med-bauer", cat: "kultur", type: "media",
    q: "Vem har målat prinsessan och de här trollen?",
    media: { kind: "image", src: "media/bauer.webp", alt: "En ljus prinsessa går mellan två stora troll i en mörk granskog.", credit: "John Bauer. Public domain." },
    choices: [
      { id: "bauer", label: "John Bauer" },
      { id: "nystrom", label: "Jenny Nyström" },
      { id: "larsson", label: "Carl Larsson" },
      { id: "beskow", label: "Elsa Beskow" }
    ],
    answer: "bauer",
    explain: "Visste du att John Bauer målade prinsessan och trollen till Bland tomtar och troll, och att de bilderna fortfarande är mallen för hur ett svenskt skogstroll ser ut?"
  },
  {
    id: "med-tomte", cat: "kultur", type: "media",
    q: "Vem ritade den här tomten med luvan?",
    media: { kind: "image", src: "media/tomte.webp", alt: "Tre tomtar med röda luvor lastar paket på en kälke utanför en lada.", credit: "Jenny Nyström. Public domain." },
    choices: [
      { id: "nystrom", label: "Jenny Nyström" },
      { id: "bauer", label: "John Bauer" },
      { id: "beskow", label: "Elsa Beskow" },
      { id: "larsson", label: "Carl Larsson" }
    ],
    answer: "nystrom",
    explain: "Visste du att Jenny Nyström ritade tomtar med luva och vitt skägg så ofta att hon i praktiken formade hur den svenska jultomten ser ut?"
  },

  /* Utökningen i december 2026: 233 frågor, bara stickprov kollade mot källor. */
  {
    id: "sve-vattern", cat: "sverige", type: "slider",
    q: "Hur djup är Vättern på det djupaste stället?",
    unit: "m", min: 10, max: 500, step: 1, start: 60, answer: 128, perfect: 8, zero: 120,
    explain: "Visste du att Vättern är 128 meter djup söder om Visingsö, djupare än både Vänern och Mälaren?"
  },
  {
    id: "sve-vasalopp", cat: "sverige", type: "slider",
    q: "Hur långt är Vasaloppet, det stora loppet från Sälen till Mora?",
    unit: "km", min: 20, max: 200, step: 1, start: 60, answer: 90, perfect: 0, zero: 45,
    explain: "Visste du att Vasaloppet är 90 kilometer och kördes första gången 1922?"
  },
  {
    id: "sve-sparr", cat: "sverige", type: "slider",
    q: "Hur många procent av rösterna i hela landet krävs normalt för att ett parti ska komma in i riksdagen?",
    unit: "procent", min: 0, max: 15, step: 1, start: 9, answer: 4, perfect: 0, zero: 5,
    explain: "Visste du att riksdagsspärren är 4 procent i hela landet, men att ett parti också kan ta plats med 12 procent i en enda valkrets?"
  },
  {
    id: "sve-slussar", cat: "sverige", type: "slider",
    q: "Hur många slussar har Göta kanal?",
    unit: "slussar", min: 5, max: 150, step: 1, start: 30, answer: 58, perfect: 0, zero: 45,
    explain: "Visste du att Göta kanal har 58 slussar och är 190 kilometer lång, varav ungefär 87 kilometer är grävda?"
  },
  {
    id: "sve-torso", cat: "sverige", type: "slider", group: "torn",
    q: "Hur hög är Turning Torso i Malmö?",
    unit: "m", min: 50, max: 400, step: 1, start: 110, answer: 190, perfect: 2, zero: 100,
    explain: "Visste du att Turning Torso är 190 meter hög och vrider sig 90 grader från botten till toppen?"
  },
  {
    id: "sve-kold", cat: "sverige", type: "slider", group: "vader",
    q: "Hur många minusgrader är Sveriges officiella köldrekord, uppmätt i Vuoggatjålme 1966?",
    unit: "minusgrader", min: 20, max: 90, step: 0.1, start: 35, answer: 52.6, perfect: 0.5, zero: 22,
    explain: "Visste du att det var 52,6 minusgrader i Vuoggatjålme i Lappland den 2 februari 1966?"
  },
  {
    id: "sve-varme", cat: "sverige", type: "slider", group: "vader",
    q: "Hur många plusgrader är Sveriges officiella värmerekord?",
    unit: "plusgrader", min: 25, max: 60, step: 0.5, start: 48, answer: 38, perfect: 0, zero: 10,
    explain: "Visste du att 38 grader har uppmätts två gånger, i Ultuna 1933 och i Målilla 1947?"
  },
  {
    id: "sve-stader", cat: "sverige", type: "order",
    q: "Lägg städerna efter folkmängd, störst först.",
    hint: "Flest invånare först",
    items: ["Stockholm", "Göteborg", "Malmö", "Uppsala"],
    explain: "Visste du att Stockholm är störst, följt av Göteborg och Malmö, och att Uppsala är landets fjärde största stad?"
  },
  {
    id: "sve-soder", cat: "sverige", type: "order",
    q: "Lägg landskapen från söder till norr.",
    hint: "Sydligast först",
    items: ["Skåne", "Småland", "Dalarna", "Lappland"],
    explain: "Visste du att Skåne ligger längst söderut, sedan Småland och Dalarna, och att Lappland är Sveriges största landskap?"
  },
  {
    id: "sve-oarna", cat: "sverige", type: "order",
    q: "Lägg öarna efter yta, störst först.",
    hint: "Störst yta först",
    items: ["Gotland", "Öland", "Orust", "Hisingen"],
    explain: "Visste du att Gotland är störst av de här fyra, följt av Öland, Orust och sist Hisingen, där en stor del av Göteborg ligger?"
  },
  {
    id: "sve-sedlar", cat: "sverige", type: "order",
    q: "Lägg personerna efter värdet på sedeln de finns på, lägst först.",
    hint: "Lägst värde först",
    items: ["Astrid Lindgren", "Evert Taube", "Greta Garbo", "Ingmar Bergman"],
    explain: "Visste du att Astrid Lindgren finns på 20-lappen, Evert Taube på 50-lappen, Greta Garbo på 100-lappen och Ingmar Bergman på 200-lappen?"
  },
  {
    id: "sve-kust", cat: "sverige", type: "order",
    q: "Lägg städerna från norr till söder.",
    hint: "Nordligast först",
    items: ["Luleå", "Umeå", "Gävle", "Växjö"],
    explain: "Visste du att Luleå ligger nordligast av de här, sedan Umeå och Gävle, och att Växjö ligger inne i Småland?"
  },
  {
    id: "sve-skane", cat: "sverige", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "lund", label: "Lund" },
      { id: "ystad", label: "Ystad" },
      { id: "trelleborg", label: "Trelleborg" },
      { id: "varberg", label: "Varberg" }
    ],
    odd: "varberg",
    explain: "Visste du att Lund, Ystad och Trelleborg ligger i Skåne, medan Varberg ligger i Halland?"
  },
  {
    id: "sve-vatten", cat: "sverige", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "siljan", label: "Siljan" },
      { id: "storsjon", label: "Storsjön" },
      { id: "hornavan", label: "Hornavan" },
      { id: "dalalven", label: "Dalälven" }
    ],
    odd: "dalalven",
    explain: "Visste du att Siljan, Storsjön och Hornavan är sjöar, medan Dalälven är en älv?"
  },
  {
    id: "sve-norrland", cat: "sverige", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "medelpad", label: "Medelpad" },
      { id: "angermanland", label: "Ångermanland" },
      { id: "halsingland", label: "Hälsingland" },
      { id: "varmland", label: "Värmland" }
    ],
    odd: "varmland",
    explain: "Visste du att Medelpad, Ångermanland och Hälsingland hör till Norrland, medan Värmland hör till Svealand?"
  },
  {
    id: "sve-park", cat: "sverige", type: "odd",
    q: "Vilken är inte en nationalpark?",
    items: [
      { id: "sarek", label: "Sarek" },
      { id: "abisko", label: "Abisko" },
      { id: "tyresta", label: "Tyresta" },
      { id: "are", label: "Åre" }
    ],
    odd: "are",
    explain: "Visste du att Sarek, Abisko och Tyresta är nationalparker, medan Åre är en skidort?"
  },
  {
    id: "sve-inteo", cat: "sverige", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "oland", label: "Öland" },
      { id: "gotland", label: "Gotland" },
      { id: "tjorn", label: "Tjörn" },
      { id: "osterlen", label: "Österlen" }
    ],
    odd: "osterlen",
    explain: "Visste du att Öland, Gotland och Tjörn är öar, medan Österlen är ett område i sydöstra Skåne?"
  },
  {
    id: "sve-gbg", cat: "sverige", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "haga", label: "Haga" },
      { id: "orgryte", label: "Örgryte" },
      { id: "angered", label: "Angered" },
      { id: "mollevangen", label: "Möllevången" }
    ],
    odd: "mollevangen",
    explain: "Visste du att Haga, Örgryte och Angered finns i Göteborg, medan Möllevången är en stadsdel i Malmö?"
  },
  {
    id: "sve-sangen", cat: "sverige", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Ordet Sverige finns med i de två första verserna av Du gamla, du fria.",
    answer: false,
    explain: "Visste du att nationalsångens två första verser aldrig nämner Sverige, bara Norden?"
  },
  {
    id: "sve-alleman", cat: "sverige", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Allemansrätten nämns i Sveriges grundlag.",
    answer: true,
    explain: "Visste du att regeringsformen säger att alla ska ha tillgång till naturen enligt allemansrätten, men att detaljerna inte står där?"
  },
  {
    id: "sve-roddag", cat: "sverige", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Sveriges nationaldag har varit röd dag sedan 1800-talet.",
    answer: false,
    explain: "Visste du att den 6 juni blev helgdag först 2005, då annandag pingst slutade att vara röd dag?"
  },
  {
    id: "sve-mitten", cat: "sverige", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Sveriges geografiska mittpunkt brukar anges till Medelpad, långt norr om Stockholm.",
    answer: true,
    explain: "Visste du att berget Flataklocken i Medelpad räknas som mittpunkten, eftersom landet sträcker sig så långt norrut?"
  },
  {
    id: "sve-huvudstad", cat: "sverige", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Stockholm var Sveriges huvudstad redan på vikingatiden.",
    answer: false,
    explain: "Visste du att Stockholm nämns i skrift först 1252, ungefär två hundra år efter vikingatidens slut?"
  },
  {
    id: "sve-kanaler", cat: "sverige", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Göteborgs kanaler planerades med hjälp av holländare.",
    answer: true,
    explain: "Visste du att holländska byggmästare hjälpte till att planera Göteborg på 1600-talet, och att staden därför fick kanaler som Amsterdam?"
  },
  {
    id: "sve-dalahast", cat: "sverige", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Dalahästar tillverkas traditionellt i Nusnäs utanför Mora.",
    answer: true,
    explain: "Visste du att byn Nusnäs är känd för sina målade dalahästar, och att hästen blev en symbol för Sverige efter världsutställningen i New York 1939?"
  },
  {
    id: "his-titanic", cat: "historia", type: "slider",
    q: "Vilket år sjönk Titanic?",
    unit: "", min: 1850, max: 1990, step: 1, start: 1935, answer: 1912, perfect: 0, zero: 30,
    explain: "Visste du att Titanic gick på ett isberg sent den 14 april 1912 och sjönk några timmar senare?"
  },
  {
    id: "his-rost", cat: "historia", type: "slider",
    q: "Vilket år fick kvinnor rösta i ett svenskt riksdagsval för första gången?",
    unit: "", min: 1850, max: 1980, step: 1, start: 1945, answer: 1921, perfect: 0, zero: 35,
    explain: "Visste du att kvinnor röstade i riksdagsvalet för första gången 1921, och att fem kvinnor då valdes in?"
  },
  {
    id: "his-union", cat: "historia", type: "slider",
    q: "Vilket år bildades Kalmarunionen?",
    unit: "", min: 1100, max: 1700, step: 1, start: 1520, answer: 1397, perfect: 0, zero: 110,
    explain: "Visste du att Kalmarunionen bildades 1397 och förenade Danmark, Norge och Sverige under en gemensam kung?"
  },
  {
    id: "his-tjernobyl", cat: "historia", type: "slider",
    q: "Vilket år skedde kärnkraftsolyckan i Tjernobyl?",
    unit: "", min: 1950, max: 2015, step: 1, start: 1972, answer: 1986, perfect: 0, zero: 20,
    explain: "Visste du att olyckan i Tjernobyl den 26 april 1986 blev känd i väst efter att larmet gått vid Forsmark i Sverige?"
  },
  {
    id: "his-poltava", cat: "historia", type: "slider",
    q: "Vilket år förlorade Karl XII slaget vid Poltava?",
    unit: "", min: 1550, max: 1900, step: 1, start: 1800, answer: 1709, perfect: 0, zero: 70,
    explain: "Visste du att nederlaget vid Poltava 1709 brukar ses som början på slutet för den svenska stormaktstiden?"
  },
  {
    id: "his-pest", cat: "historia", type: "slider",
    q: "Vilket år nådde digerdöden Sverige?",
    unit: "", min: 1000, max: 1800, step: 1, start: 1600, answer: 1350, perfect: 1, zero: 150,
    explain: "Visste du att digerdöden kom till Sverige 1350, året efter att den nått Norge?"
  },
  {
    id: "his-elizabeth", cat: "historia", type: "slider",
    q: "Hur många år hann Elizabeth II sitta på den brittiska tronen?",
    unit: "år", min: 10, max: 100, step: 1, start: 40, answer: 70, perfect: 0, zero: 25,
    explain: "Visste du att Elizabeth II blev drottning 1952 och regerade i 70 år, längst av alla brittiska monarker?"
  },
  {
    id: "his-hundra", cat: "historia", type: "slider",
    q: "Hur många år varade hundraårskriget?",
    unit: "år", min: 30, max: 250, step: 1, start: 100, answer: 116, perfect: 0, zero: 50,
    explain: "Visste du att hundraårskriget mellan England och Frankrike pågick från 1337 till 1453, alltså i 116 år med avbrott?"
  },
  {
    id: "his-uppfinn", cat: "historia", type: "order",
    q: "Lägg uppfinningarna i tidsordning, äldst först.",
    hint: "Äldst först",
    items: ["Gutenbergs tryckpress", "James Watts ångmaskin", "Telefonen", "Bröderna Wrights flygplan"],
    explain: "Visste du att Gutenberg tryckte böcker på 1400-talet, att Watt förbättrade ångmaskinen på 1760-talet, att telefonen patenterades 1876 och att bröderna Wright flög 1903?"
  },
  {
    id: "his-epoker", cat: "historia", type: "order",
    q: "Lägg epokerna i Nordens historia i ordning, äldst först.",
    hint: "Äldst först",
    items: ["Stenåldern", "Bronsåldern", "Järnåldern", "Medeltiden"],
    explain: "Visste du att vikingatiden räknas som slutet av järnåldern i Norden, och att medeltiden börjar först därefter?"
  },
  {
    id: "his-fodda", cat: "historia", type: "order",
    q: "Lägg personerna efter när de levde, äldst först.",
    hint: "Levde först",
    items: ["Julius Caesar", "Karl den store", "Leonardo da Vinci", "Napoleon"],
    explain: "Visste du att Caesar levde under det sista århundradet före vår tideräkning, Karl den store omkring år 800, Leonardo da Vinci på 1400-talet och Napoleon omkring år 1800?"
  },
  {
    id: "his-rymd", cat: "historia", type: "order", group: "rymd",
    q: "Lägg rymdhändelserna i tidsordning, äldst först.",
    hint: "Äldst först",
    items: ["Sputnik 1", "Jurij Gagarins rymdfärd", "Första månlandningen med människor", "Första rymdfärjan"],
    explain: "Visste du att Sputnik sköts upp 1957, Gagarin flög 1961, Apollo 11 landade 1969 och rymdfärjan Columbia lyfte 1981?"
  },
  {
    id: "his-statsmin", cat: "historia", type: "order",
    q: "Lägg statsministrarna efter när de först tillträdde, äldst först.",
    hint: "Tillträdde först",
    items: ["Tage Erlander", "Olof Palme", "Göran Persson", "Fredrik Reinfeldt"],
    explain: "Visste du att Erlander tillträdde 1946, Palme 1969, Persson 1996 och Reinfeldt 2006?"
  },
  {
    id: "his-byggen", cat: "historia", type: "order",
    q: "Lägg byggnaderna efter ålder, äldst först.",
    hint: "Äldst först",
    items: ["Cheopspyramiden", "Colosseum", "Notre-Dame i Paris", "Eiffeltornet"],
    explain: "Visste du att Cheopspyramiden är över 4 500 år gammal, medan Colosseum är från första århundradet, Notre-Dame från medeltiden och Eiffeltornet från 1889?"
  },
  {
    id: "his-kejsare", cat: "historia", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "augustus", label: "Augustus" },
      { id: "nero", label: "Nero" },
      { id: "caligula", label: "Caligula" },
      { id: "perikles", label: "Perikles" }
    ],
    odd: "perikles",
    explain: "Visste du att Augustus, Nero och Caligula var romerska kejsare, medan Perikles var statsman i Aten?"
  },
  {
    id: "his-president", cat: "historia", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "abraham-lincoln", label: "Abraham Lincoln" },
      { id: "george-washington", label: "George Washington" },
      { id: "franklin-d-roosevelt", label: "Franklin D Roosevelt" },
      { id: "winston-churchill", label: "Winston Churchill" }
    ],
    odd: "winston-churchill",
    explain: "Visste du att Lincoln, Washington och Roosevelt var presidenter i USA, medan Churchill var Storbritanniens premiärminister?"
  },
  {
    id: "his-gudar", cat: "historia", type: "odd", group: "viking",
    q: "Vilken hör inte hit?",
    items: [
      { id: "oden", label: "Oden" },
      { id: "tor", label: "Tor" },
      { id: "freja", label: "Freja" },
      { id: "zeus", label: "Zeus" }
    ],
    odd: "zeus",
    explain: "Visste du att Oden, Tor och Freja hör till den nordiska mytologin, medan Zeus är grekernas högste gud?"
  },
  {
    id: "his-underverk", cat: "historia", type: "odd",
    q: "Vilket räknas inte till antikens sju underverk?",
    items: [
      { id: "kolossen-pa-rhodos", label: "Kolossen på Rhodos" },
      { id: "fyrtornet-pa-faros", label: "Fyrtornet på Faros" },
      { id: "babylons-hangande-tradga", label: "Babylons hängande trädgårdar" },
      { id: "colosseum", label: "Colosseum" }
    ],
    odd: "colosseum",
    explain: "Visste du att Colosseum byggdes först efter att listan över antikens sju underverk hade tagit form, och att bara Cheopspyramiden av de sju står kvar?"
  },
  {
    id: "his-drottning", cat: "historia", type: "odd",
    q: "Vem av dem har inte själv regerat Sverige?",
    items: [
      { id: "kristina", label: "Kristina" },
      { id: "ulrika-eleonora", label: "Ulrika Eleonora" },
      { id: "margareta", label: "Margareta" },
      { id: "silvia", label: "Silvia" }
    ],
    odd: "silvia",
    explain: "Visste du att Margareta, Kristina och Ulrika Eleonora styrde Sverige, medan Silvia är drottning genom sitt äktenskap med kungen?"
  },
  {
    id: "his-sjofarare", cat: "historia", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "ferdinand-magellan", label: "Ferdinand Magellan" },
      { id: "vasco-da-gama", label: "Vasco da Gama" },
      { id: "christofer-columbus", label: "Christofer Columbus" },
      { id: "galileo-galilei", label: "Galileo Galilei" }
    ],
    odd: "galileo-galilei",
    explain: "Visste du att Magellan, da Gama och Columbus var sjöfarare, medan Galilei var astronom och fysiker?"
  },
  {
    id: "his-bakelse", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Det är belagt att Marie-Antoinette sa att folket kunde äta bakelser.",
    answer: false,
    explain: "Visste du att det saknas belägg för att Marie-Antoinette sa så, och att en liknande historia skrevs ned av Rousseau när hon var barn?"
  },
  {
    id: "his-barth", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Sverige har haft en koloni i Karibien.",
    answer: true,
    explain: "Visste du att ön Saint-Barthélemy var svensk från 1784 till 1878, och att huvudorten fortfarande heter Gustavia?"
  },
  {
    id: "his-einstein", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Albert Einstein blev underkänd i matematik i skolan.",
    answer: false,
    explain: "Visste du att Einstein var mycket duktig i matematik redan som barn, och att han själv förnekade ryktet?"
  },
  {
    id: "his-oxford", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Undervisningen i Oxford började innan aztekerna grundade sin huvudstad Tenochtitlan.",
    answer: true,
    explain: "Visste du att det fanns undervisning i Oxford redan 1096, medan Tenochtitlan brukar sägas vara grundat 1325?"
  },
  {
    id: "his-kort", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Historiens kortaste krig varade i mindre än en timme.",
    answer: true,
    explain: "Visste du att kriget mellan Storbritannien och Zanzibar 1896 var över på ungefär 40 minuter?"
  },
  {
    id: "his-fax", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Faxen patenterades före telefonen.",
    answer: true,
    explain: "Visste du att Alexander Bain fick patent på en tidig fax 1843, medan Bell fick sitt telefonpatent 1876?"
  },
  {
    id: "his-noll", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Romarna skrev talet noll med bokstaven N i sina vanliga romerska siffror.",
    answer: false,
    explain: "Visste du att de romerska siffrorna saknar tecken för noll, och att nollan kom till Europa via Indien och arabvärlden?"
  },
  {
    id: "his-ekonomi", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Alfred Nobel instiftade ekonomipriset i sitt testamente.",
    answer: false,
    explain: "Visste du att ekonomipriset instiftades av Riksbanken 1968, drygt 70 år efter Nobels död?"
  },
  {
    id: "his-kaffe", cat: "historia", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Kaffe har varit förbjudet i Sverige flera gånger.",
    answer: true,
    explain: "Visste du att kaffe förbjöds i flera omgångar på 1700-talet och början av 1800-talet, utan att svenskarna slutade dricka det?"
  },
  {
    id: "vet-tander", cat: "vetenskap", type: "slider",
    q: "Hur många tänder har en vuxen med alla visdomständer kvar?",
    unit: "tänder", min: 10, max: 64, step: 1, start: 24, answer: 32, perfect: 0, zero: 14,
    explain: "Visste du att en full uppsättning är 32 tänder, medan ett barn har 20 mjölktänder?"
  },
  {
    id: "vet-amnen", cat: "vetenskap", type: "slider",
    q: "Hur många grundämnen finns i dagens periodiska system?",
    unit: "grundämnen", min: 40, max: 250, step: 1, start: 80, answer: 118, perfect: 0, zero: 45,
    explain: "Visste du att det periodiska systemet har 118 grundämnen, och att nummer 118 heter oganesson?"
  },
  {
    id: "vet-ljud", cat: "vetenskap", type: "slider",
    q: "Hur snabbt rör sig ljudet i luft vid 20 grader?",
    unit: "m/s", min: 50, max: 1000, step: 1, start: 700, answer: 343, perfect: 5, zero: 250,
    explain: "Visste du att ljudet går cirka 343 meter i sekunden i 20-gradig luft, så att åskan hörs ungefär tre sekunder per kilometer efter blixten?"
  },
  {
    id: "vet-noll", cat: "vetenskap", type: "slider",
    q: "Hur många minusgrader Celsius är den absoluta nollpunkten, avrundat till heltal?",
    unit: "minusgrader", min: 50, max: 600, step: 1, start: 150, answer: 273, perfect: 1, zero: 150,
    explain: "Visste du att den absoluta nollpunkten är minus 273,15 grader Celsius, och att det inte går att komma kallare än så?"
  },
  {
    id: "vet-solljus", cat: "vetenskap", type: "slider",
    q: "Hur många sekunder tar det för solens ljus att nå jorden?",
    unit: "sekunder", min: 10, max: 1500, step: 1, start: 60, answer: 499, perfect: 10, zero: 400,
    explain: "Visste du att solljuset behöver ungefär 499 sekunder, alltså drygt åtta minuter, för att nå jorden?"
  },
  {
    id: "vet-omkrets", cat: "vetenskap", type: "slider",
    q: "Hur lång är jordens omkrets vid ekvatorn?",
    unit: "km", min: 10000, max: 100000, step: 5, start: 20000, answer: 40075, perfect: 300, zero: 25000,
    explain: "Visste du att jordens omkrets vid ekvatorn är cirka 40 075 kilometer, lite längre än runt polerna?"
  },
  {
    id: "vet-merkurius", cat: "vetenskap", type: "slider", group: "planeter",
    q: "Hur många jorddygn tar det för Merkurius att gå ett varv runt solen?",
    unit: "dygn", min: 10, max: 400, step: 1, start: 250, answer: 88, perfect: 0, zero: 100,
    explain: "Visste du att ett år på Merkurius bara är 88 jorddygn långt?"
  },
  {
    id: "vet-elefant", cat: "vetenskap", type: "slider", group: "draktig",
    q: "Hur många månader är en elefant ungefär dräktig?",
    unit: "månader", min: 3, max: 48, step: 1, start: 12, answer: 22, perfect: 1, zero: 13,
    explain: "Visste du att elefanten är dräktig i ungefär 22 månader, längst av alla däggdjur på land?"
  },
  {
    id: "vet-giraff", cat: "vetenskap", type: "slider",
    q: "Hur många halskotor har en giraff?",
    unit: "halskotor", min: 2, max: 40, step: 1, start: 25, answer: 7, perfect: 0, zero: 14,
    explain: "Visste du att giraffen har sju halskotor precis som människan, fast varje kota kan vara 25 centimeter lång?"
  },
  {
    id: "vet-fart", cat: "vetenskap", type: "order",
    q: "Lägg djuren efter toppfart, långsammast först.",
    hint: "Långsammast först",
    items: ["Sköldpadda på land", "Människa", "Galopphäst", "Gepard"],
    explain: "Visste du att de snabbaste människorna når runt 44 km/h, galopphästar omkring 70 och geparden ungefär 100?"
  },
  {
    id: "vet-litet", cat: "vetenskap", type: "order",
    q: "Lägg sakerna från minst till störst.",
    hint: "Minst först",
    items: ["Elektron", "Atom", "Bakterie", "Myra"],
    explain: "Visste du att en atom är tusentals gånger mindre än en bakterie, och att elektronen är så liten att ingen har kunnat mäta dess storlek?"
  },
  {
    id: "vet-yttre", cat: "vetenskap", type: "order", group: "planeter",
    q: "Lägg planeterna i ordning från solen och utåt.",
    hint: "Närmast solen först",
    items: ["Jupiter", "Saturnus", "Uranus", "Neptunus"],
    explain: "Visste du att Jupiter är den närmaste av jätteplaneterna, och att Neptunus behöver ungefär 165 år för ett varv runt solen?"
  },
  {
    id: "vet-smalt", cat: "vetenskap", type: "order",
    q: "Lägg ämnena efter smältpunkt, lägst först.",
    hint: "Lägst smältpunkt först",
    items: ["Kvicksilver", "Is", "Guld", "Järn"],
    explain: "Visste du att kvicksilver smälter vid minus 39 grader, is vid noll, guld vid 1 064 och järn vid 1 538?"
  },
  {
    id: "vet-drakt", cat: "vetenskap", type: "order", group: "draktig",
    q: "Lägg djuren efter hur länge de bär sina ungar, kortast först.",
    hint: "Kortast tid först",
    items: ["Mus", "Katt", "Människa", "Elefant"],
    explain: "Visste du att en mus är dräktig i ungefär tre veckor, en katt i nio veckor, människan i nio månader och elefanten i nästan två år?"
  },
  {
    id: "vet-tungt", cat: "vetenskap", type: "order",
    q: "Lägg djuren efter vikt, tyngst först.",
    hint: "Tyngst först",
    items: ["Blåval", "Afrikansk elefant", "Älg", "Varg"],
    explain: "Visste du att blåvalen kan väga över 100 ton, elefanten omkring 6 ton, älgen några hundra kilo och vargen omkring 45 kilo?"
  },
  {
    id: "vet-liv", cat: "vetenskap", type: "order",
    q: "Lägg livets historia i ordning, äldst först.",
    hint: "Fanns först på jorden",
    items: ["Fiskar", "Dinosaurier", "Mammutar", "Människan (Homo sapiens)"],
    explain: "Visste du att fiskarna är omkring 500 miljoner år gamla, medan vår egen art bara har funnits i ungefär 300 000 år?"
  },
  {
    id: "vet-flyga", cat: "vetenskap", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "struts", label: "Struts" },
      { id: "pingvin", label: "Pingvin" },
      { id: "kiwi", label: "Kiwi" },
      { id: "svan", label: "Svan" }
    ],
    odd: "svan",
    explain: "Visste du att struts, pingvin och kiwi inte kan flyga, medan svanen hör till de tyngsta fåglar som kan det?"
  },
  {
    id: "vet-haj", cat: "vetenskap", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "delfin", label: "Delfin" },
      { id: "sal", label: "Säl" },
      { id: "spackhuggare", label: "Späckhuggare" },
      { id: "haj", label: "Haj" }
    ],
    odd: "haj",
    explain: "Visste du att delfin, säl och späckhuggare är däggdjur som andas luft, medan hajen är en fisk med gälar?"
  },
  {
    id: "vet-gaser", cat: "vetenskap", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "helium", label: "Helium" },
      { id: "neon", label: "Neon" },
      { id: "argon", label: "Argon" },
      { id: "kvave", label: "Kväve" }
    ],
    odd: "kvave",
    explain: "Visste du att helium, neon och argon är ädelgaser, medan kväve inte är det trots att det utgör 78 procent av luften?"
  },
  {
    id: "vet-gnagare", cat: "vetenskap", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "mus", label: "Mus" },
      { id: "baver", label: "Bäver" },
      { id: "ekorre", label: "Ekorre" },
      { id: "kanin", label: "Kanin" }
    ],
    odd: "kanin",
    explain: "Visste du att mus, bäver och ekorre är gnagare, medan kaninen är ett hardjur?"
  },
  {
    id: "vet-insekt", cat: "vetenskap", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "bi", label: "Bi" },
      { id: "myra", label: "Myra" },
      { id: "skalbagge", label: "Skalbagge" },
      { id: "spindel", label: "Spindel" }
    ],
    odd: "spindel",
    explain: "Visste du att bi, myra och skalbagge är insekter med sex ben, medan spindeln har åtta och är ett spindeldjur?"
  },
  {
    id: "vet-barr", cat: "vetenskap", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "gran", label: "Gran" },
      { id: "tall", label: "Tall" },
      { id: "en", label: "En" },
      { id: "bjork", label: "Björk" }
    ],
    odd: "bjork",
    explain: "Visste du att gran, tall och en är barrväxter, medan björken är ett lövträd?"
  },
  {
    id: "vet-metall", cat: "vetenskap", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "jarn", label: "Järn" },
      { id: "koppar", label: "Koppar" },
      { id: "kvicksilver", label: "Kvicksilver" },
      { id: "svavel", label: "Svavel" }
    ],
    odd: "svavel",
    explain: "Visste du att järn, koppar och till och med flytande kvicksilver är metaller, medan svavel är en icke-metall?"
  },
  {
    id: "vet-blackfisk", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "En åttaarmad bläckfisk har tre hjärtan.",
    answer: true,
    explain: "Visste du att bläckfisken har två hjärtan för gälarna och ett för resten av kroppen, och att blodet är blått?"
  },
  {
    id: "vet-blixt", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Blixten slår aldrig ned två gånger på samma ställe.",
    answer: false,
    explain: "Visste du att höga byggnader träffas gång på gång, och att Empire State Building får omkring 20 blixtnedslag om året?"
  },
  {
    id: "vet-hjarna", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Människan använder bara tio procent av sin hjärna.",
    answer: false,
    explain: "Visste du att hjärnavbildning visar att vi använder i stort sett hela hjärnan, även när vi sover?"
  },
  {
    id: "vet-isbjorn", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Isbjörnen har svart hud under pälsen.",
    answer: true,
    explain: "Visste du att isbjörnens hud är svart, och att hårstråna är genomskinliga och bara ser vita ut?"
  },
  {
    id: "vet-struts", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Strutsar sticker huvudet i sanden när de blir rädda.",
    answer: false,
    explain: "Visste du att strutsen springer eller trycker sig mot marken, och att myten kan komma av att den vänder sina ägg i en grop?"
  },
  {
    id: "vet-sjohast", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Hos sjöhästar är det hanen som föder ungarna.",
    answer: true,
    explain: "Visste du att honan lägger äggen i hanens ficka på magen, där de utvecklas tills han föder fram ungarna?"
  },
  {
    id: "vet-fladder", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Fladdermöss är blinda.",
    answer: false,
    explain: "Visste du att fladdermöss kan se, men att många arter i mörkret hittar bättre med hjälp av ekon?"
  },
  {
    id: "vet-koala", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Koalan är en sorts björn.",
    answer: false,
    explain: "Visste du att koalan är ett pungdjur och närmare släkt med vombaten än med någon björn?"
  },
  {
    id: "vet-koka", cat: "vetenskap", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Vatten kokar vid lägre temperatur på ett högt berg än vid havet.",
    answer: true,
    explain: "Visste du att vatten kokar redan vid ungefär 70 grader på toppen av Mount Everest, eftersom lufttrycket är så lågt?"
  },
  {
    id: "kul-pippi", cat: "kultur", type: "slider", group: "pippi",
    q: "Vilket år kom den första boken om Pippi Långstrump?",
    unit: "", min: 1900, max: 2000, step: 1, start: 1962, answer: 1945, perfect: 0, zero: 25,
    explain: "Visste du att Pippi Långstrump gavs ut 1945, efter att ett annat förlag hade tackat nej till manuset?"
  },
  {
    id: "kul-mozart", cat: "kultur", type: "slider",
    q: "Hur gammal blev Mozart?",
    unit: "år", min: 10, max: 100, step: 1, start: 65, answer: 35, perfect: 0, zero: 25,
    explain: "Visste du att Mozart dog 1791, bara 35 år gammal, och hann ändå skriva över 600 verk?"
  },
  {
    id: "kul-piano", cat: "kultur", type: "slider",
    q: "Hur många tangenter har ett vanligt piano?",
    unit: "tangenter", min: 30, max: 160, step: 1, start: 60, answer: 88, perfect: 0, zero: 35,
    explain: "Visste du att ett vanligt piano har 88 tangenter, 52 vita och 36 svarta?"
  },
  {
    id: "kul-minecraft", cat: "kultur", type: "slider", group: "spel",
    q: "Vilket år släpptes den färdiga versionen av Minecraft?",
    unit: "", min: 1990, max: 2025, step: 1, start: 2016, answer: 2011, perfect: 0, zero: 10,
    explain: "Visste du att Minecraft skapades av svensken Markus Persson och släpptes i färdig version i november 2011?"
  },
  {
    id: "kul-liseberg", cat: "kultur", type: "slider",
    q: "Vilket år öppnade Liseberg?",
    unit: "", min: 1850, max: 2010, step: 1, start: 1960, answer: 1923, perfect: 0, zero: 40,
    explain: "Visste du att Liseberg öppnade 1923 till Göteborgs 300-årsjubileum, två år försenat?"
  },
  {
    id: "kul-nintendo", cat: "kultur", type: "slider", group: "spel",
    q: "Vilket år grundades Nintendo?",
    unit: "", min: 1850, max: 2000, step: 1, start: 1975, answer: 1889, perfect: 0, zero: 60,
    explain: "Visste du att Nintendo grundades 1889 i Kyoto och började med att tillverka spelkort?"
  },
  {
    id: "kul-beethoven", cat: "kultur", type: "slider",
    q: "Hur många fullbordade symfonier skrev Beethoven?",
    unit: "symfonier", min: 1, max: 40, step: 1, start: 25, answer: 9, perfect: 0, zero: 14,
    explain: "Visste du att Beethoven skrev nio symfonier, och att den nionde slutar med körsången som blev EU:s hymn?"
  },
  {
    id: "kul-komp", cat: "kultur", type: "order",
    q: "Lägg kompositörerna efter födelseår, äldst först.",
    hint: "Äldst född först",
    items: ["Johann Sebastian Bach", "Wolfgang Amadeus Mozart", "Ludwig van Beethoven", "Igor Stravinskij"],
    explain: "Visste du att Bach föddes 1685, Mozart 1756, Beethoven 1770 och Stravinskij 1882?"
  },
  {
    id: "kul-hits", cat: "kultur", type: "order",
    q: "Lägg de svenska världshitsen i tidsordning, äldst först.",
    hint: "Äldst först",
    items: ["Mamma Mia (ABBA)", "The Look (Roxette)", "All That She Wants (Ace of Base)", "Don't You Worry Child (Swedish House Mafia)"],
    explain: "Visste du att Mamma Mia kom 1975, The Look blev etta i USA 1989, All That She Wants kom 1992 och Don't You Worry Child 2012?"
  },
  {
    id: "kul-malare", cat: "kultur", type: "order",
    q: "Lägg konstnärerna efter födelseår, äldst först.",
    hint: "Äldst född först",
    items: ["Leonardo da Vinci", "Rembrandt", "Vincent van Gogh", "Pablo Picasso"],
    explain: "Visste du att Leonardo föddes 1452, Rembrandt 1606, van Gogh 1853 och Picasso 1881?"
  },
  {
    id: "kul-konsol", cat: "kultur", type: "order", group: "spel",
    q: "Lägg spelkonsolerna efter när de först släpptes, äldst först.",
    hint: "Äldst först",
    items: ["Nintendo Entertainment System", "Den första Playstation", "Den första Xbox", "Nintendo Switch"],
    explain: "Visste du att Nintendos klassiker kom i Japan 1983, Playstation 1994, Xbox 2001 och Switch 2017?"
  },
  {
    id: "kul-hpbok", cat: "kultur", type: "order", group: "hp",
    q: "Lägg Harry Potter-böckerna i rätt ordning.",
    hint: "Första boken först",
    items: ["Hemligheternas kammare", "Fången från Azkaban", "Den flammande bägaren", "Fenixorden"],
    explain: "Visste du att det här är bok två till fem i serien, och att Fenixorden är den längsta av alla sju?"
  },
  {
    id: "kul-strak", cat: "kultur", type: "order",
    q: "Lägg stråkinstrumenten från minst till störst.",
    hint: "Minst först",
    items: ["Fiol", "Altfiol", "Cello", "Kontrabas"],
    explain: "Visste du att fiolen är minst och ljusast, medan kontrabasen kan vara runt 180 centimeter hög?"
  },
  {
    id: "kul-spel", cat: "kultur", type: "order", group: "spel",
    q: "Lägg spelen efter när de kom, äldst först.",
    hint: "Äldst först",
    items: ["Pac-Man", "Tetris", "The Sims", "Fortnite"],
    explain: "Visste du att Pac-Man kom 1980, Tetris 1984, The Sims 2000 och Fortnite 2017?"
  },
  {
    id: "kul-blas", cat: "kultur", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "flojt", label: "Flöjt" },
      { id: "klarinett", label: "Klarinett" },
      { id: "trumpet", label: "Trumpet" },
      { id: "cello", label: "Cello" }
    ],
    odd: "cello",
    explain: "Visste du att flöjt, klarinett och trumpet är blåsinstrument, medan cellon är ett stråkinstrument?"
  },
  {
    id: "kul-beatles", cat: "kultur", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "ringo-starr", label: "Ringo Starr" },
      { id: "paul-mccartney", label: "Paul McCartney" },
      { id: "george-harrison", label: "George Harrison" },
      { id: "mick-jagger", label: "Mick Jagger" }
    ],
    odd: "mick-jagger",
    explain: "Visste du att Ringo, Paul och George spelade i Beatles, medan Mick Jagger är sångare i Rolling Stones?"
  },
  {
    id: "kul-mumin", cat: "kultur", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "snusmumriken", label: "Snusmumriken" },
      { id: "lilla-my", label: "Lilla My" },
      { id: "sniff", label: "Sniff" },
      { id: "laban", label: "Laban" }
    ],
    odd: "laban",
    explain: "Visste du att Snusmumriken, Lilla My och Sniff finns i Tove Janssons Muminböcker, medan spöket Laban skapades av Inger och Lasse Sandberg?"
  },
  {
    id: "kul-shake", cat: "kultur", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "hamlet", label: "Hamlet" },
      { id: "macbeth", label: "Macbeth" },
      { id: "othello", label: "Othello" },
      { id: "faust", label: "Faust" }
    ],
    odd: "faust",
    explain: "Visste du att Hamlet, Macbeth och Othello skrevs av Shakespeare, medan den mest kända Faust är Goethes?"
  },
  {
    id: "kul-deckare", cat: "kultur", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "camilla-lackberg", label: "Camilla Läckberg" },
      { id: "henning-mankell", label: "Henning Mankell" },
      { id: "liza-marklund", label: "Liza Marklund" },
      { id: "jo-nesbo", label: "Jo Nesbø" }
    ],
    odd: "jo-nesbo",
    explain: "Visste du att Läckberg, Mankell och Marklund är svenska deckarförfattare, medan Jo Nesbø är norsk?"
  },
  {
    id: "kul-turtles", cat: "kultur", type: "odd",
    q: "Vilken är inte en av Turtles?",
    items: [
      { id: "leonardo", label: "Leonardo" },
      { id: "donatello", label: "Donatello" },
      { id: "raphael", label: "Raphael" },
      { id: "rembrandt", label: "Rembrandt" }
    ],
    odd: "rembrandt",
    explain: "Visste du att de fyra Turtles heter Leonardo, Donatello, Raphael och Michelangelo efter konstnärer från renässansen?"
  },
  {
    id: "kul-pokemon", cat: "kultur", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "pikachu", label: "Pikachu" },
      { id: "charizard", label: "Charizard" },
      { id: "bulbasaur", label: "Bulbasaur" },
      { id: "sonic", label: "Sonic" }
    ],
    odd: "sonic",
    explain: "Visste du att Pikachu, Charizard och Bulbasaur är Pokémon, medan Sonic är en blå igelkott från Sega?"
  },
  {
    id: "kul-gogh", cat: "kultur", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Vincent van Gogh blev rik på sina tavlor medan han levde.",
    answer: false,
    explain: "Visste du att van Gogh bara sålde ett fåtal verk under sin livstid och försörjdes av sin bror Theo?"
  },
  {
    id: "kul-karin", cat: "kultur", type: "bluff", group: "pippi",
    q: "Sant eller bluff?",
    claim: "Det var Astrid Lindgrens dotter som hittade på namnet Pippi Långstrump.",
    answer: true,
    explain: "Visste du att dottern Karin låg sjuk och bad om en berättelse om Pippi Långstrump, ett namn hon hittade på i stunden?"
  },
  {
    id: "kul-mona", cat: "kultur", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Mona Lisa har blivit stulen från Louvren.",
    answer: true,
    explain: "Visste du att en italiensk hantverkare tog tavlan 1911, och att den var borta i över två år?"
  },
  {
    id: "kul-mario", cat: "kultur", type: "bluff", group: "spel",
    q: "Sant eller bluff?",
    claim: "Super Mario kallades först Jumpman.",
    answer: true,
    explain: "Visste du att figuren hette Jumpman i Donkey Kong 1981 och var snickare innan han blev rörmokare?"
  },
  {
    id: "kul-dov", cat: "kultur", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Beethoven var döv från födseln.",
    answer: false,
    explain: "Visste du att Beethoven började förlora hörseln i vuxen ålder, och att han var nästan helt döv när den nionde symfonin uruppfördes?"
  },
  {
    id: "kul-frank", cat: "kultur", type: "bluff",
    q: "Sant eller bluff?",
    claim: "I Mary Shelleys roman heter monstret Frankenstein.",
    answer: false,
    explain: "Visste du att Frankenstein är namnet på monstrets skapare, medan varelsen själv aldrig får något namn?"
  },
  {
    id: "kul-holmes", cat: "kultur", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Repliken Elementärt, min käre Watson finns ordagrant i Conan Doyles böcker om Sherlock Holmes.",
    answer: false,
    explain: "Visste du att Holmes säger både elementärt och min käre Watson i böckerna, men aldrig som en enda replik?"
  },
  {
    id: "kul-blinka", cat: "kultur", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Blinka lilla stjärna och den engelska alfabetssången har samma melodi.",
    answer: true,
    explain: "Visste du att båda bygger på en fransk melodi från 1700-talet som Mozart skrev variationer på?"
  },
  {
    id: "geo-fn", cat: "geografi", type: "slider",
    q: "Hur många medlemsländer har FN?",
    unit: "länder", min: 50, max: 400, step: 1, start: 120, answer: 193, perfect: 0, zero: 80,
    explain: "Visste du att FN har 193 medlemsländer sedan Sydsudan gick med 2011?"
  },
  {
    id: "geo-burj", cat: "geografi", type: "slider", group: "torn",
    q: "Hur högt är Burj Khalifa i Dubai?",
    unit: "m", min: 200, max: 1500, step: 1, start: 500, answer: 828, perfect: 5, zero: 400,
    explain: "Visste du att Burj Khalifa är 828 meter och har varit världens högsta byggnad sedan 2010?"
  },
  {
    id: "geo-nilen", cat: "geografi", type: "slider",
    q: "Ungefär hur lång är Nilen?",
    unit: "km", min: 1000, max: 15000, step: 10, start: 3000, answer: 6650, perfect: 200, zero: 4000,
    explain: "Visste du att Nilen brukar anges till omkring 6 650 kilometer, och att den rinner norrut till Medelhavet?"
  },
  {
    id: "geo-afrika", cat: "geografi", type: "slider",
    q: "Hur många av FN:s medlemsländer ligger i Afrika?",
    unit: "länder", min: 10, max: 120, step: 1, start: 30, answer: 54, perfect: 0, zero: 30,
    explain: "Visste du att Afrika har 54 av FN:s medlemsländer, fler än någon annan världsdel?"
  },
  {
    id: "geo-ryssland", cat: "geografi", type: "slider",
    q: "Hur många tidszoner har Ryssland?",
    unit: "tidszoner", min: 1, max: 24, step: 1, start: 5, answer: 11, perfect: 0, zero: 8,
    explain: "Visste du att Ryssland har elva tidszoner, så att det kan vara morgon i öster när det är kväll i väster?"
  },
  {
    id: "geo-youtube", cat: "geografi", type: "slider", group: "natet",
    q: "Vilket år lades det första klippet upp på Youtube?",
    unit: "", min: 1992, max: 2022, step: 1, start: 2012, answer: 2005, perfect: 0, zero: 10,
    explain: "Visste du att det första klippet lades upp i april 2005 och visar en av grundarna vid elefanterna på ett zoo?"
  },
  {
    id: "geo-mariana", cat: "geografi", type: "slider",
    q: "Ungefär hur djup är Marianergraven, världshavens djupaste plats?",
    unit: "m", min: 2000, max: 25000, step: 5, start: 5000, answer: 10935, perfect: 150, zero: 7000,
    explain: "Visste du att Marianergraven är ungefär 10 900 meter djup, så att hela Mount Everest skulle få plats under ytan?"
  },
  {
    id: "geo-kanal", cat: "geografi", type: "slider",
    q: "Hur lång är tunneln under Engelska kanalen, avrundat till hela kilometer?",
    unit: "km", min: 10, max: 150, step: 1, start: 25, answer: 50, perfect: 1, zero: 35,
    explain: "Visste du att Eurotunneln är drygt 50 kilometer lång, varav nästan 38 går under havet?"
  },
  {
    id: "geo-storst", cat: "geografi", type: "order",
    q: "Lägg länderna efter yta, störst först.",
    hint: "Störst yta först",
    items: ["Ryssland", "Kanada", "Australien", "Indien"],
    explain: "Visste du att Ryssland är ungefär 17 miljoner kvadratkilometer, Kanada 10, Australien knappt 8 och Indien drygt 3?"
  },
  {
    id: "geo-nordsyd", cat: "geografi", type: "order",
    q: "Lägg huvudstäderna från norr till söder.",
    hint: "Nordligast först",
    items: ["Reykjavik", "Köpenhamn", "Rom", "Nairobi"],
    explain: "Visste du att Reykjavik är världens nordligaste huvudstad i en självständig stat, medan Nairobi ligger strax söder om ekvatorn?"
  },
  {
    id: "geo-folk", cat: "geografi", type: "order",
    q: "Lägg länderna efter folkmängd, flest invånare först.",
    hint: "Flest invånare först",
    items: ["Sverige", "Danmark", "Estland", "Island"],
    explain: "Visste du att Sverige har drygt 10 miljoner invånare, Danmark omkring 6, Estland drygt 1,3 och Island knappt 0,4?"
  },
  {
    id: "geo-social", cat: "geografi", type: "order", group: "natet",
    q: "Lägg tjänsterna efter när de startade, äldst först.",
    hint: "Äldst först",
    items: ["Facebook", "Twitter", "Instagram", "Tiktok"],
    explain: "Visste du att Facebook startade 2004, Twitter 2006, Instagram 2010 och Tiktok 2016?"
  },
  {
    id: "geo-skivor", cat: "geografi", type: "order",
    q: "Lägg medierna efter när de började säljas, äldst först.",
    hint: "Äldst först",
    items: ["Kassettband", "CD", "DVD", "Blu-ray"],
    explain: "Visste du att kassettbandet kom på 1960-talet, cd-skivan 1982, dvd:n 1996 och Blu-ray 2006?"
  },
  {
    id: "geo-byte", cat: "geografi", type: "order",
    q: "Lägg datamängderna från minst till störst.",
    hint: "Minst först",
    items: ["Kilobyte", "Megabyte", "Gigabyte", "Terabyte"],
    explain: "Visste du att varje steg är ungefär tusen gånger större än det förra, så att en terabyte är en miljard kilobyte?"
  },
  {
    id: "geo-delar", cat: "geografi", type: "order",
    q: "Lägg världsdelarna efter yta, störst först.",
    hint: "Störst yta först",
    items: ["Asien", "Afrika", "Nordamerika", "Europa"],
    explain: "Visste du att Asien är störst, följt av Afrika och Nordamerika, och att Europa bara är större än Oceanien?"
  },
  {
    id: "geo-usa", cat: "geografi", type: "order",
    q: "Lägg städerna i USA från öster till väster.",
    hint: "Östligast först",
    items: ["New York", "Chicago", "Denver", "San Francisco"],
    explain: "Visste du att New York ligger vid Atlanten, Chicago vid Michigansjön, Denver vid Klippiga bergen och San Francisco vid Stilla havet?"
  },
  {
    id: "geo-balt", cat: "geografi", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "estland", label: "Estland" },
      { id: "lettland", label: "Lettland" },
      { id: "litauen", label: "Litauen" },
      { id: "polen", label: "Polen" }
    ],
    odd: "polen",
    explain: "Visste du att Estland, Lettland och Litauen är de baltiska länderna, medan Polen inte räknas dit?"
  },
  {
    id: "geo-huvud", cat: "geografi", type: "odd",
    q: "Vilken är inte en huvudstad?",
    items: [
      { id: "canberra", label: "Canberra" },
      { id: "ottawa", label: "Ottawa" },
      { id: "ankara", label: "Ankara" },
      { id: "sydney", label: "Sydney" }
    ],
    odd: "sydney",
    explain: "Visste du att Canberra, Ottawa och Ankara är huvudstäder, medan Sydney är Australiens största stad men inte dess huvudstad?"
  },
  {
    id: "geo-flod", cat: "geografi", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "donau", label: "Donau" },
      { id: "rhen", label: "Rhen" },
      { id: "seine", label: "Seine" },
      { id: "etna", label: "Etna" }
    ],
    odd: "etna",
    explain: "Visste du att Donau, Rhen och Seine är floder, medan Etna är en vulkan på Sicilien?"
  },
  {
    id: "geo-euro", cat: "geografi", type: "odd",
    q: "Vilket land har inte euro?",
    items: [
      { id: "finland", label: "Finland" },
      { id: "tyskland", label: "Tyskland" },
      { id: "spanien", label: "Spanien" },
      { id: "danmark", label: "Danmark" }
    ],
    odd: "danmark",
    explain: "Visste du att Finland, Tyskland och Spanien betalar med euro, medan Danmark har behållit sin krona?"
  },
  {
    id: "geo-kust", cat: "geografi", type: "odd",
    q: "Vilket land har kust mot havet?",
    items: [
      { id: "schweiz", label: "Schweiz" },
      { id: "osterrike", label: "Österrike" },
      { id: "ungern", label: "Ungern" },
      { id: "kroatien", label: "Kroatien" }
    ],
    odd: "kroatien",
    explain: "Visste du att Schweiz, Österrike och Ungern saknar havskust, medan Kroatien har över tusen öar i Adriatiska havet?"
  },
  {
    id: "geo-oland", cat: "geografi", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "island", label: "Island" },
      { id: "japan", label: "Japan" },
      { id: "madagaskar", label: "Madagaskar" },
      { id: "portugal", label: "Portugal" }
    ],
    odd: "portugal",
    explain: "Visste du att Island, Japan och Madagaskar är östater, medan Portugal ligger på det europeiska fastlandet?"
  },
  {
    id: "geo-webb", cat: "geografi", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "chrome", label: "Chrome" },
      { id: "firefox", label: "Firefox" },
      { id: "safari", label: "Safari" },
      { id: "windows", label: "Windows" }
    ],
    odd: "windows",
    explain: "Visste du att Chrome, Firefox och Safari är webbläsare, medan Windows är ett operativsystem?"
  },
  {
    id: "geo-vulkan", cat: "geografi", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "etna", label: "Etna" },
      { id: "vesuvius", label: "Vesuvius" },
      { id: "fuji", label: "Fuji" },
      { id: "matterhorn", label: "Matterhorn" }
    ],
    odd: "matterhorn",
    explain: "Visste du att Etna, Vesuvius och Fuji är vulkaner, medan Matterhorn är en vanlig alptopp?"
  },
  {
    id: "geo-vatikan", cat: "geografi", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Vatikanstaten är världens minsta land.",
    answer: true,
    explain: "Visste du att Vatikanstaten är mindre än en halv kvadratkilometer och ligger helt omgiven av Rom?"
  },
  {
    id: "geo-istanbul", cat: "geografi", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Istanbul ligger i två världsdelar.",
    answer: true,
    explain: "Visste du att Bosporen delar Istanbul så att en del ligger i Europa och en del i Asien?"
  },
  {
    id: "geo-sahara", cat: "geografi", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Sahara är världens största öken.",
    answer: false,
    explain: "Visste du att Antarktis räknas som världens största öken, eftersom en öken definieras av torka och inte av värme?"
  },
  {
    id: "geo-tag", cat: "geografi", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Island saknar järnväg för vanliga tågresor.",
    answer: true,
    explain: "Visste du att Island aldrig har haft någon allmän järnväg, bara några korta spår för byggen?"
  },
  {
    id: "geo-diomede", cat: "geografi", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Som närmast ligger Ryssland och USA mindre än fem kilometer från varandra.",
    answer: true,
    explain: "Visste du att de två Diomedesöarna i Berings sund ligger knappt fyra kilometer isär, men att datumgränsen går mellan dem?"
  },
  {
    id: "geo-gronland", cat: "geografi", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Grönland är större än Afrika.",
    answer: false,
    explain: "Visste du att Afrika är ungefär 14 gånger större än Grönland, men att vanliga världskartor förstorar områden nära polerna?"
  },
  {
    id: "geo-backrub", cat: "geografi", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Google hette Backrub från början.",
    answer: true,
    explain: "Visste du att grundarna kallade sin sökmotor Backrub 1996, innan de bytte till Google?"
  },
  {
    id: "var-dygn", cat: "vardag", type: "slider",
    q: "Hur många sekunder har ett dygn?",
    unit: "sekunder", min: 10000, max: 300000, step: 100, start: 50000, answer: 86400, perfect: 0, zero: 60000,
    explain: "Visste du att ett dygn har 86 400 sekunder, alltså 24 gånger 60 gånger 60?"
  },
  {
    id: "var-basket", cat: "vardag", type: "slider",
    q: "Hur högt sitter korgen i basket?",
    unit: "cm", min: 150, max: 600, step: 1, start: 220, answer: 305, perfect: 2, zero: 100,
    explain: "Visste du att korgen sitter 305 centimeter upp, vilket motsvarar tio engelska fot?"
  },
  {
    id: "var-mal", cat: "vardag", type: "slider",
    q: "Hur brett är ett fotbollsmål för vuxna, mellan stolparna?",
    unit: "cm", min: 200, max: 1500, step: 1, start: 500, answer: 732, perfect: 5, zero: 350,
    explain: "Visste du att fotbollsmålet är 732 centimeter brett och 244 högt, mått som kommer från åtta yard och åtta fot?"
  },
  {
    id: "var-tarning", cat: "vardag", type: "slider",
    q: "Vad blir summan av alla prickar på en vanlig tärning?",
    unit: "prickar", min: 6, max: 60, step: 1, start: 12, answer: 21, perfect: 0, zero: 12,
    explain: "Visste du att en tärning har 21 prickar, och att motstående sidor alltid blir sju tillsammans?"
  },
  {
    id: "var-bowling", cat: "vardag", type: "slider",
    q: "Vilken är den högsta möjliga poängen i en bowlingserie?",
    unit: "poäng", min: 50, max: 800, step: 1, start: 180, answer: 300, perfect: 0, zero: 180,
    explain: "Visste du att en perfekt serie ger 300 poäng och kräver tolv strikar i rad?"
  },
  {
    id: "var-rubik", cat: "vardag", type: "slider",
    q: "Hur många färgade rutor har en vanlig Rubiks kub?",
    unit: "rutor", min: 12, max: 120, step: 1, start: 36, answer: 54, perfect: 0, zero: 30,
    explain: "Visste du att kuben har sex sidor med nio rutor var, alltså 54 rutor?"
  },
  {
    id: "var-ben", cat: "vardag", type: "slider",
    q: "Hur många ben har tre spindlar och två myror tillsammans?",
    unit: "ben", min: 10, max: 80, step: 1, start: 30, answer: 36, perfect: 0, zero: 16,
    explain: "Visste du att tre spindlar har 24 ben och två myror har 12, vilket blir 36?"
  },
  {
    id: "var-dart", cat: "vardag", type: "slider",
    q: "Vilken är den högsta poängen man kan få på tre pilar i dart?",
    unit: "poäng", min: 40, max: 400, step: 1, start: 100, answer: 180, perfect: 0, zero: 100,
    explain: "Visste du att tre trippel-20 ger 180 poäng, medan mitt i prick bara ger 50 per pil?"
  },
  {
    id: "var-helger", cat: "vardag", type: "order",
    q: "Lägg dagarna i den ordning de infaller under året.",
    hint: "Tidigast på året först",
    items: ["Trettondedag jul", "Valborgsmässoafton", "Sveriges nationaldag", "Halloween"],
    explain: "Visste du att trettondedagen är den 6 januari, valborg den 30 april, nationaldagen den 6 juni och halloween den 31 oktober?"
  },
  {
    id: "var-brollop", cat: "vardag", type: "order",
    q: "Lägg bröllopsdagarna i ordning, kortast äktenskap först.",
    hint: "Kortast tid först",
    items: ["Kopparbröllop", "Silverbröllop", "Guldbröllop", "Diamantbröllop"],
    explain: "Visste du att kopparbröllop firas efter tolv och ett halvt år, silver efter 25, guld efter 50 och diamant efter 60?"
  },
  {
    id: "var-bollar", cat: "vardag", type: "order",
    q: "Lägg bollarna från minst till störst.",
    hint: "Minst först",
    items: ["Bordtennisboll", "Tennisboll", "Handboll", "Basketboll"],
    explain: "Visste du att en bordtennisboll är 40 millimeter i diameter, medan en basketboll är omkring 24 centimeter?"
  },
  {
    id: "var-romerska", cat: "vardag", type: "order",
    q: "Lägg de romerska siffrorna från lägst till högst.",
    hint: "Lägst värde först",
    items: ["X", "L", "C", "M"],
    explain: "Visste du att X är 10, L är 50, C är 100 och M är 1 000?"
  },
  {
    id: "var-engelska", cat: "vardag", type: "order",
    q: "Lägg de engelska längdmåtten från kortast till längst.",
    hint: "Kortast först",
    items: ["Inch", "Foot", "Yard", "Mile"],
    explain: "Visste du att en inch är 2,54 centimeter, en foot tolv inch, en yard tre foot och en mile ungefär 1 609 meter?"
  },
  {
    id: "var-poker", cat: "vardag", type: "order",
    q: "Lägg pokerhänderna från svagast till starkast.",
    hint: "Svagast först",
    items: ["Par", "Triss", "Färg", "Kåk"],
    explain: "Visste du att en kåk slår en färg, eftersom den är ovanligare i en vanlig pokergiv?"
  },
  {
    id: "var-prim", cat: "vardag", type: "odd",
    q: "Vilket tal hör inte hit?",
    items: [
      { id: "13", label: "13" },
      { id: "17", label: "17" },
      { id: "19", label: "19" },
      { id: "21", label: "21" }
    ],
    odd: "21",
    explain: "Visste du att 13, 17 och 19 är primtal, medan 21 är 3 gånger 7?"
  },
  {
    id: "var-kvadrat", cat: "vardag", type: "odd",
    q: "Vilket tal hör inte hit?",
    items: [
      { id: "16", label: "16" },
      { id: "36", label: "36" },
      { id: "64", label: "64" },
      { id: "48", label: "48" }
    ],
    odd: "48",
    explain: "Visste du att 16, 36 och 64 är kvadrattal, medan inget heltal gånger sig självt blir 48?"
  },
  {
    id: "var-pasta", cat: "vardag", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "penne", label: "Penne" },
      { id: "fusilli", label: "Fusilli" },
      { id: "farfalle", label: "Farfalle" },
      { id: "focaccia", label: "Focaccia" }
    ],
    odd: "focaccia",
    explain: "Visste du att penne, fusilli och farfalle är pastasorter, medan focaccia är ett italienskt bröd?"
  },
  {
    id: "var-ost", cat: "vardag", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "brie", label: "Brie" },
      { id: "gouda", label: "Gouda" },
      { id: "cheddar", label: "Cheddar" },
      { id: "ciabatta", label: "Ciabatta" }
    ],
    odd: "ciabatta",
    explain: "Visste du att brie, gouda och cheddar är ostar, medan ciabatta är ett bröd vars namn betyder toffel?"
  },
  {
    id: "var-racket", cat: "vardag", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "tennis", label: "Tennis" },
      { id: "badminton", label: "Badminton" },
      { id: "padel", label: "Padel" },
      { id: "handboll", label: "Handboll" }
    ],
    odd: "handboll",
    explain: "Visste du att tennis, badminton och padel spelas med racket, medan handboll spelas med händerna?"
  },
  {
    id: "var-palin", cat: "vardag", type: "odd",
    q: "Vilket namn hör inte hit?",
    items: [
      { id: "anna", label: "Anna" },
      { id: "otto", label: "Otto" },
      { id: "hannah", label: "Hannah" },
      { id: "johan", label: "Johan" }
    ],
    odd: "johan",
    explain: "Visste du att Anna, Otto och Hannah är palindrom som läses likadant åt båda hållen, medan Johan blir Nahoj?"
  },
  {
    id: "var-rot", cat: "vardag", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "morot", label: "Morot" },
      { id: "palsternacka", label: "Palsternacka" },
      { id: "rodbeta", label: "Rödbeta" },
      { id: "purjolok", label: "Purjolök" }
    ],
    odd: "purjolok",
    explain: "Visste du att morot, palsternacka och rödbeta är rotfrukter, medan purjolöken är en lökväxt?"
  },
  {
    id: "var-tomat", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Tomaten är botaniskt sett en frukt.",
    answer: true,
    explain: "Visste du att tomaten är en frukt och till och med ett bär för botanisten, även om vi lagar den som en grönsak?"
  },
  {
    id: "var-socker", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Forskning visar att socker gör barn hyperaktiva.",
    answer: false,
    explain: "Visste du att kontrollerade studier inte hittar något sådant samband, men att föräldrar som tror att barnet ätit socker ofta tycker sig se det?"
  },
  {
    id: "var-fodelse", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "I en grupp på 23 personer är chansen över 50 procent att två fyller år samma dag.",
    answer: true,
    explain: "Visste du att det räcker med 23 personer för drygt 50 procents chans, eftersom gruppen innehåller 253 olika par?"
  },
  {
    id: "var-rakning", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Hår växer ut tjockare om man rakar det.",
    answer: false,
    explain: "Visste du att rakning inte påverkar hårsäcken, men att den avklippta spetsen kan kännas grövre?"
  },
  {
    id: "var-jordnot", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Jordnöten är botaniskt sett en nöt.",
    answer: false,
    explain: "Visste du att jordnöten är en baljväxt, släkt med ärtor och bönor?"
  },
  {
    id: "var-choklad", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Vit choklad innehåller kakaosmör men ingen kakaomassa.",
    answer: true,
    explain: "Visste du att vit choklad görs på kakaosmör, socker och mjölk, och att den därför saknar den bruna färgen?"
  },
  {
    id: "var-a4", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Om man viker ett A4-papper på mitten får det samma form som ett A5.",
    answer: true,
    explain: "Visste du att alla A-format har samma proportioner, och att man får nästa storlek genom att dela arket på mitten?"
  },
  {
    id: "var-fjadrar", cat: "vardag", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Ett kilo järn väger mer än ett kilo fjädrar.",
    answer: false,
    explain: "Visste du att ett kilo alltid är ett kilo, men att fjädrarna tar mycket större plats?"
  },
  {
    id: "fil-titanic", cat: "film", type: "slider", group: "titanic",
    q: "Vilket år hade James Camerons Titanic premiär?",
    unit: "", min: 1970, max: 2020, step: 1, start: 2008, answer: 1997, perfect: 0, zero: 16,
    explain: "Visste du att Titanic hade premiär 1997 och blev den första filmen att spela in över en miljard dollar?"
  },
  {
    id: "fil-oscar", cat: "film", type: "slider", group: "titanic",
    q: "Hur många Oscar vann filmen Titanic?",
    unit: "statyetter", min: 0, max: 25, step: 1, start: 5, answer: 11, perfect: 0, zero: 8,
    explain: "Visste du att Titanic vann elva Oscar, ett rekord den delar med Ben-Hur och Sagan om konungens återkomst?"
  },
  {
    id: "fil-starwars", cat: "film", type: "slider", group: "starwars",
    q: "Vilket år hade den första Star Wars-filmen premiär?",
    unit: "", min: 1950, max: 2010, step: 1, start: 1990, answer: 1977, perfect: 0, zero: 20,
    explain: "Visste du att den första filmen kom 1977 och hette Stjärnornas krig på svenska?"
  },
  {
    id: "fil-snovit", cat: "film", type: "slider", group: "disney",
    q: "Vilket år hade Disneys långfilm Snövit och de sju dvärgarna premiär?",
    unit: "", min: 1900, max: 2000, step: 1, start: 1960, answer: 1937, perfect: 0, zero: 28,
    explain: "Visste du att Snövit och de sju dvärgarna hade premiär 1937 som Disneys första tecknade långfilm?"
  },
  {
    id: "fil-kalle", cat: "film", type: "slider",
    q: "Vilket år visades Kalle Ankas jul för första gången i svensk tv?",
    unit: "", min: 1950, max: 2010, step: 1, start: 1975, answer: 1960, perfect: 0, zero: 22,
    explain: "Visste du att Kalle Anka och hans vänner önskar God Jul har visats i svensk tv på julafton sedan 1960?"
  },
  {
    id: "fil-simpsons", cat: "film", type: "slider",
    q: "Vilket år började Simpsons sändas som egen serie?",
    unit: "", min: 1970, max: 2015, step: 1, start: 2001, answer: 1989, perfect: 0, zero: 15,
    explain: "Visste du att Simpsons fick en egen serie i december 1989, efter kortfilmer i The Tracey Ullman Show?"
  },
  {
    id: "fil-svt", cat: "film", type: "slider",
    q: "Vilket år började den reguljära tv-verksamheten i Sverige?",
    unit: "", min: 1920, max: 2000, step: 1, start: 1970, answer: 1956, perfect: 0, zero: 25,
    explain: "Visste du att de reguljära tv-sändningarna i Sverige startade 1956, och att fotbolls-VM 1958 fick många att köpa apparat?"
  },
  {
    id: "fil-bond", cat: "film", type: "slider", group: "bond",
    q: "Vilket år kom den första James Bond-filmen på bio?",
    unit: "", min: 1940, max: 2010, step: 1, start: 1985, answer: 1962, perfect: 0, zero: 22,
    explain: "Visste du att Agent 007 med rätt att döda kom 1962 med Sean Connery i huvudrollen?"
  },
  {
    id: "fil-zoo", cat: "film", type: "slider",
    q: "Hur många sekunder långt är Youtubes första klipp, Me at the zoo?",
    unit: "sekunder", min: 5, max: 180, step: 1, start: 60, answer: 19, perfect: 0, zero: 50,
    explain: "Visste du att Me at the zoo bara är 19 sekunder långt och handlar om elefanternas långa snablar?"
  },
  {
    id: "fil-jurassic", cat: "film", type: "slider",
    q: "Vilket år hade den första Jurassic Park-filmen premiär?",
    unit: "", min: 1970, max: 2020, step: 1, start: 2004, answer: 1993, perfect: 0, zero: 15,
    explain: "Visste du att Jurassic Park kom 1993, och att de datoranimerade dinosaurierna bara syns i ungefär sex minuter?"
  },
  {
    id: "fil-pixar", cat: "film", type: "order", group: "pixar",
    q: "Lägg Pixarfilmerna i tidsordning, äldst först.",
    hint: "Äldst först",
    items: ["Toy Story", "Hitta Nemo", "Upp", "Insidan ut"],
    explain: "Visste du att Toy Story kom 1995, Hitta Nemo 2003, Upp 2009 och Insidan ut 2015?"
  },
  {
    id: "fil-disney", cat: "film", type: "order", group: "disney",
    q: "Lägg Disneyfilmerna i tidsordning, äldst först.",
    hint: "Äldst först",
    items: ["Bambi", "Djungelboken", "Lejonkungen", "Frost"],
    explain: "Visste du att den tecknade Bambi kom 1942, Djungelboken 1967, Lejonkungen 1994 och Frost 2013?"
  },
  {
    id: "fil-bondordn", cat: "film", type: "order", group: "bond",
    q: "Lägg skådespelarna efter när de först spelade James Bond på bio, äldst först.",
    hint: "Först som Bond först",
    items: ["Sean Connery", "Roger Moore", "Pierce Brosnan", "Daniel Craig"],
    explain: "Visste du att Connery debuterade som Bond 1962, Moore 1973, Brosnan 1995 och Craig 2006?"
  },
  {
    id: "fil-swordn", cat: "film", type: "order", group: "starwars",
    q: "Lägg Star Wars-filmerna efter premiärår, äldst först.",
    hint: "Äldst premiär först",
    items: ["Rymdimperiet slår tillbaka", "Jedins återkomst", "Det mörka hotet", "The Force Awakens"],
    explain: "Visste du att Rymdimperiet slår tillbaka kom 1980, Jedins återkomst 1983, Det mörka hotet 1999 och The Force Awakens 2015?"
  },
  {
    id: "fil-serier", cat: "film", type: "order",
    q: "Lägg tv-serierna efter när de började sändas, äldst först.",
    hint: "Äldst först",
    items: ["Vänner", "Lost", "Game of Thrones", "Stranger Things"],
    explain: "Visste du att Vänner började 1994, Lost 2004, Game of Thrones 2011 och Stranger Things 2016?"
  },
  {
    id: "fil-memes", cat: "film", type: "order", group: "rick",
    q: "Lägg internetfenomenen i tidsordning, äldst först.",
    hint: "Äldst först",
    items: ["Dancing Baby", "Rickrolling", "Gangnam Style", "Ice Bucket Challenge"],
    explain: "Visste du att den dansande bebisen spreds 1996, rickrolling 2007, Gangnam Style 2012 och Ice Bucket Challenge 2014?"
  },
  {
    id: "fil-hjaltar", cat: "film", type: "order",
    q: "Lägg superhjältefilmerna i tidsordning, äldst först.",
    hint: "Äldst först",
    items: ["Superman med Christopher Reeve", "Batman med Michael Keaton", "Spider-Man med Tobey Maguire", "Iron Man med Robert Downey Jr"],
    explain: "Visste du att Superman kom 1978, Batman 1989, Spider-Man 2002 och Iron Man 2008?"
  },
  {
    id: "fil-shrek", cat: "film", type: "odd", group: "pixar",
    q: "Vilken hör inte hit?",
    items: [
      { id: "toy-story", label: "Toy Story" },
      { id: "hitta-nemo", label: "Hitta Nemo" },
      { id: "bilar", label: "Bilar" },
      { id: "shrek", label: "Shrek" }
    ],
    odd: "shrek",
    explain: "Visste du att Toy Story, Hitta Nemo och Bilar är gjorda av Pixar, medan Shrek kommer från Dreamworks?"
  },
  {
    id: "fil-spock", cat: "film", type: "odd", group: "starwars",
    q: "Vilken hör inte hit?",
    items: [
      { id: "luke-skywalker", label: "Luke Skywalker" },
      { id: "yoda", label: "Yoda" },
      { id: "han-solo", label: "Han Solo" },
      { id: "spock", label: "Spock" }
    ],
    odd: "spock",
    explain: "Visste du att Luke, Yoda och Han Solo hör till Star Wars, medan Spock hör till Star Trek?"
  },
  {
    id: "fil-elevhem", cat: "film", type: "odd", group: "hp",
    q: "Vilket är inte ett elevhem på Hogwarts?",
    items: [
      { id: "gryffindor", label: "Gryffindor" },
      { id: "slytherin", label: "Slytherin" },
      { id: "hufflepuff", label: "Hufflepuff" },
      { id: "durmstrang", label: "Durmstrang" }
    ],
    odd: "durmstrang",
    explain: "Visste du att Hogwarts har elevhemmen Gryffindor, Slytherin, Hufflepuff och Ravenclaw, medan Durmstrang är en annan trollkarlsskola?"
  },
  {
    id: "fil-vanner", cat: "film", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "ross", label: "Ross" },
      { id: "rachel", label: "Rachel" },
      { id: "chandler", label: "Chandler" },
      { id: "sheldon", label: "Sheldon" }
    ],
    odd: "sheldon",
    explain: "Visste du att Ross, Rachel och Chandler är med i Vänner, medan Sheldon är med i The Big Bang Theory?"
  },
  {
    id: "fil-bondfilm", cat: "film", type: "odd", group: "bond",
    q: "Vilken hör inte hit?",
    items: [
      { id: "goldfinger", label: "Goldfinger" },
      { id: "skyfall", label: "Skyfall" },
      { id: "moonraker", label: "Moonraker" },
      { id: "mission-impossible", label: "Mission: Impossible" }
    ],
    odd: "mission-impossible",
    explain: "Visste du att Goldfinger, Skyfall och Moonraker är Bondfilmer, medan Mission: Impossible handlar om Ethan Hunt?"
  },
  {
    id: "fil-ghibli", cat: "film", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "min-granne-totoro", label: "Min granne Totoro" },
      { id: "spirited-away", label: "Spirited Away" },
      { id: "kikis-expressbud", label: "Kikis expressbud" },
      { id: "akira", label: "Akira" }
    ],
    odd: "akira",
    explain: "Visste du att Totoro, Spirited Away och Kikis expressbud är gjorda av Hayao Miyazaki, medan Akira är av Katsuhiro Otomo?"
  },
  {
    id: "fil-bergman", cat: "film", type: "odd",
    q: "Vilken hör inte hit?",
    items: [
      { id: "det-sjunde-inseglet", label: "Det sjunde inseglet" },
      { id: "smultronstallet", label: "Smultronstället" },
      { id: "persona", label: "Persona" },
      { id: "tillsammans", label: "Tillsammans" }
    ],
    odd: "tillsammans",
    explain: "Visste du att Det sjunde inseglet, Smultronstället och Persona är av Ingmar Bergman, medan Tillsammans är av Lukas Moodysson?"
  },
  {
    id: "fil-casablanca", cat: "film", type: "bluff",
    q: "Sant eller bluff?",
    claim: "I filmen Casablanca säger någon repliken Play it again, Sam.",
    answer: false,
    explain: "Visste du att ingen säger exakt så i Casablanca, men att Ilsa ber Sam att spela As Time Goes By?"
  },
  {
    id: "fil-vader", cat: "film", type: "bluff", group: "starwars",
    q: "Sant eller bluff?",
    claim: "Darth Vader säger ordagrant Luke, I am your father.",
    answer: false,
    explain: "Visste du att repliken egentligen lyder No, I am your father, och att nästan alla citerar den fel?"
  },
  {
    id: "fil-datoranim", cat: "film", type: "bluff", group: "pixar",
    q: "Sant eller bluff?",
    claim: "Toy Story var den första helt datoranimerade långfilmen på bio.",
    answer: true,
    explain: "Visste du att Toy Story 1995 var den första långfilmen som var helt gjord i dator?"
  },
  {
    id: "fil-meme", cat: "film", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Ordet meme myntades av en biolog på 1970-talet.",
    answer: true,
    explain: "Visste du att Richard Dawkins myntade ordet i boken Den själviska genen 1976, långt före internetskämten?"
  },
  {
    id: "fil-bruce", cat: "film", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Den mekaniska hajen i filmen Hajen kallades Bruce under inspelningen.",
    answer: true,
    explain: "Visste du att hajen döptes efter Steven Spielbergs advokat, och att den krånglade så ofta att den syns ganska lite i filmen?"
  },
  {
    id: "fil-garbo", cat: "film", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Filmstjärnan Greta Garbo föddes i USA.",
    answer: false,
    explain: "Visste du att Greta Garbo föddes på Södermalm i Stockholm 1905 och hette Greta Gustafsson?"
  },
  {
    id: "fil-rick", cat: "film", type: "bluff", group: "rick",
    q: "Sant eller bluff?",
    claim: "Rick Astleys Never Gonna Give You Up släpptes samma år som rickrolling blev ett skämt på nätet.",
    answer: false,
    explain: "Visste du att låten släpptes 1987, tjugo år innan den blev ett internetskämt?"
  },
  {
    id: "fil-ringen", cat: "film", type: "bluff",
    q: "Sant eller bluff?",
    claim: "Peter Jacksons filmer om Sagan om ringen spelades in i Skottland.",
    answer: false,
    explain: "Visste du att filmerna spelades in på Nya Zeeland, och att byn Hobbiton fortfarande går att besöka?"
  },
  {
    id: "fil-smaoscar", cat: "film", type: "bluff", group: "disney",
    q: "Sant eller bluff?",
    claim: "Walt Disney fick en stor Oscar och sju små för Snövit.",
    answer: true,
    explain: "Visste du att Disney fick en hedersstatyett med sju miniatyrer 1939, och att Shirley Temple delade ut dem?"
  },
  {
    id: "med-fl-is", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-01.svg", alt: "Flagga med blå botten och ett rött kors med vit kant.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "island", label: "Island" },
      { id: "norge", label: "Norge" },
      { id: "faroarna", label: "Färöarna" },
      { id: "storbritannien", label: "Storbritannien" }
    ],
    answer: "island",
    explain: "Visste du att Islands flagga har blå botten med rött kors, medan Norges har röd botten med blått kors?"
  },
  {
    id: "med-fl-fo", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-02.svg", alt: "Flagga med vit botten och ett rött kors med blå kant.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "faroarna", label: "Färöarna" },
      { id: "island", label: "Island" },
      { id: "norge", label: "Norge" },
      { id: "aland", label: "Åland" }
    ],
    answer: "faroarna",
    explain: "Visste du att Färöarnas flagga heter Merkið och har vit botten med ett rött kors kantat av blått?"
  },
  {
    id: "med-fl-ee", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-03.svg", alt: "Flagga med tre vågräta fält i blått, svart och vitt.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "estland", label: "Estland" },
      { id: "lettland", label: "Lettland" },
      { id: "litauen", label: "Litauen" },
      { id: "finland", label: "Finland" }
    ],
    answer: "estland",
    explain: "Visste du att Estlands flagga är blå, svart och vit, och att den var förbjuden under sovjettiden?"
  },
  {
    id: "med-fl-lv", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-04.svg", alt: "Flagga med mörkröda fält och en smal vit rand i mitten.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "lettland", label: "Lettland" },
      { id: "osterrike", label: "Österrike" },
      { id: "polen", label: "Polen" },
      { id: "danmark", label: "Danmark" }
    ],
    answer: "lettland",
    explain: "Visste du att Lettlands flagga är mörkare röd än Österrikes och har en smalare vit rand?"
  },
  {
    id: "med-fl-at", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-05.svg", alt: "Flagga med tre lika breda fält i rött, vitt och rött.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "osterrike", label: "Österrike" },
      { id: "lettland", label: "Lettland" },
      { id: "peru", label: "Peru" },
      { id: "polen", label: "Polen" }
    ],
    answer: "osterrike",
    explain: "Visste du att Österrikes flagga hör till världens äldsta och har tre lika breda fält, medan Lettlands vita rand är smalare?"
  },
  {
    id: "med-fl-ie", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-06.svg", alt: "Flagga med tre lodräta fält i grönt, vitt och orange.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "irland", label: "Irland" },
      { id: "elfenbenskusten", label: "Elfenbenskusten" },
      { id: "italien", label: "Italien" },
      { id: "indien", label: "Indien" }
    ],
    answer: "irland",
    explain: "Visste du att Irland har det gröna fältet närmast stången, medan Elfenbenskusten har samma färger i omvänd ordning?"
  },
  {
    id: "med-fl-jp", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-07.svg", alt: "Vit flagga med en röd cirkel i mitten.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "japan", label: "Japan" },
      { id: "kina", label: "Kina" },
      { id: "sydkorea", label: "Sydkorea" },
      { id: "bangladesh", label: "Bangladesh" }
    ],
    answer: "japan",
    explain: "Visste du att den röda cirkeln på Japans flagga föreställer solen?"
  },
  {
    id: "med-fl-ng", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-08.svg", alt: "Flagga med tre lodräta fält i grönt, vitt och grönt.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "nigeria", label: "Nigeria" },
      { id: "irland", label: "Irland" },
      { id: "pakistan", label: "Pakistan" },
      { id: "saudiarabien", label: "Saudiarabien" }
    ],
    answer: "nigeria",
    explain: "Visste du att Nigerias flagga ritades av studenten Taiwo Akinkunmi, och att det gröna står för landets natur?"
  },
  {
    id: "med-fl-th", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-09.svg", alt: "Flagga med vågräta ränder i rött, vitt, blått, vitt och rött, där den blå är bredast.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "thailand", label: "Thailand" },
      { id: "costa-rica", label: "Costa Rica" },
      { id: "kambodja", label: "Kambodja" },
      { id: "frankrike", label: "Frankrike" }
    ],
    answer: "thailand",
    explain: "Visste du att Thailand har den blå randen i mitten, medan Costa Rica har samma färger med den röda randen i mitten?"
  },
  {
    id: "med-fl-cz", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-10.svg", alt: "Flagga med vitt fält över rött och en blå triangel från vänster.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "tjeckien", label: "Tjeckien" },
      { id: "slovakien", label: "Slovakien" },
      { id: "polen", label: "Polen" },
      { id: "slovenien", label: "Slovenien" }
    ],
    answer: "tjeckien",
    explain: "Visste du att Tjeckien behöll Tjeckoslovakiens flagga när landet delades 1993?"
  },
  {
    id: "med-fl-gr", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-11.svg", alt: "Flagga med nio blå och vita ränder och ett vitt kors i hörnet.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "grekland", label: "Grekland" },
      { id: "finland", label: "Finland" },
      { id: "uruguay", label: "Uruguay" },
      { id: "israel", label: "Israel" }
    ],
    answer: "grekland",
    explain: "Visste du att Greklands flagga har nio ränder, som enligt traditionen står för stavelserna i mottot frihet eller död?"
  },
  {
    id: "med-fl-jm", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-12.svg", alt: "Flagga med ett gult diagonalt kors och gröna och svarta fält.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "jamaica", label: "Jamaica" },
      { id: "sydafrika", label: "Sydafrika" },
      { id: "tanzania", label: "Tanzania" },
      { id: "brasilien", label: "Brasilien" }
    ],
    answer: "jamaica",
    explain: "Visste du att Jamaicas flagga är en av få nationsflaggor som varken har rött, vitt eller blått?"
  },
  {
    id: "med-fl-co", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-13.svg", alt: "Flagga med ett brett gult fält över ett blått och ett rött.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "colombia", label: "Colombia" },
      { id: "rumanien", label: "Rumänien" },
      { id: "bolivia", label: "Bolivia" },
      { id: "spanien", label: "Spanien" }
    ],
    answer: "colombia",
    explain: "Visste du att Colombias gula fält tar upp halva flaggan, och att Ecuador har nästan samma flagga fast med ett vapen?"
  },
  {
    id: "med-fl-ua", cat: "geografi", type: "media", group: "flagga",
    q: "Vilket lands flagga är det här?",
    media: { kind: "image", src: "media/flagga-14.svg", alt: "Flagga med ett blått fält över ett gult.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "ukraina", label: "Ukraina" },
      { id: "sverige", label: "Sverige" },
      { id: "kazakstan", label: "Kazakstan" },
      { id: "bosnien-och-hercegovina", label: "Bosnien och Hercegovina" }
    ],
    answer: "ukraina",
    explain: "Visste du att Ukrainas flagga brukar förklaras som blå himmel över gula vetefält?"
  },
  {
    id: "med-karla", cat: "vetenskap", type: "media", group: "stjarnor",
    q: "Vilken stjärnbild är det här?",
    media: { kind: "image", src: "media/stjarnor-01.svg", alt: "Sju stjärnor sammanbundna till en form med skaft och skål.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "karlavagnen", label: "Karlavagnen" },
      { id: "orion", label: "Orion" },
      { id: "cassiopeja", label: "Cassiopeja" },
      { id: "svanen", label: "Svanen" }
    ],
    answer: "karlavagnen",
    explain: "Visste du att Karlavagnen är en del av stjärnbilden Stora björnen, och att två av stjärnorna pekar mot Polstjärnan?"
  },
  {
    id: "med-orion", cat: "vetenskap", type: "media", group: "stjarnor",
    q: "Vilken stjärnbild är det här?",
    media: { kind: "image", src: "media/stjarnor-02.svg", alt: "Fyra hörnstjärnor med tre stjärnor på rad i mitten.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "orion", label: "Orion" },
      { id: "karlavagnen", label: "Karlavagnen" },
      { id: "lejonet", label: "Lejonet" },
      { id: "cassiopeja", label: "Cassiopeja" }
    ],
    answer: "orion",
    explain: "Visste du att de tre stjärnorna på rad kallas Orions bälte, och att stjärnbilden syns bäst på vintern i Sverige?"
  },
  {
    id: "med-cassi", cat: "vetenskap", type: "media", group: "stjarnor",
    q: "Vilken stjärnbild är det här?",
    media: { kind: "image", src: "media/stjarnor-03.svg", alt: "Fem stjärnor som bildar ett W.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "cassiopeja", label: "Cassiopeja" },
      { id: "karlavagnen", label: "Karlavagnen" },
      { id: "orion", label: "Orion" },
      { id: "lyran", label: "Lyran" }
    ],
    answer: "cassiopeja",
    explain: "Visste du att Cassiopeja ser ut som ett W eller ett M beroende på årstid, och att den aldrig går ned i Sverige?"
  },
  {
    id: "med-stral", cat: "vetenskap", type: "media",
    q: "Vad varnar den här symbolen för?",
    media: { kind: "image", src: "media/symbol-01.svg", alt: "Gul triangel med en svart prick och tre svarta blad.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "radioaktiv-stralning", label: "Radioaktiv strålning" },
      { id: "giftig-gas", label: "Giftig gas" },
      { id: "laserstralar", label: "Laserstrålar" },
      { id: "hog-spanning", label: "Hög spänning" }
    ],
    answer: "radioaktiv-stralning",
    explain: "Visste du att symbolen med tre blad ritades 1946 vid universitetet i Berkeley i Kalifornien?"
  },
  {
    id: "med-morse", cat: "vardag", type: "media",
    q: "Vad betyder den här morsesignalen?",
    media: { kind: "image", src: "media/symbol-02.svg", alt: "Tre prickar, tre streck och tre prickar.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "sos", label: "SOS" },
      { id: "ok", label: "OK" },
      { id: "hej", label: "Hej" },
      { id: "stopp", label: "Stopp" }
    ],
    answer: "sos",
    explain: "Visste du att SOS valdes för att signalen är lätt att känna igen, inte för att bokstäverna är en förkortning?"
  },
  {
    id: "med-linjer", cat: "vardag", type: "media", group: "synvilla",
    q: "Vilket av de två vågräta strecken är längst?",
    media: { kind: "image", src: "media/synvilla-01.svg", alt: "Två vågräta streck med pilspetsar som pekar utåt på det ena och inåt på det andra.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "de-ar-lika-langa", label: "De är lika långa" },
      { id: "det-ovre", label: "Det övre" },
      { id: "det-undre", label: "Det undre" },
      { id: "det-beror-pa-skarmen", label: "Det beror på skärmen" }
    ],
    answer: "de-ar-lika-langa",
    explain: "Visste du att synvillan heter Müller-Lyer och fungerar trots att man vet att strecken är lika långa?"
  },
  {
    id: "med-cirklar", cat: "vardag", type: "media", group: "synvilla",
    q: "Vilken av de två röda cirklarna är störst?",
    media: { kind: "image", src: "media/synvilla-02.svg", alt: "Två röda cirklar, den ena omgiven av stora grå cirklar och den andra av små.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "de-ar-lika-stora", label: "De är lika stora" },
      { id: "den-vanstra", label: "Den vänstra" },
      { id: "den-hogra", label: "Den högra" },
      { id: "det-beror-pa-skarmen", label: "Det beror på skärmen" }
    ],
    answer: "de-ar-lika-stora",
    explain: "Visste du att hjärnan jämför med omgivningen, så att en cirkel mellan små grannar ser större ut än den är?"
  },
  {
    id: "med-rutor", cat: "vardag", type: "media",
    q: "Hur många kvadrater finns det i figuren, i alla storlekar?",
    media: { kind: "image", src: "media/kluring-01.svg", alt: "Ett rutnät med tre gånger tre rutor.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "14", label: "14" },
      { id: "9", label: "9" },
      { id: "10", label: "10" },
      { id: "13", label: "13" }
    ],
    answer: "14",
    explain: "Visste du att rutnätet har nio små kvadrater, fyra mellanstora och en stor, alltså 14?"
  },
  {
    id: "med-huvudled", cat: "vardag", type: "media", group: "skylt",
    q: "Vad betyder det här vägmärket?",
    media: { kind: "image", src: "media/skylt-01.svg", alt: "En gul fyrkant med vit kant som står på sitt hörn.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "huvudled", label: "Huvudled" },
      { id: "stopplikt", label: "Stopplikt" },
      { id: "parkering-forbjuden", label: "Parkering förbjuden" },
      { id: "vagarbete", label: "Vägarbete" }
    ],
    answer: "huvudled",
    explain: "Visste du att märket för huvudled betyder att trafiken från korsande vägar har väjningsplikt?"
  },
  {
    id: "med-vajning", cat: "vardag", type: "media", group: "skylt",
    q: "Vad betyder det här vägmärket?",
    media: { kind: "image", src: "media/skylt-02.svg", alt: "En gul triangel med röd kant och spetsen nedåt.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "vajningsplikt", label: "Väjningsplikt" },
      { id: "huvudled", label: "Huvudled" },
      { id: "motortrafikled", label: "Motortrafikled" },
      { id: "atervandsvag", label: "Återvändsväg" }
    ],
    answer: "vajningsplikt",
    explain: "Visste du att märket för väjningsplikt är ensamt om att vara en triangel med spetsen nedåt, så att det känns igen även under snö?"
  },
  {
    id: "med-springare", cat: "vardag", type: "media",
    q: "Vilken schackpjäs kan gå till de markerade rutorna?",
    media: { kind: "image", src: "media/kluring-02.svg", alt: "Ett schackbräde där åtta rutor är markerade runt en stjärna.", credit: "Egen teckning för KnowItAlls." },
    choices: [
      { id: "springaren", label: "Springaren" },
      { id: "loparen", label: "Löparen" },
      { id: "tornet", label: "Tornet" },
      { id: "damen", label: "Damen" }
    ],
    answer: "springaren",
    explain: "Visste du att springaren går i en L-form och är den enda pjäsen som får hoppa över andra pjäser?"
  }
];
