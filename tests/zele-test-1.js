registerTest({
  "id": "zele-test-1",
  "title": "Zápočtový test ZELE",
  "perAttempt": 30,
  "points": 2,
  "timeLimit": 0,
  "questions": [
    {
      "id": "001",
      "category": "Polovodičové součástky",
      "question": "Co znázorňuje tato schématická značka?",
      "answers": {
        "A": "Bipolární tranzistor NPN.",
        "B": "Unipolární tranzistor JFET s kanálem N.",
        "C": "Bipolární tranzistor PNP.",
        "D": "Unipolární tranzistor MOSFET s kanálem N."
      },
      "correctAnswer": "C",
      "explanation": "Bipolární tranzistor PNP. Šipka emitoru směřuje k bázi. Snímek 16 tuto značku označuje jako PNP.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": true,
      "unresolvedReason": null,
      "auditNote": null,
      "variant": true,
      "q": "Co znázorňuje tato schématická značka?",
      "o": [
        "Bipolární tranzistor NPN.",
        "Unipolární tranzistor JFET s kanálem N.",
        "Bipolární tranzistor PNP.",
        "Unipolární tranzistor MOSFET s kanálem N."
      ],
      "c": 2,
      "img": "img/zele/001.png",
      "answerImages": null
    },
    {
      "id": "002",
      "category": "Střídavé a trojfázové obvody",
      "question": "Induktivní jalový výkon můžeme kompenzovat výkonem:",
      "answers": {
        "A": "Zvýšením zdánlivého výkonu bez změny jalového výkonu.",
        "B": "Kapacitním jalovým výkonem.",
        "C": "Činným výkonem odporového charakteru.",
        "D": "Induktivním jalovým výkonem."
      },
      "correctAnswer": "B",
      "explanation": "Kapacitní jalový výkon má opačný charakter než induktivní a vhodnou velikostí jej kompenzuje.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 31
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Induktivní jalový výkon můžeme kompenzovat výkonem:",
      "o": [
        "Zvýšením zdánlivého výkonu bez změny jalového výkonu.",
        "Kapacitním jalovým výkonem.",
        "Činným výkonem odporového charakteru.",
        "Induktivním jalovým výkonem."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "003",
      "category": "Polovodičové součástky",
      "question": "Který z materiálu nevede elektrický proud?",
      "answers": {
        "A": "Oxid křemičitý (SiO₂), používaný jako izolační vrstva.",
        "B": "Křemík s donorovou příměsí.",
        "C": "Germanium s akceptorovou příměsí.",
        "D": "Kovový vodič z mědi."
      },
      "correctAnswer": "A",
      "explanation": "Snímek 13 označuje SiO₂ jako izolační vrstvu. Snímek 3 odlišuje vodiče, polovodiče a izolanty podle rezistivity. V testovém zjednodušení je izolant nevodivý; reálný izolant má velmi vysokou, nikoli nekonečnou rezistivitu.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 3
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 5
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 13
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 4
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj běžné podmínky a školní model izolantu.",
      "q": "Který z materiálu nevede elektrický proud?",
      "o": [
        "Oxid křemičitý (SiO₂), používaný jako izolační vrstva.",
        "Křemík s donorovou příměsí.",
        "Germanium s akceptorovou příměsí.",
        "Kovový vodič z mědi."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "004",
      "category": "Rozvod elektrické energie",
      "question": "V třífázové soustavě nn se nulový vodič \"N\" nejčastěji značí barvou?",
      "answers": {
        "A": "Zeleno-žlutou.",
        "B": "Modrou.",
        "C": "Hnědou.",
        "D": "Šedou."
      },
      "correctAnswer": "B",
      "explanation": "Snímek 36 uvádí pro nulový vodič N obvyklou modrou barvu izolace. Zeleno-žlutá je určena pro PE, hnědá a šedá pro fázové vodiče.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 36
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V třífázové soustavě nn se nulový vodič \"N\" nejčastěji značí barvou?",
      "o": [
        "Zeleno-žlutou.",
        "Modrou.",
        "Hnědou.",
        "Šedou."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "005",
      "category": "Transformátory a magnetismus",
      "question": "Při chodu transformátoru naprázdno jsou jeho výkonové ztráty tvořeny především:",
      "answers": {
        "A": "Joulovými ztrátami v primárním vinutí.",
        "B": "Joulovými ztrátami v sekundárním vinutí.",
        "C": "Ztrátami v připojené zátěži.",
        "D": "Ztrátami v železe (hysterezními ztrátami a vířivými proudy)."
      },
      "correctAnswer": "D",
      "explanation": "Při chodu naprázdno je I₂ = 0 a I₁₀ je malý. P₁₀ = ΔP_Fe + R₁·I₁₀² ≈ ΔP_Fe; ztráty v jádře vznikají hysterezí a vířivými proudy.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 18
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 24
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Při chodu transformátoru naprázdno jsou jeho výkonové ztráty tvořeny především:",
      "o": [
        "Joulovými ztrátami v primárním vinutí.",
        "Joulovými ztrátami v sekundárním vinutí.",
        "Ztrátami v připojené zátěži.",
        "Ztrátami v železe (hysterezními ztrátami a vířivými proudy)."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "006",
      "category": "Stejnosměrné obvody",
      "question": "Ohmův zákon platí (vybrat odpověď z uvedených typů elektrických obvodů)",
      "answers": {
        "A": "Pouze v obvodech obsahujících ideální zdroj proudu.",
        "B": "V lineárních obvodech s konstantním odporem (lineární voltampérovou charakteristikou).",
        "C": "Pouze v obvodech s nelineární voltampérovou charakteristikou.",
        "D": "Ve všech obvodech s nelineárními prvky, i když se jejich odpor mění s proudem."
      },
      "correctAnswer": "B",
      "explanation": "Na snímku 7 je Ohmův zákon znázorněn přímkou U = R · I; u nelineárních prvků není R konstantní. Snímek 15 uvádí Ohmův zákon pro rezistor.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 7
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 15
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj Ohmův zákon s konstantním odporem R.",
      "q": "Ohmův zákon platí (vybrat odpověď z uvedených typů elektrických obvodů)",
      "o": [
        "Pouze v obvodech obsahujících ideální zdroj proudu.",
        "V lineárních obvodech s konstantním odporem (lineární voltampérovou charakteristikou).",
        "Pouze v obvodech s nelineární voltampérovou charakteristikou.",
        "Ve všech obvodech s nelineárními prvky, i když se jejich odpor mění s proudem."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "007",
      "category": "Usměrňovače a měniče",
      "question": "Pulzní měnič napětí se používá zpravidla k (ke)?",
      "answers": {
        "A": "Přeměně střídavého napětí na stejnosměrné.",
        "B": "Přeměně stejnosměrného napětí na střídavé.",
        "C": "Změně efektivní hodnoty střídavého napětí při zachování frekvence.",
        "D": "Změně velikosti stejnosměrného napětí (změně jeho střední hodnoty)."
      },
      "correctAnswer": "D",
      "explanation": "Pulzní měnič mění stejnosměrné napětí na stejnosměrné napětí s jinou střední hodnotou. Existují snižovací i zvyšovací měniče.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 31
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 55
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 56
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 57
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Pulzní měnič napětí se používá zpravidla k (ke)?",
      "o": [
        "Přeměně střídavého napětí na stejnosměrné.",
        "Přeměně stejnosměrného napětí na střídavé.",
        "Změně efektivní hodnoty střídavého napětí při zachování frekvence.",
        "Změně velikosti stejnosměrného napětí (změně jeho střední hodnoty)."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "008",
      "category": "Střídavé a trojfázové obvody",
      "question": "Označte správně uvedenou kombinaci vztahů pro výpočet trojfázového činného výkonu souměrného spotřebiče v obvodu harmonického proudu! (vybrat z odpovědí správný vztah)",
      "answers": {
        "A": "P = 3 · U_f · I_f · cos φ = 3 · U · I · cos φ",
        "B": "P = U_f · I_f · cos φ = √3 · U · I · cos φ",
        "C": "P = 3 · U_f · I_f · sin φ = √3 · U · I · sin φ",
        "D": "P = 3 · U_f · I_f · cos φ = √3 · U · I · cos φ"
      },
      "correctAnswer": "D",
      "explanation": "Součet činných výkonů tří stejných fází je trojnásobek výkonu jedné fáze. U_f a I_f jsou napětí a proud ve fázi spotřebiče; U je sdružené napětí a I proud v přívodním vodiči.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 38
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "U_f, I_f jsou veličiny jedné fáze spotřebiče; U je sdružené napětí, I proud přívodním vodičem.",
      "q": "Označte správně uvedenou kombinaci vztahů pro výpočet trojfázového činného výkonu souměrného spotřebiče v obvodu harmonického proudu! (vybrat z odpovědí správný vztah)",
      "o": [
        "P = 3 · U_f · I_f · cos φ = 3 · U · I · cos φ",
        "P = U_f · I_f · cos φ = √3 · U · I · cos φ",
        "P = 3 · U_f · I_f · sin φ = √3 · U · I · sin φ",
        "P = 3 · U_f · I_f · cos φ = √3 · U · I · cos φ"
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "009",
      "category": "Stejnosměrné obvody",
      "question": "V jakých jednotkách se udává elektrický náboj?",
      "answers": {
        "A": "Ve faradech (F).",
        "B": "V joulech (J).",
        "C": "V ampérech (A).",
        "D": "V coulombech (C)."
      },
      "correctAnswer": "D",
      "explanation": "Snímek 3 udává elementární náboj v C; na snímku 25 je jednotka C uvedena u náboje Q.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 3
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 25
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V jakých jednotkách se udává elektrický náboj?",
      "o": [
        "Ve faradech (F).",
        "V joulech (J).",
        "V ampérech (A).",
        "V coulombech (C)."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "010",
      "category": "Usměrňovače a měniče",
      "question": "Které z níže uvedených zapojení polovodičových usměrňovačů s odporovou zátěží má největší zvlnění výstupního napětí?",
      "answers": {
        "A": "Trojfázový můstkový (6-pulzní).",
        "B": "Jednofázový uzlový (1-pulzní).",
        "C": "Trojfázový uzlový (3-pulzní).",
        "D": "Jednofázový můstkový (2-pulzní)."
      },
      "correctAnswer": "B",
      "explanation": "Při srovnání čtyř základních neřízených zapojení s odporovou zátěží bez filtrace má jednopulzní usměrňovač největší relativní zvlnění: během celé jedné půlperiody je výstupní napětí nulové. Ostatní uvedená zapojení mají více pulzů za periodu a menší relativní zvlnění.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 33
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 35
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 37
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 38
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Porovnej relativní zvlnění základních neřízených zapojení bez filtrace.",
      "q": "Které z níže uvedených zapojení polovodičových usměrňovačů s odporovou zátěží má největší zvlnění výstupního napětí?",
      "o": [
        "Trojfázový můstkový (6-pulzní).",
        "Jednofázový uzlový (1-pulzní).",
        "Trojfázový uzlový (3-pulzní).",
        "Jednofázový můstkový (2-pulzní)."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "011",
      "category": "Polovodičové součástky",
      "question": "Co znázorňuje tato schématická značka?",
      "answers": {
        "A": "Bipolární tranzistor PNP.",
        "B": "Unipolární tranzistor JFET s kanálem N.",
        "C": "Unipolární tranzistor MOSFET s kanálem N.",
        "D": "Bipolární tranzistor NPN."
      },
      "correctAnswer": "D",
      "explanation": "Bipolární tranzistor NPN. Šipka emitoru směřuje od báze. Snímek 16 tuto značku označuje jako NPN.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": true,
      "unresolvedReason": null,
      "auditNote": null,
      "variant": true,
      "q": "Co znázorňuje tato schématická značka?",
      "o": [
        "Bipolární tranzistor PNP.",
        "Unipolární tranzistor JFET s kanálem N.",
        "Unipolární tranzistor MOSFET s kanálem N.",
        "Bipolární tranzistor NPN."
      ],
      "c": 3,
      "img": "img/zele/011.png",
      "answerImages": null
    },
    {
      "id": "012",
      "category": "Stejnosměrné obvody",
      "question": "Čemu je roven součet úbytků napětí na spotřebičích v uzavřeně smyčce?",
      "answers": {
        "A": "Algebraickému součtu napětí zdrojů v dané smyčce.",
        "B": "Rozdílu mezi největším a nejmenším úbytkem napětí ve smyčce.",
        "C": "Nule bez ohledu na napětí zdrojů ve smyčce.",
        "D": "Algebraickému součtu proudů procházejících spotřebiči."
      },
      "correctAnswer": "A",
      "explanation": "Podle 2. Kirchhoffova zákona je algebraický součet všech napětí ve smyčce nulový (ΣU = 0). Po převedení napětí zdrojů na druhou stranu rovnice získáme součet úbytků napětí se zohledněním orientace.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 9
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 31
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Čemu je roven součet úbytků napětí na spotřebičích v uzavřeně smyčce?",
      "o": [
        "Algebraickému součtu napětí zdrojů v dané smyčce.",
        "Rozdílu mezi největším a nejmenším úbytkem napětí ve smyčce.",
        "Nule bez ohledu na napětí zdrojů ve smyčce.",
        "Algebraickému součtu proudů procházejících spotřebiči."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "013",
      "category": "Polovodičové součástky",
      "question": "Co znázorňuje tato schématická značka?",
      "answers": {
        "A": "Unipolární tranzistor MOSFET s kanálem N.",
        "B": "Bipolární tranzistor PNP.",
        "C": "Bipolární tranzistor NPN.",
        "D": "Unipolární tranzistor JFET s kanálem N."
      },
      "correctAnswer": "A",
      "explanation": "Unipolární tranzistor MOSFET s kanálem N. Snímek 22 označuje tuto značku jako MOS-FET s kanálem N; hradlo je izolované.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 22
        }
      ],
      "status": "resolved",
      "requiresImage": true,
      "unresolvedReason": null,
      "auditNote": null,
      "variant": true,
      "q": "Co znázorňuje tato schématická značka?",
      "o": [
        "Unipolární tranzistor MOSFET s kanálem N.",
        "Bipolární tranzistor PNP.",
        "Bipolární tranzistor NPN.",
        "Unipolární tranzistor JFET s kanálem N."
      ],
      "c": 0,
      "img": "img/zele/013.png",
      "answerImages": null
    },
    {
      "id": "014",
      "category": "Stejnosměrné obvody",
      "question": "Má při výpočtu odporu vodiče z rozměrů a rezistivity vliv na výsledek tvar průřezu (kruhový, čtvercový, plochý...)?",
      "answers": {
        "A": "Ano, kruhový průřez má vždy menší odpor než čtvercový o stejné ploše.",
        "B": "Ano, plochý průřez má vždy menší odpor než kruhový o stejné ploše.",
        "C": "Ne, při stejné ploše průřezu S, délce l a rezistivitě ρ je odpor stejný.",
        "D": "Ano, odpor je přímo úměrný obvodu průřezu."
      },
      "correctAnswer": "C",
      "explanation": "Ze vztahu R = ρ · l/S vyplývá, že rozhoduje plocha průřezu, nikoliv jeho tvar (pro uvažovaný stejnosměrný obvod).",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj homogenní vodič ve stejnosměrném obvodu.",
      "q": "Má při výpočtu odporu vodiče z rozměrů a rezistivity vliv na výsledek tvar průřezu (kruhový, čtvercový, plochý...)?",
      "o": [
        "Ano, kruhový průřez má vždy menší odpor než čtvercový o stejné ploše.",
        "Ano, plochý průřez má vždy menší odpor než kruhový o stejné ploše.",
        "Ne, při stejné ploše průřezu S, délce l a rezistivitě ρ je odpor stejný.",
        "Ano, odpor je přímo úměrný obvodu průřezu."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "015",
      "category": "Transformátory a magnetismus",
      "question": "Procentní napětí nakrátko uk (%) transformátoru je parametr, který má přímou souvislost s jeho:",
      "answers": {
        "A": "S frekvencí výstupního napětí vůči vstupní frekvenci.",
        "B": "Se zkratovým proudem při jmenovitém napětí.",
        "C": "S velikostí remanentní magnetické indukce jako takovou.",
        "D": "S počtem sekundárních vinutí."
      },
      "correctAnswer": "B",
      "explanation": "Na snímku 25 je u_k = (U₁k/U₁n)·100 % a I₁KS = (I₁n/u_k)·100, je-li u_k dosazeno v procentech. Menší u_k tedy při stejném jmenovitém proudu znamená větší zkratový proud.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 25
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Procentní napětí nakrátko uk (%) transformátoru je parametr, který má přímou souvislost s jeho:",
      "o": [
        "S frekvencí výstupního napětí vůči vstupní frekvenci.",
        "Se zkratovým proudem při jmenovitém napětí.",
        "S velikostí remanentní magnetické indukce jako takovou.",
        "S počtem sekundárních vinutí."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "016",
      "category": "Usměrňovače a měniče",
      "question": "Který ze vztahů mezi střední hodnotou stejnosměrného a efektivní hodnotou střídavého harmonického napětí je správný pro případ dvoupulzního neřízeného usměrňovače?",
      "answers": {
        "A": "Udc = 0,9 · U",
        "B": "Udc = 0,45 · U",
        "C": "Udc = 1,17 · U",
        "D": "Udc = √2 · U"
      },
      "correctAnswer": "A",
      "explanation": "Snímek 35 uvádí pro neřízený jednofázový dvoupulzní můstkový usměrňovač s odporovou zátěží bez filtrace vztah Udc = 0,9 · U, kde U je efektivní hodnota vstupního harmonického napětí. Udc je střední hodnota výstupního napětí. S filtračním kondenzátorem je vztah jiný.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 33
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 35
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 36
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 37
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj jednofázový můstkový usměrňovač s odporovou zátěží bez filtračního kondenzátoru. U je efektivní vstupní napětí.",
      "q": "Který ze vztahů mezi střední hodnotou stejnosměrného a efektivní hodnotou střídavého harmonického napětí je správný pro případ dvoupulzního neřízeného usměrňovače?",
      "o": [
        "Udc = 0,9 · U",
        "Udc = 0,45 · U",
        "Udc = 1,17 · U",
        "Udc = √2 · U"
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "018",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jaký je vztah mezi vodivostí G a odporem R?",
      "answers": {
        "A": "G = R²",
        "B": "G = 1/R²",
        "C": "G = R",
        "D": "G = 1/R"
      },
      "correctAnswer": "D",
      "explanation": "Vodivost (konduktance) je převrácenou hodnotou odporu. Jednotkou je siemens (S).",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 21
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jaký je vztah mezi vodivostí G a odporem R?",
      "o": [
        "G = R²",
        "G = 1/R²",
        "G = R",
        "G = 1/R"
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "019",
      "category": "Rozvod elektrické energie",
      "question": "V třífázové soustavě nn se fázový vodič nejčastěji značí barvou?",
      "answers": {
        "A": "Modrou.",
        "B": "Zeleno-žlutou.",
        "C": "Výhradně červenou.",
        "D": "Hnědou, černou nebo šedou."
      },
      "correctAnswer": "D",
      "explanation": "Snímek 36 uvádí jako obvyklé barvy izolace fázových vodičů L1, L2, L3 hnědou, černou a šedou. Všechny tři jsou proto uvedeny společně v jediné správné možnosti.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 36
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V třífázové soustavě nn se fázový vodič nejčastěji značí barvou?",
      "o": [
        "Modrou.",
        "Zeleno-žlutou.",
        "Výhradně červenou.",
        "Hnědou, černou nebo šedou."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "020",
      "category": "Usměrňovače a měniče",
      "question": "Střídavý měnič napětí se používá zpravidla k (ke)?",
      "answers": {
        "A": "Změně frekvence střídavého napětí.",
        "B": "Usměrnění střídavého napětí.",
        "C": "Změně efektivní hodnoty střídavého napětí při zachování frekvence.",
        "D": "Změně střední hodnoty stejnosměrného napětí."
      },
      "correctAnswer": "C",
      "explanation": "Fázově řízený střídavý měnič napětí mění efektivní hodnotu střídavého napětí při zachování jeho frekvence.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 31
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 44
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Střídavý měnič napětí se používá zpravidla k (ke)?",
      "o": [
        "Změně frekvence střídavého napětí.",
        "Usměrnění střídavého napětí.",
        "Změně efektivní hodnoty střídavého napětí při zachování frekvence.",
        "Změně střední hodnoty stejnosměrného napětí."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "021",
      "category": "Střídavé a trojfázové obvody",
      "question": "V jakém poměru jsou velikost činného a jalového výkonu na rezistoru ve střídavém obvodě?",
      "answers": {
        "A": "P = Q = U · I/2",
        "B": "P = U · I, Q = 0",
        "C": "P = 0, Q = −U · I",
        "D": "P = 0, Q = U · I"
      },
      "correctAnswer": "B",
      "explanation": "U rezistoru je φ = 0°, takže cos φ = 1 a sin φ = 0. Při nenulovém proudu se uplatňuje pouze činný výkon.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 17
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V jakém poměru jsou velikost činného a jalového výkonu na rezistoru ve střídavém obvodě?",
      "o": [
        "P = Q = U · I/2",
        "P = U · I, Q = 0",
        "P = 0, Q = −U · I",
        "P = 0, Q = U · I"
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "022",
      "category": "Stejnosměrné obvody",
      "question": "Která částice nese záporný náboj?",
      "answers": {
        "A": "Proton.",
        "B": "Neutron.",
        "C": "Kladný iont.",
        "D": "Elektron."
      },
      "correctAnswer": "D",
      "explanation": "Snímek 4 uvádí, že elektrony se pohybují opačně než dohodnutý směr elektrického proudu od + k −. Z toho vyplývá záporné znaménko jejich náboje. Snímek 3 znázorňuje částice atomu.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 3
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 4
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Která částice nese záporný náboj?",
      "o": [
        "Proton.",
        "Neutron.",
        "Kladný iont.",
        "Elektron."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "023",
      "category": "Polovodičové součástky",
      "question": "Jaké je obvyklé proudové zesílení bipolárních tranzistorů v zapojení se společným emitorem?",
      "answers": {
        "A": "0,01–0,1.",
        "B": "10–500.",
        "C": "0,95–0,998.",
        "D": "1 000–10 000."
      },
      "correctAnswer": "B",
      "explanation": "Tabulka na snímku 21 uvádí proudové zesílení v zapojení se společným emitorem v rozsahu 10–500. Hodnota β = IC/IB.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 19
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 21
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jaké je obvyklé proudové zesílení bipolárních tranzistorů v zapojení se společným emitorem?",
      "o": [
        "0,01–0,1.",
        "10–500.",
        "0,95–0,998.",
        "1 000–10 000."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "024",
      "category": "Polovodičové součástky",
      "question": "V jakých aplikacích se používají tyristory?",
      "answers": {
        "A": "Výhradně v obvodech pro zesilování malých analogových signálů.",
        "B": "Především jako optické snímače intenzity světla.",
        "C": "Jako napěťově závislé kondenzátory v ladicích obvodech.",
        "D": "Jako řízené polovodičové spínače, například ve fázově řízených usměrňovačích a střídavých měničích napětí."
      },
      "correctAnswer": "D",
      "explanation": "Tyristor je čtyřvrstvá součástka používaná jako polovodičový spínač. Snímek 31 uvádí jeho použití ve fázově řízených usměrňovačích a střídavých měničích napětí.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 24
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 25
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 31
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V jakých aplikacích se používají tyristory?",
      "o": [
        "Výhradně v obvodech pro zesilování malých analogových signálů.",
        "Především jako optické snímače intenzity světla.",
        "Jako napěťově závislé kondenzátory v ladicích obvodech.",
        "Jako řízené polovodičové spínače, například ve fázově řízených usměrňovačích a střídavých měničích napětí."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "025",
      "category": "Výroba elektrické energie",
      "question": "Jaká je obvyklá účinnost moderní uhelné elektrárny?",
      "answers": {
        "A": "Přibližně 20 %.",
        "B": "Přibližně 40 %.",
        "C": "Přibližně 60 %.",
        "D": "Přibližně 90 %."
      },
      "correctAnswer": "B",
      "explanation": "Přednáška uvádí účinnost moderní tepelné uhelné elektrárny přibližně 40 %; u starších elektráren je nižší. Účinnost je fyzikálně omezena tepelným oběhem.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 6
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jaká je obvyklá účinnost moderní uhelné elektrárny?",
      "o": [
        "Přibližně 20 %.",
        "Přibližně 40 %.",
        "Přibližně 60 %.",
        "Přibližně 90 %."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "026",
      "category": "Výroba elektrické energie",
      "question": "Co je palivem v jaderném reaktoru VVER?",
      "answers": {
        "A": "Oxid thoričitý bez příměsi uranu.",
        "B": "Přírodní uran ve formě kovových tyčí bez obohacení.",
        "C": "Oxid plutoničitý jako jediné palivo.",
        "D": "Oxid uraničitý UO₂ s uranem obohaceným o izotop ²³⁵U."
      },
      "correctAnswer": "D",
      "explanation": "Podle snímku 9 se v reaktoru VVER štěpí uran ²³⁵U. Palivo je ve formě tyčí z oxidu uraničitého UO₂; prezentace uvádí obohacení přibližně na 2–4 %.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 9
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Co je palivem v jaderném reaktoru VVER?",
      "o": [
        "Oxid thoričitý bez příměsi uranu.",
        "Přírodní uran ve formě kovových tyčí bez obohacení.",
        "Oxid plutoničitý jako jediné palivo.",
        "Oxid uraničitý UO₂ s uranem obohaceným o izotop ²³⁵U."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "027",
      "category": "Usměrňovače a měniče",
      "question": "Kterému typu a zapojení neřízeného usměrňovače s odporovou zátěží odpovídají zobrazené časové průběhy?",
      "answers": {
        "A": "Neřízený jednofázový můstkový (dvoupulzní) usměrňovač.",
        "B": "Neřízený jednofázový uzlový (jednopulzní) usměrňovač.",
        "C": "Neřízený trojfázový uzlový (třípulzní) usměrňovač.",
        "D": "Neřízený trojfázový můstkový (šestipulzní) usměrňovač."
      },
      "correctAnswer": "B",
      "explanation": "Neřízený jednofázový uzlový (jednopulzní) usměrňovač. Výstupní napětí má jeden kladný pulz za periodu; při záporné půlperiodě je výstupní proud nulový.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 33
        }
      ],
      "status": "resolved",
      "requiresImage": true,
      "unresolvedReason": null,
      "auditNote": null,
      "variant": true,
      "q": "Kterému typu a zapojení neřízeného usměrňovače s odporovou zátěží odpovídají zobrazené časové průběhy?",
      "o": [
        "Neřízený jednofázový můstkový (dvoupulzní) usměrňovač.",
        "Neřízený jednofázový uzlový (jednopulzní) usměrňovač.",
        "Neřízený trojfázový uzlový (třípulzní) usměrňovač.",
        "Neřízený trojfázový můstkový (šestipulzní) usměrňovač."
      ],
      "c": 1,
      "img": "img/zele/027.png",
      "answerImages": null
    },
    {
      "id": "028",
      "category": "Elektrické přístroje",
      "question": "Proudový chránič zapojený v elektroinstalaci má hlavní funkci?",
      "answers": {
        "A": "Ochrana vedení před přetížením a zkratem.",
        "B": "Ochrana spotřebičů před přechodným přepětím.",
        "C": "Detekce elektrického oblouku bez unikajícího proudu.",
        "D": "Ochrana osob před úrazem elektrickým proudem detekcí unikajícího proudu."
      },
      "correctAnswer": "D",
      "explanation": "Proudový chránič reaguje na unikající proud, prioritně chrání osoby před úrazem elektrickým proudem a druhotně před požárem.",
      "sources": [
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 11
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 18
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 19
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Proudový chránič zapojený v elektroinstalaci má hlavní funkci?",
      "o": [
        "Ochrana vedení před přetížením a zkratem.",
        "Ochrana spotřebičů před přechodným přepětím.",
        "Detekce elektrického oblouku bez unikajícího proudu.",
        "Ochrana osob před úrazem elektrickým proudem detekcí unikajícího proudu."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "029",
      "category": "Výroba elektrické energie",
      "question": "Jaká je běžná účinnost monokrystalického fotovoltaického panelu?",
      "answers": {
        "A": "Přibližně 20 %.",
        "B": "Přibližně 5 %.",
        "C": "Přibližně 34 %.",
        "D": "Přibližně 50 %."
      },
      "correctAnswer": "A",
      "explanation": "Snímek 18 uvádí účinnost monokrystalických fotočlánků cca 20 % a fyzikální maximum kolem 34 %. Zadání používá pojem panel, zatímco prezentace výslovně uvádí fotočlánky; pro test je použita přibližná hodnota z přednášky.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 18
        },
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 19
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Použij přibližnou hodnotu monokrystalického fotočlánku z přednášky.",
      "q": "Jaká je běžná účinnost monokrystalického fotovoltaického panelu?",
      "o": [
        "Přibližně 20 %.",
        "Přibližně 5 %.",
        "Přibližně 34 %.",
        "Přibližně 50 %."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "030",
      "category": "Střídavé a trojfázové obvody",
      "question": "Který tvar zápisu okamžité hodnoty střídavého harmonického proudu je správný:",
      "answers": {
        "A": "i = I_m · sin(ωt + ψ)",
        "B": "i = I_m · sin(ωt² + ψ)",
        "C": "i = I_m · sin(ω + t + ψ)",
        "D": "i = I_m · (ωt + ψ)"
      },
      "correctAnswer": "A",
      "explanation": "Okamžitou hodnotu harmonického proudu vyjadřuje sinusová funkce s amplitudou I_m, úhlovou frekvencí ω a počáteční fází ψ.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 5
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 6
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Který tvar zápisu okamžité hodnoty střídavého harmonického proudu je správný:",
      "o": [
        "i = I_m · sin(ωt + ψ)",
        "i = I_m · sin(ωt² + ψ)",
        "i = I_m · sin(ω + t + ψ)",
        "i = I_m · (ωt + ψ)"
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "031",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jak se nazývá napětí mezi linkovými vodiči trojfázové napěťové soustavy?",
      "answers": {
        "A": "Napětí mezi nulovým vodičem a zemí.",
        "B": "Fázové napětí.",
        "C": "Nulové napětí.",
        "D": "Sdružené napětí."
      },
      "correctAnswer": "D",
      "explanation": "Napětí mezi dvěma fázovými (linkovými) vodiči je sdružené napětí U_s.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 34
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak se nazývá napětí mezi linkovými vodiči trojfázové napěťové soustavy?",
      "o": [
        "Napětí mezi nulovým vodičem a zemí.",
        "Fázové napětí.",
        "Nulové napětí.",
        "Sdružené napětí."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "032",
      "category": "Transformátory a magnetismus",
      "question": "Uveďte, jak velká je účinnost transformátoru při jmenovitém zatížení? (vybrat odpověď z uvedených možností)",
      "answers": {
        "A": "Je při jmenovitém zatížení vždy nulová.",
        "B": "Je u všech transformátorů přesně 100 %.",
        "C": "Je přibližně 50–70 % u velkých a 95–99,5 % u velmi malých transformátorů.",
        "D": "Závisí na velikosti transformátoru; u velkých je přibližně 95–99,5 %, u velmi malých může být 50–70 %."
      },
      "correctAnswer": "D",
      "explanation": "Snímek 19 uvádí skutečnou účinnost velkých transformátorů nad 1 MVA asi 95–99,5 % a velmi malých kolem 1 VA asi 50–70 %. Snímek 26 uvádí η = P₂/(P₂ + ΔP_Cu + ΔP_Fe). Přesnou účinnost při jmenovitém zatížení bez parametrů konkrétního transformátoru určit nelze; prezentace poskytuje typické rozsahy, nikoli jedinou jmenovitou hodnotu.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 19
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 26
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj typické rozsahy skutečné účinnosti uvedené v přednášce.",
      "q": "Uveďte, jak velká je účinnost transformátoru při jmenovitém zatížení? (vybrat odpověď z uvedených možností)",
      "o": [
        "Je při jmenovitém zatížení vždy nulová.",
        "Je u všech transformátorů přesně 100 %.",
        "Je přibližně 50–70 % u velkých a 95–99,5 % u velmi malých transformátorů.",
        "Závisí na velikosti transformátoru; u velkých je přibližně 95–99,5 %, u velmi malých může být 50–70 %."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "033",
      "category": "Stejnosměrné obvody",
      "question": "Jakou hodnotu předřadného odporu Rp musíme zapojit k žárovce s jmenovitými hodnotami 12 V / 50 mA, abychom ji mohli připojit na napětí zdroje U = 24 V?",
      "answers": {
        "A": "120 Ω.",
        "B": "0,24 Ω.",
        "C": "240 Ω.",
        "D": "480 Ω."
      },
      "correctAnswer": "C",
      "explanation": "Na předřadném rezistoru musí být úbytek napětí 24 − 12 = 12 V. Proud je 50 mA = 0,05 A. Podle Ohmova zákona Rp = 12/0,05 = 240 Ω.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 7
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 31
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jakou hodnotu předřadného odporu Rp musíme zapojit k žárovce s jmenovitými hodnotami 12 V / 50 mA, abychom ji mohli připojit na napětí zdroje U = 24 V?",
      "o": [
        "120 Ω.",
        "0,24 Ω.",
        "240 Ω.",
        "480 Ω."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "034",
      "category": "Střídavé a trojfázové obvody",
      "question": "Kirchhoffovy zákony platí: (vybrat odpověď z uvedených typů elektrických obvodů)",
      "answers": {
        "A": "Pouze ve stejnosměrných obvodech.",
        "B": "Pouze ve střídavých obvodech s čistě odporovou zátěží.",
        "C": "Ve stejnosměrných i střídavých obvodech (v obvodovém modelu).",
        "D": "Pouze ve střídavých obvodech s jediným zdrojem."
      },
      "correctAnswer": "C",
      "explanation": "První přednáška uvádí oba Kirchhoffovy zákony pro DC obvody. Ve druhé jsou stejné principy použity při fázorovém součtu napětí ve smyčce a proudů v uzlu.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 22
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 23
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 24
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 8
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 9
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Kirchhoffovy zákony platí: (vybrat odpověď z uvedených typů elektrických obvodů)",
      "o": [
        "Pouze ve stejnosměrných obvodech.",
        "Pouze ve střídavých obvodech s čistě odporovou zátěží.",
        "Ve stejnosměrných i střídavých obvodech (v obvodovém modelu).",
        "Pouze ve střídavých obvodech s jediným zdrojem."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "035",
      "category": "Rozvod elektrické energie",
      "question": "V třífázové soustavě nn typu TN-S se ochranný vodič musí značit barvou?",
      "answers": {
        "A": "Zeleno-žlutou.",
        "B": "Modrou.",
        "C": "Černou.",
        "D": "Hnědou."
      },
      "correctAnswer": "A",
      "explanation": "Podle snímku 36 se ochranný vodič PE značí zeleno-žlutou barvou izolace, která se nesmí použít na jiný účel.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 36
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V třífázové soustavě nn typu TN-S se ochranný vodič musí značit barvou?",
      "o": [
        "Zeleno-žlutou.",
        "Modrou.",
        "Černou.",
        "Hnědou."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "037",
      "category": "Usměrňovače a měniče",
      "question": "Které z níže uvedených zapojení polovodičových usměrňovačů má nejmenší zvlnění výstupního napětí?",
      "answers": {
        "A": "Jednofázový uzlový (1-pulzní) s R zátěží.",
        "B": "Trojfázový můstkový (6-pulzní) s R zátěží.",
        "C": "Jednofázový můstkový (2-pulzní) s R zátěží.",
        "D": "Trojfázový uzlový (3-pulzní) s R zátěží."
      },
      "correctAnswer": "B",
      "explanation": "Mezi čtyřmi uvedenými základními neřízenými usměrňovači bez filtrace má šestipulzní můstkové zapojení nejmenší relativní zvlnění, jak ukazují průběhy na snímcích 33, 35, 37 a 38. Srovnání se nevztahuje na vícefázové nebo filtrované varianty.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 33
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 35
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 37
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 38
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Porovnej relativní zvlnění čtyř základních neřízených zapojení s odporovou zátěží bez filtrace.",
      "q": "Které z níže uvedených zapojení polovodičových usměrňovačů má nejmenší zvlnění výstupního napětí?",
      "o": [
        "Jednofázový uzlový (1-pulzní) s R zátěží.",
        "Trojfázový můstkový (6-pulzní) s R zátěží.",
        "Jednofázový můstkový (2-pulzní) s R zátěží.",
        "Trojfázový uzlový (3-pulzní) s R zátěží."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "038",
      "category": "Transformátory a magnetismus",
      "question": "Jak velká je účinnost transformátoru ve stavu nakrátko?",
      "answers": {
        "A": "0 %.",
        "B": "50 %.",
        "C": "100 %.",
        "D": "95–99,5 %."
      },
      "correctAnswer": "A",
      "explanation": "Při chodu nakrátko je U₂ = 0, tedy užitečný výstupní výkon P₂ = 0. Při nenulovém příkonu platí η = P₂/P₁ = 0.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 19
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 25
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj skutečný transformátor s nenulovým příkonem.",
      "q": "Jak velká je účinnost transformátoru ve stavu nakrátko?",
      "o": [
        "0 %.",
        "50 %.",
        "100 %.",
        "95–99,5 %."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "039",
      "category": "Usměrňovače a měniče",
      "question": "Neřízené polovodičové usměrňovače jsou kromě jiného tvořeny hlavně ……?",
      "answers": {
        "A": "Tyristory.",
        "B": "Triaky.",
        "C": "Bipolárními tranzistory.",
        "D": "Usměrňovacími diodami."
      },
      "correctAnswer": "D",
      "explanation": "Neřízené usměrňovače jsou tvořeny diodami; fázově řízené usměrňovače využívají tyristory.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 31
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 32
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Neřízené polovodičové usměrňovače jsou kromě jiného tvořeny hlavně ……?",
      "o": [
        "Tyristory.",
        "Triaky.",
        "Bipolárními tranzistory.",
        "Usměrňovacími diodami."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "040",
      "category": "Výroba elektrické energie",
      "question": "Jak lze využívat geotermální teplo k výrobě elektřiny?",
      "answers": {
        "A": "Teplo ze země se přemění na elektřinu v běžném fotovoltaickém článku bez dalšího zařízení.",
        "B": "Zemní teplo se využije pouze k čerpání vody do vodní elektrárny, nikoli k pohonu tepelného stroje.",
        "C": "Geotermální teplo pohání tepelný oběh s turbínou a generátorem; při dostatečně vysoké teplotě lze použít parní turbínu, při nižší např. ORC.",
        "D": "Teplo se přivede přímo do vinutí transformátoru, který je přemění na elektrickou energii."
      },
      "correctAnswer": "C",
      "explanation": "Snímek 26 uvádí výrobu elektřiny z geotermálního tepla při teplotách nad 100 °C; při teplotách vysoko nad 100 °C lze použít klasické parní turbíny, při nižších teplotách jiné konstrukce, například ORC s isopentanem.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 26
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak lze využívat geotermální teplo k výrobě elektřiny?",
      "o": [
        "Teplo ze země se přemění na elektřinu v běžném fotovoltaickém článku bez dalšího zařízení.",
        "Zemní teplo se využije pouze k čerpání vody do vodní elektrárny, nikoli k pohonu tepelného stroje.",
        "Geotermální teplo pohání tepelný oběh s turbínou a generátorem; při dostatečně vysoké teplotě lze použít parní turbínu, při nižší např. ORC.",
        "Teplo se přivede přímo do vinutí transformátoru, který je přemění na elektrickou energii."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "043",
      "category": "Transformátory a magnetismus",
      "question": "Která odpověď je neúplnější? Magnetické pole vzniká okolo:",
      "answers": {
        "A": "Pouze cívek s feromagnetickým jádrem.",
        "B": "Pouze vodičů, na nichž je napětí, i když jimi neprochází proud.",
        "C": "Vodičů a cívek, kterými prochází elektrický proud, a permanentních magnetů.",
        "D": "Pouze vodičů, kterými prochází střídavý proud."
      },
      "correctAnswer": "C",
      "explanation": "Snímky 3 a 4 znázorňují magnetické pole kolem vodičů a cívek s proudem. Snímek 8 uvádí permanentní magnety; jejich pole je znázorněno i na snímku 12. Původní znění „neúplnější“ je zřejmě překlep za „nejúplnější“; původní znění je ponecháno a před odpověďmi je uvedeno upřesnění.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 3
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 4
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 8
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 12
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "V původním zadání je zřejmě překlep: vyber nejúplnější odpověď.",
      "q": "Která odpověď je neúplnější? Magnetické pole vzniká okolo:",
      "o": [
        "Pouze cívek s feromagnetickým jádrem.",
        "Pouze vodičů, na nichž je napětí, i když jimi neprochází proud.",
        "Vodičů a cívek, kterými prochází elektrický proud, a permanentních magnetů.",
        "Pouze vodičů, kterými prochází střídavý proud."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "044",
      "category": "Střídavé a trojfázové obvody",
      "question": "Ve střídavém obvodě je na rezistoru fázový posuv fázoru proudu vůči fázoru napětí:",
      "answers": {
        "A": "180°; proud a napětí jsou v protifázi.",
        "B": "90°; proud se zpožďuje za napětím.",
        "C": "90°; proud předbíhá napětí.",
        "D": "0°; proud a napětí jsou ve fázi."
      },
      "correctAnswer": "D",
      "explanation": "Fázorový diagram rezistoru ukazuje shodný směr fázorů proudu a napětí.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 17
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Ve střídavém obvodě je na rezistoru fázový posuv fázoru proudu vůči fázoru napětí:",
      "o": [
        "180°; proud a napětí jsou v protifázi.",
        "90°; proud se zpožďuje za napětím.",
        "90°; proud předbíhá napětí.",
        "0°; proud a napětí jsou ve fázi."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "045",
      "category": "Rozvod elektrické energie",
      "question": "Co znamená zkratka TN-S?",
      "answers": {
        "A": "T – uzel zdroje uzemněn; N – neživé části spojeny s ochranným vodičem; S – nulový a ochranný vodič jsou kombinované.",
        "B": "T – uzel zdroje izolován od země; N – neživé části uzemněny; S – nulový a ochranný vodič jsou oddělené.",
        "C": "T – uzel zdroje uzemněn; N – neživé části spotřebičů spojeny s ochranným vodičem; S – nulový a ochranný vodič jsou oddělené.",
        "D": "T – uzel zdroje uzemněn; N – neživé části nejsou spojeny s ochranným vodičem; S – nulový a ochranný vodič jsou oddělené."
      },
      "correctAnswer": "C",
      "explanation": "Význam písmen vychází přímo ze snímku 36: T označuje uzemněný uzel zdroje, N spojení neživých částí s ochranným vodičem (nulování) a S oddělení nulového a ochranného vodiče.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 36
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Co znamená zkratka TN-S?",
      "o": [
        "T – uzel zdroje uzemněn; N – neživé části spojeny s ochranným vodičem; S – nulový a ochranný vodič jsou kombinované.",
        "T – uzel zdroje izolován od země; N – neživé části uzemněny; S – nulový a ochranný vodič jsou oddělené.",
        "T – uzel zdroje uzemněn; N – neživé části spotřebičů spojeny s ochranným vodičem; S – nulový a ochranný vodič jsou oddělené.",
        "T – uzel zdroje uzemněn; N – neživé části nejsou spojeny s ochranným vodičem; S – nulový a ochranný vodič jsou oddělené."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "046",
      "category": "Rozvod elektrické energie",
      "question": "V třífázové soustavě nn typu TN-S (vybrat odpověď zaměřenou na ochranu před úrazem elektrickým proudem a funkci nulového vodiče)",
      "answers": {
        "A": "Ochranný i nulový vodič jsou sloučeny do jediného vodiče PEN.",
        "B": "Ochranu neživých částí zajišťuje samostatný vodič PE; vodič N plní pracovní funkci.",
        "C": "Vodič N plní výhradně ochrannou funkci, vodič PE vede provozní proud spotřebičů.",
        "D": "Neživé části spotřebičů se nepřipojují k ochrannému vodiči; vodič N má pouze signalizační funkci."
      },
      "correctAnswer": "B",
      "explanation": "V síti TN-S jsou N a PE oddělené. Schéma na snímku 36 zobrazuje připojení neživých částí k PE a připojení pracovního obvodu jednofázového spotřebiče k N. Při poruše izolace má ochrana zajistit odpojení; podrobnosti uvádí snímek 47.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 36
        },
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 47
        },
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 52
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V třífázové soustavě nn typu TN-S (vybrat odpověď zaměřenou na ochranu před úrazem elektrickým proudem a funkci nulového vodiče)",
      "o": [
        "Ochranný i nulový vodič jsou sloučeny do jediného vodiče PEN.",
        "Ochranu neživých částí zajišťuje samostatný vodič PE; vodič N plní pracovní funkci.",
        "Vodič N plní výhradně ochrannou funkci, vodič PE vede provozní proud spotřebičů.",
        "Neživé části spotřebičů se nepřipojují k ochrannému vodiči; vodič N má pouze signalizační funkci."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "047",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jak se projeví činný výkon u ideálního kondenzátoru (kapacitoru), protékaného harmonickým proudem?",
      "answers": {
        "A": "Činný výkon je nulový.",
        "B": "Činný výkon je roven −U · I.",
        "C": "Činný výkon je roven polovině zdánlivého výkonu.",
        "D": "Činný výkon je roven U · I."
      },
      "correctAnswer": "A",
      "explanation": "Pro ideální kondenzátor je cos φ = 0, tedy P = 0. Energie se periodicky vrací do zdroje.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 19
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak se projeví činný výkon u ideálního kondenzátoru (kapacitoru), protékaného harmonickým proudem?",
      "o": [
        "Činný výkon je nulový.",
        "Činný výkon je roven −U · I.",
        "Činný výkon je roven polovině zdánlivého výkonu.",
        "Činný výkon je roven U · I."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "048",
      "category": "Rozvod elektrické energie",
      "question": "Co nejdříve hrozí při proudovém přetížení elektrického rozvodu (například dvojnásobný proud)? (vybrat odpověď z možných způsobů poškození)",
      "answers": {
        "A": "Především průraz izolace vyvolaný zvýšením napájecího napětí.",
        "B": "Především mechanické přetržení vodiče způsobené jeho vlastní hmotností.",
        "C": "Především poškození izolace účinkem atmosférického přepětí.",
        "D": "Především přehřátí vodiče a následné poškození jeho izolace."
      },
      "correctAnswer": "D",
      "explanation": "Podle snímku 46 nadměrné oteplení vodiče vede v první řadě k poškození izolace. Ztrátový výkon v odporu vodiče P = R·I² roste při stejném odporu se čtvercem proudu; dvojnásobný proud znamená čtyřnásobný ztrátový výkon.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 46
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 17
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Co nejdříve hrozí při proudovém přetížení elektrického rozvodu (například dvojnásobný proud)? (vybrat odpověď z možných způsobů poškození)",
      "o": [
        "Především průraz izolace vyvolaný zvýšením napájecího napětí.",
        "Především mechanické přetržení vodiče způsobené jeho vlastní hmotností.",
        "Především poškození izolace účinkem atmosférického přepětí.",
        "Především přehřátí vodiče a následné poškození jeho izolace."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "049",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jak se nazývá fyzikální veličina, která je dána činným elektrickým výkonem po určitou dobu?",
      "answers": {
        "A": "Elektrický náboj.",
        "B": "Elektrická vodivost.",
        "C": "Zdánlivý výkon.",
        "D": "Elektrická práce (elektrická energie)."
      },
      "correctAnswer": "D",
      "explanation": "Práce za dobu t při konstantním činném výkonu je W = P · t. Snímek 8 uvádí tento vztah pro rezistor jako W = R · I² · T, snímek 16 popisuje činný výkon jako výkon konající práci.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 8
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak se nazývá fyzikální veličina, která je dána činným elektrickým výkonem po určitou dobu?",
      "o": [
        "Elektrický náboj.",
        "Elektrická vodivost.",
        "Zdánlivý výkon.",
        "Elektrická práce (elektrická energie)."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "050",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jak vznikne souměrná třífázová soustava napětí dvoupólového alternátoru? (vybrat odpověď zaměřenou na princip vzniku a rozmístění cívek alternátoru, aby vznikla třífázová soustava napětí)",
      "answers": {
        "A": "Otáčením dvoupólového magnetického pole vůči třem stejným vinutím posunutým prostorově o 120°.",
        "B": "Otáčením dvoupólového magnetického pole vůči dvěma vinutím posunutým o 180°.",
        "C": "Otáčením dvoupólového magnetického pole vůči třem vinutím posunutým o 90°.",
        "D": "Otáčením dvoupólového magnetického pole vůči třem vinutím umístěným ve stejné ose."
      },
      "correctAnswer": "A",
      "explanation": "Schéma na snímku 32 ukazuje tři vinutí rozmístěná po 120° a tři harmonická napětí se vzájemným fázovým posunem 120°.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 32
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 34
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak vznikne souměrná třífázová soustava napětí dvoupólového alternátoru? (vybrat odpověď zaměřenou na princip vzniku a rozmístění cívek alternátoru, aby vznikla třífázová soustava napětí)",
      "o": [
        "Otáčením dvoupólového magnetického pole vůči třem stejným vinutím posunutým prostorově o 120°.",
        "Otáčením dvoupólového magnetického pole vůči dvěma vinutím posunutým o 180°.",
        "Otáčením dvoupólového magnetického pole vůči třem vinutím posunutým o 90°.",
        "Otáčením dvoupólového magnetického pole vůči třem vinutím umístěným ve stejné ose."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "051",
      "category": "Střídavé a trojfázové obvody",
      "question": "Která z níže uvedených jednotek je jednotkou jalového výkonu kapacitního charakteru?",
      "answers": {
        "A": "W (watt)",
        "B": "VA (voltampér)",
        "C": "var (voltampér reaktanční)",
        "D": "F (farad)"
      },
      "correctAnswer": "C",
      "explanation": "Jalový výkon se udává ve var bez ohledu na charakter. U ideálního kondenzátoru je podle konvence přednášky Q = −U · I.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 16
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 19
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Která z níže uvedených jednotek je jednotkou jalového výkonu kapacitního charakteru?",
      "o": [
        "W (watt)",
        "VA (voltampér)",
        "var (voltampér reaktanční)",
        "F (farad)"
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "052",
      "category": "Transformátory a magnetismus",
      "question": "Jak se nazývá transformátor s galvanickým spojením primárního a sekundárního vinutí?",
      "answers": {
        "A": "Jednofázový transformátor se dvěma galvanicky oddělenými vinutími.",
        "B": "Autotransformátor.",
        "C": "Oddělovací transformátor.",
        "D": "Měřicí transformátor proudu s oddělenými vinutími."
      },
      "correctAnswer": "B",
      "explanation": "Autotransformátor má společné vinutí a galvanicky spojený vstup a výstup. Nelze jej proto použít jako bezpečnostní transformátor.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 34
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak se nazývá transformátor s galvanickým spojením primárního a sekundárního vinutí?",
      "o": [
        "Jednofázový transformátor se dvěma galvanicky oddělenými vinutími.",
        "Autotransformátor.",
        "Oddělovací transformátor.",
        "Měřicí transformátor proudu s oddělenými vinutími."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "055",
      "category": "Stejnosměrné obvody",
      "question": "Stejnosměrný spotřebič má příkon 4,5 W, přitom jím protéká proud 400 mA. Jaké je na něm napětí?",
      "answers": {
        "A": "0,0889 V.",
        "B": "11,25 V.",
        "C": "1,80 V.",
        "D": "18,00 V."
      },
      "correctAnswer": "B",
      "explanation": "P = U · I, tedy U = P/I = 4,5/0,4 = 11,25 V. Proud 400 mA = 0,4 A.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 5
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Stejnosměrný spotřebič má příkon 4,5 W, přitom jím protéká proud 400 mA. Jaké je na něm napětí?",
      "o": [
        "0,0889 V.",
        "11,25 V.",
        "1,80 V.",
        "18,00 V."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "056",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jakou mezinárodní písmennou zkratkou se označuje střídavý proud?",
      "answers": {
        "A": "AC (alternating current)",
        "B": "AV (average value)",
        "C": "RMS (root mean square)",
        "D": "DC (direct current)"
      },
      "correctAnswer": "A",
      "explanation": "Prezentace uvádí střídavý proud jako alternating current (AC).",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 3
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jakou mezinárodní písmennou zkratkou se označuje střídavý proud?",
      "o": [
        "AC (alternating current)",
        "AV (average value)",
        "RMS (root mean square)",
        "DC (direct current)"
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "057",
      "category": "Rozvod elektrické energie",
      "question": "Jakými vodiči a s jakým jištěním se u nás nejčastěji provádějí zásuvkové rozvody v obytných místnostech?",
      "answers": {
        "A": "Měděnými kabely CYKY s průřezem žil 2,5 mm² a jištěním 16 A.",
        "B": "Měděnými kabely CYKY s průřezem žil 1,5 mm² a jištěním 10 A.",
        "C": "Měděnými kabely CYKY s průřezem žil 2,5 mm² a jištěním 25 A.",
        "D": "Hliníkovými kabely AYKY s průřezem žil 16 mm² a jištěním 32 A."
      },
      "correctAnswer": "A",
      "explanation": "Na snímku 53 jsou uvedeny obvyklé zásuvkové rozvody CYKY 2,5 mm² s jištěním 16 A. Snímek 43 uvádí měděné kabely CYKY pro vnitřní rozvody. Jde o obvyklé školní hodnoty, nikoli univerzální návrh každého rozvodu.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 43
        },
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 48
        },
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 53
        },
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 54
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jakými vodiči a s jakým jištěním se u nás nejčastěji provádějí zásuvkové rozvody v obytných místnostech?",
      "o": [
        "Měděnými kabely CYKY s průřezem žil 2,5 mm² a jištěním 16 A.",
        "Měděnými kabely CYKY s průřezem žil 1,5 mm² a jištěním 10 A.",
        "Měděnými kabely CYKY s průřezem žil 2,5 mm² a jištěním 25 A.",
        "Hliníkovými kabely AYKY s průřezem žil 16 mm² a jištěním 32 A."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "059",
      "category": "Střídavé a trojfázové obvody",
      "question": "V jakém poměru jsou činný a jalový výkon na ideálním kondenzátoru (kapacitoru) v obvodu střídavého harmonického proudu?",
      "answers": {
        "A": "P = 0, Q = −U · I",
        "B": "P = U · I, Q = 0",
        "C": "P = 0, Q = U · I",
        "D": "P = Q = U · I/2"
      },
      "correctAnswer": "A",
      "explanation": "U ideálního kondenzátoru je φ = −90°, cos φ = 0, sin φ = −1; podle konvence přednášky je jalový výkon záporný.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 19
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V jakém poměru jsou činný a jalový výkon na ideálním kondenzátoru (kapacitoru) v obvodu střídavého harmonického proudu?",
      "o": [
        "P = 0, Q = −U · I",
        "P = U · I, Q = 0",
        "P = 0, Q = U · I",
        "P = Q = U · I/2"
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "060",
      "category": "Elektrické přístroje",
      "question": "K čemu slouží proudový chránič?",
      "answers": {
        "A": "K omezení napěťových špiček vznikajících při spínání.",
        "B": "K odpojení obvodu při překročení stanovené hodnoty reziduálního proudu.",
        "C": "K vypnutí obvodu výhradně při překročení jmenovitého provozního proudu.",
        "D": "K dálkovému spínání spotřebičů ovládací cívkou."
      },
      "correctAnswer": "B",
      "explanation": "Proudový chránič sleduje rozdíl mezi proudem přitékajícím do obvodu a proudem vracejícím se z obvodu. Při dostatečně velkém unikajícím proudu odpojí obvod. Samostatný chránič nechrání před nadproudem.",
      "sources": [
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 11
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 18
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 19
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 20
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "K čemu slouží proudový chránič?",
      "o": [
        "K omezení napěťových špiček vznikajících při spínání.",
        "K odpojení obvodu při překročení stanovené hodnoty reziduálního proudu.",
        "K vypnutí obvodu výhradně při překročení jmenovitého provozního proudu.",
        "K dálkovému spínání spotřebičů ovládací cívkou."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "061",
      "category": "Stejnosměrné obvody",
      "question": "Ampérmetr s měřícím rozsahem 0-100 mA má vnitřní odpor Ri = 0,18 Ω. Jak velkou hodnotu bočníku ( RB =?) musíme připojit k ampérmetru abychom zvětšili jeho měřící rozsah na 1 A?",
      "answers": {
        "A": "0,02 Ω.",
        "B": "1,62 Ω.",
        "C": "0,018 Ω.",
        "D": "0,20 Ω."
      },
      "correctAnswer": "A",
      "explanation": "Ampérmetrem smí protékat 0,1 A. Paralelním bočníkem musí protékat 1 − 0,1 = 0,9 A. Napětí na obou větvích je stejné: U = Ri · Ii = 0,18 · 0,1 = 0,018 V. RB = 0,018/0,9 = 0,02 Ω. Výpočet vychází z Ohmova zákona, 1. Kirchhoffova zákona a paralelního řazení.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 7
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 8
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 32
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Ampérmetr s měřícím rozsahem 0-100 mA má vnitřní odpor Ri = 0,18 Ω. Jak velkou hodnotu bočníku ( RB =?) musíme připojit k ampérmetru abychom zvětšili jeho měřící rozsah na 1 A?",
      "o": [
        "0,02 Ω.",
        "1,62 Ω.",
        "0,018 Ω.",
        "0,20 Ω."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "062",
      "category": "Střídavé a trojfázové obvody",
      "question": "Uveďte, co je podle Vás hlavním cílem - výsledkem kompenzace účiníku?",
      "answers": {
        "A": "Snížit odebíraný proud a ztráty v síti kompenzací jalového výkonu, při zachování činného výkonu spotřebiče.",
        "B": "Zvýšit frekvenci napájecí sítě při stejném účiníku.",
        "C": "Zvýšit odebíraný jalový výkon bez změny činného výkonu.",
        "D": "Snížit činný výkon na nulu při zachování jalového výkonu."
      },
      "correctAnswer": "A",
      "explanation": "Kompenzace kapacitním jalovým výkonem snižuje proud a ztráty ve vedení a zvyšuje propustnost sítě.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 30
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 31
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Uveďte, co je podle Vás hlavním cílem - výsledkem kompenzace účiníku?",
      "o": [
        "Snížit odebíraný proud a ztráty v síti kompenzací jalového výkonu, při zachování činného výkonu spotřebiče.",
        "Zvýšit frekvenci napájecí sítě při stejném účiníku.",
        "Zvýšit odebíraný jalový výkon bez změny činného výkonu.",
        "Snížit činný výkon na nulu při zachování jalového výkonu."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "063",
      "category": "Rozvod elektrické energie",
      "question": "V třífázové soustavě nízkého napětí typu TN-S má nulový vodič N následující funkci:",
      "answers": {
        "A": "Spojuje výhradně neživé části spotřebičů s uzemněním.",
        "B": "Je kombinovaným pracovním a ochranným vodičem PEN.",
        "C": "Je pracovním nulovým vodičem; umožňuje napájení jednofázových spotřebičů a vede proud při nesouměrném zatížení.",
        "D": "Je jedním ze tří fázových vodičů, který je vůči ostatním posunutý o 120°."
      },
      "correctAnswer": "C",
      "explanation": "Snímek 36 ukazuje N jako samostatný nulový vodič připojený k pracovnímu obvodu jednofázového spotřebiče. Podle přednášky 02 (snímky 36 a 40) je proud v N při souměrné zátěži nulový, při proudové nesouměrnosti jím proud protéká. Ochranná funkce patří vodiči PE.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 36
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 36
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 40
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V třífázové soustavě nízkého napětí typu TN-S má nulový vodič N následující funkci:",
      "o": [
        "Spojuje výhradně neživé části spotřebičů s uzemněním.",
        "Je kombinovaným pracovním a ochranným vodičem PEN.",
        "Je pracovním nulovým vodičem; umožňuje napájení jednofázových spotřebičů a vede proud při nesouměrném zatížení.",
        "Je jedním ze tří fázových vodičů, který je vůči ostatním posunutý o 120°."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "065",
      "category": "Točivé elektrické stroje",
      "question": "Který z níže vyjmenovaných elektrických motorů je nejčastější pro pohon strojů v průmyslových aplikacích:",
      "answers": {
        "A": "Trojfázový synchronní motor s elektrickým buzením.",
        "B": "Stejnosměrný motor se sériovým buzením.",
        "C": "Jednofázový střídavý komutátorový motor.",
        "D": "Trojfázový asynchronní motor s kotvou nakrátko."
      },
      "correctAnswer": "D",
      "explanation": "Podle snímku 6 jsou nejčastějšími elektrickými motory v průmyslu trojfázové asynchronní motory, dnes téměř výhradně s kotvou nakrátko.",
      "sources": [
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 6
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Který z níže vyjmenovaných elektrických motorů je nejčastější pro pohon strojů v průmyslových aplikacích:",
      "o": [
        "Trojfázový synchronní motor s elektrickým buzením.",
        "Stejnosměrný motor se sériovým buzením.",
        "Jednofázový střídavý komutátorový motor.",
        "Trojfázový asynchronní motor s kotvou nakrátko."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "066",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jak se projeví činný výkon u ideálního odporu (rezistoru) v obvodě střídavého proudu?",
      "answers": {
        "A": "P = −U · I; rezistor trvale dodává energii do zdroje.",
        "B": "P = U · I = R · I²; elektrická energie se přeměňuje na teplo.",
        "C": "P = U · I/2; druhá polovina výkonu je jalová.",
        "D": "P = 0; energie se pouze ukládá do elektrického pole."
      },
      "correctAnswer": "B",
      "explanation": "Na rezistoru je cos φ = 1, proto P = U · I = R · I² a Q = 0. První přednáška popisuje přeměnu energie v rezistoru na teplo.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 17
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 15
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak se projeví činný výkon u ideálního odporu (rezistoru) v obvodě střídavého proudu?",
      "o": [
        "P = −U · I; rezistor trvale dodává energii do zdroje.",
        "P = U · I = R · I²; elektrická energie se přeměňuje na teplo.",
        "P = U · I/2; druhá polovina výkonu je jalová.",
        "P = 0; energie se pouze ukládá do elektrického pole."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "068",
      "category": "Točivé elektrické stroje",
      "question": "Jaké principy elektromotorů se nejčastěji uplatňují v drobných elektrických vozítkách jako elektrokola a elektrokoloběžky?",
      "answers": {
        "A": "Trojfázové asynchronní motory s kroužkovou kotvou.",
        "B": "Synchronní motory s permanentními magnety (BLDC, bezkartáčové motory).",
        "C": "Jednofázové asynchronní motory s pomocnou fází.",
        "D": "Stejnosměrné komutátorové motory se sériovým buzením."
      },
      "correctAnswer": "B",
      "explanation": "Snímky 5 a 27 uvádějí použití malých synchronních motorů v elektrokolech a koloběžkách. Snímek 28 označuje BLDC za speciální synchronní motor.",
      "sources": [
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 5
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 27
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 28
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jaké principy elektromotorů se nejčastěji uplatňují v drobných elektrických vozítkách jako elektrokola a elektrokoloběžky?",
      "o": [
        "Trojfázové asynchronní motory s kroužkovou kotvou.",
        "Synchronní motory s permanentními magnety (BLDC, bezkartáčové motory).",
        "Jednofázové asynchronní motory s pomocnou fází.",
        "Stejnosměrné komutátorové motory se sériovým buzením."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "069",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jak se nazývá napětí mezi nulovým vodičem a fázovým vodičem?",
      "answers": {
        "A": "Zkratové napětí.",
        "B": "Fázové napětí.",
        "C": "Napětí naprázdno.",
        "D": "Sdružené napětí."
      },
      "correctAnswer": "B",
      "explanation": "Fázové napětí U_f je napětí mezi fázovým vodičem a nulovým vodičem N.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 34
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak se nazývá napětí mezi nulovým vodičem a fázovým vodičem?",
      "o": [
        "Zkratové napětí.",
        "Fázové napětí.",
        "Napětí naprázdno.",
        "Sdružené napětí."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "070",
      "category": "Stejnosměrné obvody",
      "question": "Který ze zákonů vyjadřuje vztah mezi proudy vtékajícími do uzlu a proudy z uzlu vytékajícími",
      "answers": {
        "A": "Ohmův zákon.",
        "B": "Zákon vyjadřující závislost odporu vodiče na teplotě.",
        "C": "Druhý Kirchhoffův zákon.",
        "D": "První Kirchhoffův zákon."
      },
      "correctAnswer": "D",
      "explanation": "První Kirchhoffův zákon říká, že algebraický součet proudů v uzlu je nulový (ΣI = 0).",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 8
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Který ze zákonů vyjadřuje vztah mezi proudy vtékajícími do uzlu a proudy z uzlu vytékajícími",
      "o": [
        "Ohmův zákon.",
        "Zákon vyjadřující závislost odporu vodiče na teplotě.",
        "Druhý Kirchhoffův zákon.",
        "První Kirchhoffův zákon."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "072",
      "category": "Střídavé a trojfázové obvody",
      "question": "Doplňte větu tak, aby její tvrzení bylo správné. „ Rezonanční kmitočet f0 (viz. Thompsonův vztah) v sériovém střídavém obvodě s prvky R, L, C závisí na velikostech …….? „",
      "answers": {
        "A": "Indukčnosti L a kapacity C.",
        "B": "Pouze odporu R.",
        "C": "Odporu R a indukčnosti L.",
        "D": "Odporu R a kapacity C."
      },
      "correctAnswer": "A",
      "explanation": "Thomsonův vztah je f₀ = 1/(2π√(LC)); odpor R v tomto vztahu pro sériový RLC obvod nevystupuje.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 26
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Doplňte větu tak, aby její tvrzení bylo správné. „ Rezonanční kmitočet f0 (viz. Thompsonův vztah) v sériovém střídavém obvodě s prvky R, L, C závisí na velikostech …….? „",
      "o": [
        "Indukčnosti L a kapacity C.",
        "Pouze odporu R.",
        "Odporu R a indukčnosti L.",
        "Odporu R a kapacity C."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "073",
      "category": "Transformátory a magnetismus",
      "question": "Uveďte, jak velká je účinnost transformátoru při stavu naprázdno?",
      "answers": {
        "A": "Přibližně 99 %.",
        "B": "0 %.",
        "C": "100 %.",
        "D": "50 %."
      },
      "correctAnswer": "B",
      "explanation": "Při chodu naprázdno je I₂ = 0 a P₂ = 0. Reálný transformátor přitom odebírá příkon na pokrytí ztrát, proto η = P₂/P₁ = 0.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 19
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 24
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj skutečný transformátor s nenulovým příkonem.",
      "q": "Uveďte, jak velká je účinnost transformátoru při stavu naprázdno?",
      "o": [
        "Přibližně 99 %.",
        "0 %.",
        "100 %.",
        "50 %."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "074",
      "category": "Elektrické přístroje",
      "question": "Kterým z následujícím přístrojů můžeme v obvodě nízkého napětí bezpečně vypnout zkratový proud?",
      "answers": {
        "A": "Běžným odpojovačem.",
        "B": "Odpínačem určeným pouze pro provozní proudy.",
        "C": "Jističem s dostatečnou vypínací schopností pro daný zkratový proud.",
        "D": "Běžným vypínačem určeným pouze pro jmenovitý proud."
      },
      "correctAnswer": "C",
      "explanation": "Jistič chrání proti nadproudu včetně zkratu. Jeho vypínací schopnost musí odpovídat zkratovému proudu v místě instalace. Odpojovač, běžný odpínač ani vypínač určený pouze pro jmenovitý proud nejsou určeny k vypínání zkratu.",
      "sources": [
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 9
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 11
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Kterým z následujícím přístrojů můžeme v obvodě nízkého napětí bezpečně vypnout zkratový proud?",
      "o": [
        "Běžným odpojovačem.",
        "Odpínačem určeným pouze pro provozní proudy.",
        "Jističem s dostatečnou vypínací schopností pro daný zkratový proud.",
        "Běžným vypínačem určeným pouze pro jmenovitý proud."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "075",
      "category": "Stejnosměrné obvody",
      "question": "Jak se nazývá vodivost v plynných a kapalných látkách?",
      "answers": {
        "A": "Iontová vodivost.",
        "B": "Děrová vodivost.",
        "C": "Elektronová vodivost.",
        "D": "Magnetická vodivost."
      },
      "correctAnswer": "A",
      "explanation": "Snímek 4 uvádí pro kapaliny a plyny iontovou vodivost. Výslovnou výjimkou jsou tekuté kovy, u nichž je vodivost elektronová.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 4
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj běžné elektrolyty a ionizované plyny podle přednášky 01.",
      "q": "Jak se nazývá vodivost v plynných a kapalných látkách?",
      "o": [
        "Iontová vodivost.",
        "Děrová vodivost.",
        "Elektronová vodivost.",
        "Magnetická vodivost."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "077",
      "category": "Elektrické přístroje",
      "question": "Elektrické přístroje nízkého napětí se zpravidla dělí na:",
      "answers": {
        "A": "Spínací, jistící, řídicí a regulační, měřicí a spojovací.",
        "B": "Spínací, transformační, měřicí, akumulační a topné.",
        "C": "Jistící, usměrňovací, generátorové, měřicí a spojovací.",
        "D": "Řídicí, výkonové, akumulační, transformační a spojovací."
      },
      "correctAnswer": "A",
      "explanation": "Snímek 3 uvádí pět skupin podle funkce: spínací, jistící, řídicí a regulační, měřicí a spojovací. Funkce se mohou překrývat a rozdělení není vyčerpávající.",
      "sources": [
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 3
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Elektrické přístroje nízkého napětí se zpravidla dělí na:",
      "o": [
        "Spínací, jistící, řídicí a regulační, měřicí a spojovací.",
        "Spínací, transformační, měřicí, akumulační a topné.",
        "Jistící, usměrňovací, generátorové, měřicí a spojovací.",
        "Řídicí, výkonové, akumulační, transformační a spojovací."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "078",
      "category": "Usměrňovače a měniče",
      "question": "Kolik diod je zapojeno v dvojcestném jednofázovém neřízeném můstkovém usměrňovači (Greatzově můstku)",
      "answers": {
        "A": "Jedna dioda.",
        "B": "Dvě diody.",
        "C": "Čtyři diody.",
        "D": "Šest diod."
      },
      "correctAnswer": "C",
      "explanation": "Schéma jednofázového dvoupulzního můstkového usměrňovače obsahuje čtyři diody D1 až D4.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 35
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 36
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Kolik diod je zapojeno v dvojcestném jednofázovém neřízeném můstkovém usměrňovači (Greatzově můstku)",
      "o": [
        "Jedna dioda.",
        "Dvě diody.",
        "Čtyři diody.",
        "Šest diod."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "080",
      "category": "Stejnosměrné obvody",
      "question": "Které z částic tvoří obal atomu?",
      "answers": {
        "A": "Protony.",
        "B": "Neutrony.",
        "C": "Elektrony.",
        "D": "Protony a neutrony."
      },
      "correctAnswer": "C",
      "explanation": "Schéma atomu na snímku 3 znázorňuje elektrony v obalu atomu a protony s neutrony v jádře.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 3
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Které z částic tvoří obal atomu?",
      "o": [
        "Protony.",
        "Neutrony.",
        "Elektrony.",
        "Protony a neutrony."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "081",
      "category": "Transformátory a magnetismus",
      "question": "Moderní 3f transformátory velmi velkých výkonů, např. pro elektroenergetiku; mají zpravidla jmenovitou účinnost?",
      "answers": {
        "A": "Velmi vysokou, v rozsahu přibližně 95–99,5 % podle údajů pro velké transformátory.",
        "B": "Přibližně 75–85 %.",
        "C": "Přibližně 50–70 %.",
        "D": "Přesně 100 %."
      },
      "correctAnswer": "A",
      "explanation": "Přednáška uvádí pro velké transformátory nad 1 MVA účinnost přibližně 95–99,5 % a říká, že větší transformátory obvykle dosahují vyšší účinnosti. Konkrétní jmenovitá účinnost velmi velkého trojfázového transformátoru není na snímku stanovena přesně.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 19
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Použij rozsah uvedený pro velké transformátory v přednášce.",
      "q": "Moderní 3f transformátory velmi velkých výkonů, např. pro elektroenergetiku; mají zpravidla jmenovitou účinnost?",
      "o": [
        "Velmi vysokou, v rozsahu přibližně 95–99,5 % podle údajů pro velké transformátory.",
        "Přibližně 75–85 %.",
        "Přibližně 50–70 %.",
        "Přesně 100 %."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "082",
      "category": "Stejnosměrné obvody",
      "question": "IV. skupenství hmoty (plasma) je elektricky: (vybrat odpověď podle elektrických vlastností plazmy)",
      "answers": {
        "A": "Elektricky vodivá.",
        "B": "Elektricky nevodivá.",
        "C": "Elektricky vodivá pouze při přechodu do kapalného skupenství.",
        "D": "Elektricky vodivá pouze prostřednictvím kovových příměsí."
      },
      "correctAnswer": "A",
      "explanation": "Snímek 4 uvádí plazmu jako příklad vodivého ionizovaného plynu.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 4
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "IV. skupenství hmoty (plasma) je elektricky: (vybrat odpověď podle elektrických vlastností plazmy)",
      "o": [
        "Elektricky vodivá.",
        "Elektricky nevodivá.",
        "Elektricky vodivá pouze při přechodu do kapalného skupenství.",
        "Elektricky vodivá pouze prostřednictvím kovových příměsí."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "084",
      "category": "Transformátory a magnetismus",
      "question": "K čemu slouží transformátor?",
      "answers": {
        "A": "K usměrnění střídavého napětí na stejnosměrné.",
        "B": "Ke změně kmitočtu při zachování napětí.",
        "C": "K přeměně elektrické energie na mechanickou.",
        "D": "Ke změně velikosti střídavého napětí a proudu při zachování kmitočtu."
      },
      "correctAnswer": "D",
      "explanation": "Podle snímku 16 transformátory mění velikost střídavého napětí a proudu při konstantním kmitočtu.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "K čemu slouží transformátor?",
      "o": [
        "K usměrnění střídavého napětí na stejnosměrné.",
        "Ke změně kmitočtu při zachování napětí.",
        "K přeměně elektrické energie na mechanickou.",
        "Ke změně velikosti střídavého napětí a proudu při zachování kmitočtu."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "085",
      "category": "Stejnosměrné obvody",
      "question": "Z čeho se skládá jádro atomu?",
      "answers": {
        "A": "Z protonů a elektronů.",
        "B": "Pouze z elektronů.",
        "C": "Z protonů a neutronů.",
        "D": "Z neutronů a elektronů."
      },
      "correctAnswer": "C",
      "explanation": "Schéma atomu na snímku 3 zobrazuje protony a neutrony v jádře.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 3
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Z čeho se skládá jádro atomu?",
      "o": [
        "Z protonů a elektronů.",
        "Pouze z elektronů.",
        "Z protonů a neutronů.",
        "Z neutronů a elektronů."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "086",
      "category": "Střídavé a trojfázové obvody",
      "question": "Rozhodněte a uveďte, o kterém druhu přenosu elektrického výkonu na větší vzdálenosti se domníváte, že je z hlediska ztrát na vedení nejvýhodnější? (neuvažujte extrémní vzdálenosti a hladinu uvn a zvn)",
      "answers": {
        "A": "Přenos nízkým jednofázovým střídavým napětím a velkým proudem.",
        "B": "Přenos vysokým střídavým napětím, v praxi trojfázovou soustavou.",
        "C": "Přenos nízkým stejnosměrným napětím a velkým proudem.",
        "D": "Přenos nízkým trojfázovým střídavým napětím a velkým proudem."
      },
      "correctAnswer": "B",
      "explanation": "Podle snímku 41 umožňuje transformace AC přenos při vysokém napětí a menším proudu, tedy s menšími ztrátami ΔP = R_vedení · I². Pro běžné silové rozvody přednáška uvádí třífázovou soustavu; nejde o obecné tvrzení o všech typech vysokonapěťových přenosů.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 40
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 41
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj běžný přenos podle přednášky, nikoli speciální dálkové DC přenosy.",
      "q": "Rozhodněte a uveďte, o kterém druhu přenosu elektrického výkonu na větší vzdálenosti se domníváte, že je z hlediska ztrát na vedení nejvýhodnější? (neuvažujte extrémní vzdálenosti a hladinu uvn a zvn)",
      "o": [
        "Přenos nízkým jednofázovým střídavým napětím a velkým proudem.",
        "Přenos vysokým střídavým napětím, v praxi trojfázovou soustavou.",
        "Přenos nízkým stejnosměrným napětím a velkým proudem.",
        "Přenos nízkým trojfázovým střídavým napětím a velkým proudem."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "087",
      "category": "Stejnosměrné obvody",
      "question": "Co je to elektrické napětí, uveďte jeho správnou definici?",
      "answers": {
        "A": "Množství elektrického náboje, které proteče za jednotku času.",
        "B": "Rozdíl elektrických potenciálů.",
        "C": "Součin elektrického napětí a proudu.",
        "D": "Poměr elektrického napětí a proudu."
      },
      "correctAnswer": "B",
      "explanation": "Na snímku 5 je elektrické napětí definováno jako rozdíl elektrických potenciálů.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 5
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Co je to elektrické napětí, uveďte jeho správnou definici?",
      "o": [
        "Množství elektrického náboje, které proteče za jednotku času.",
        "Rozdíl elektrických potenciálů.",
        "Součin elektrického napětí a proudu.",
        "Poměr elektrického napětí a proudu."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "088",
      "category": "Transformátory a magnetismus",
      "question": "Měřicí transformátor proudu měří proudy",
      "answers": {
        "A": "Pouze proudy 1 A nebo 5 A na primární straně.",
        "B": "Pouze stejnosměrné proudy v obvodech nn.",
        "C": "Vysoké proudy v obvodech nn a proudy v obvodech vn a vyšších.",
        "D": "Pouze proudy menší než 1 A v obvodech nn."
      },
      "correctAnswer": "C",
      "explanation": "Měřicí transformátor proudu se podle snímku 37 používá k měření vysokých proudů v nn a proudů v obvodech vn a vyšších. Jmenovité výstupní proudy jsou 5 A nebo 1 A.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 37
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Měřicí transformátor proudu měří proudy",
      "o": [
        "Pouze proudy 1 A nebo 5 A na primární straně.",
        "Pouze stejnosměrné proudy v obvodech nn.",
        "Vysoké proudy v obvodech nn a proudy v obvodech vn a vyšších.",
        "Pouze proudy menší než 1 A v obvodech nn."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "089",
      "category": "Střídavé a trojfázové obvody",
      "question": "Stav rezonance v paralelním R, L, C střídavém obvodě je charakterizován základní podmínkou?",
      "answers": {
        "A": "X_L + X_C = 0 při kladných velikostech reaktancí",
        "B": "X_L = 2 · X_C",
        "C": "R = X_L + X_C",
        "D": "X_L = X_C (tedy 1/X_L = 1/X_C)."
      },
      "correctAnswer": "D",
      "explanation": "V paralelním obvodu s ideálními větvemi se při rezonanci induktivní a kapacitní složka proudu vyruší. Podmínka je 1/X_L − 1/X_C = 0.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 23
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 25
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 26
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Stav rezonance v paralelním R, L, C střídavém obvodě je charakterizován základní podmínkou?",
      "o": [
        "X_L + X_C = 0 při kladných velikostech reaktancí",
        "X_L = 2 · X_C",
        "R = X_L + X_C",
        "X_L = X_C (tedy 1/X_L = 1/X_C)."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "090",
      "category": "Stejnosměrné obvody",
      "question": "Jaký je dohodnutý směr proudu spotřebičem ve stejnosměrných obvodech?",
      "answers": {
        "A": "Směr proudu je určen pouze velikostí odporu spotřebiče.",
        "B": "Od kladného pólu ke zápornému pólu.",
        "C": "Od záporného pólu ke kladnému pólu.",
        "D": "Směr se periodicky mění."
      },
      "correctAnswer": "B",
      "explanation": "Dohodnutý směr proudu je od + k −, opačně než pohyb elektronů. Schéma elementárního obvodu ukazuje tento směr ve spotřebiči.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 4
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 10
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jaký je dohodnutý směr proudu spotřebičem ve stejnosměrných obvodech?",
      "o": [
        "Směr proudu je určen pouze velikostí odporu spotřebiče.",
        "Od kladného pólu ke zápornému pólu.",
        "Od záporného pólu ke kladnému pólu.",
        "Směr se periodicky mění."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "091",
      "category": "Elektrické přístroje",
      "question": "Závitová tavná pojistka pro nn se požívá k jištění elektrických zařízení a elektrických vedení před účinky …….?",
      "answers": {
        "A": "Pouze přechodných přepětí.",
        "B": "Pouze unikajícího proudu do země.",
        "C": "Pouze zkratových proudů, nikoli přetížení.",
        "D": "Nadproudů vznikajících při přetížení nebo zkratu."
      },
      "correctAnswer": "D",
      "explanation": "Pojistka chrání před nadproudem způsobeným přetížením nebo zkratem. Při nadproudu se tavný prvek přetaví a přeruší obvod.",
      "sources": [
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 11
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 12
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 13
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Závitová tavná pojistka pro nn se požívá k jištění elektrických zařízení a elektrických vedení před účinky …….?",
      "o": [
        "Pouze přechodných přepětí.",
        "Pouze unikajícího proudu do země.",
        "Pouze zkratových proudů, nikoli přetížení.",
        "Nadproudů vznikajících při přetížení nebo zkratu."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "092",
      "category": "Střídavé a trojfázové obvody",
      "question": "Účiník ve střídavém obvodu harmonického proudu lze určit ze vztahu:",
      "answers": {
        "A": "cos φ = S/P",
        "B": "cos φ = P/S = P/(U · I)",
        "C": "cos φ = Q/S",
        "D": "cos φ = P/Q"
      },
      "correctAnswer": "B",
      "explanation": "Ze vztahů P = U · I · cos φ a S = U · I vyplývá cos φ = P/S.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Účiník ve střídavém obvodu harmonického proudu lze určit ze vztahu:",
      "o": [
        "cos φ = S/P",
        "cos φ = P/S = P/(U · I)",
        "cos φ = Q/S",
        "cos φ = P/Q"
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "093",
      "category": "Střídavé a trojfázové obvody",
      "question": "Které tvrzení o velikosti indukční reaktance XL je pravdivé?",
      "answers": {
        "A": "X_L = ω · L = 2πf · L; roste s frekvencí i indukčností.",
        "B": "X_L = ω/L; klesá s indukčností.",
        "C": "X_L = L/ω; klesá s frekvencí.",
        "D": "X_L = 1/(ω · L); klesá s frekvencí i indukčností."
      },
      "correctAnswer": "A",
      "explanation": "Induktivní reaktance je přímo úměrná úhlové frekvenci a indukčnosti.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 5
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 18
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Které tvrzení o velikosti indukční reaktance XL je pravdivé?",
      "o": [
        "X_L = ω · L = 2πf · L; roste s frekvencí i indukčností.",
        "X_L = ω/L; klesá s indukčností.",
        "X_L = L/ω; klesá s frekvencí.",
        "X_L = 1/(ω · L); klesá s frekvencí i indukčností."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "094",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jak je definován vztah mezi fázovým a sdruženým napětím?",
      "answers": {
        "A": "U_s = 2 · U_f",
        "B": "U_s = U_f/√3",
        "C": "U_s = √3 · U_f",
        "D": "U_s = 3 · U_f"
      },
      "correctAnswer": "C",
      "explanation": "Pro souměrnou trojfázovou soustavu vychází sdružené napětí z fázorového rozdílu dvou fázových napětí posunutých o 120°.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 34
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 35
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj souměrnou trojfázovou napěťovou soustavu.",
      "q": "Jak je definován vztah mezi fázovým a sdruženým napětím?",
      "o": [
        "U_s = 2 · U_f",
        "U_s = U_f/√3",
        "U_s = √3 · U_f",
        "U_s = 3 · U_f"
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "095",
      "category": "Střídavé a trojfázové obvody",
      "question": "Uveďte, jaká je velikost celkového proudu paralelním obvodem s jednotlivými ideálními prvky R, L, C v každé větvi při rezonanci, vzhledem k proudu obvodem mimo rezonanci?",
      "answers": {
        "A": "Proud je stejný při všech frekvencích.",
        "B": "Proud je vždy nulový i při konečném odporu R.",
        "C": "Proud je při stejném napájecím napětí maximální.",
        "D": "Proud je při stejném napájecím napětí minimální."
      },
      "correctAnswer": "D",
      "explanation": "Při paralelní rezonanci je impedance maximální a rovna R. Při stejném napájecím napětí je celkový proud minimální, nikoli nutně nulový.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 23
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 27
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Porovnávej při stejném efektivním napájecím napětí.",
      "q": "Uveďte, jaká je velikost celkového proudu paralelním obvodem s jednotlivými ideálními prvky R, L, C v každé větvi při rezonanci, vzhledem k proudu obvodem mimo rezonanci?",
      "o": [
        "Proud je stejný při všech frekvencích.",
        "Proud je vždy nulový i při konečném odporu R.",
        "Proud je při stejném napájecím napětí maximální.",
        "Proud je při stejném napájecím napětí minimální."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "096",
      "category": "Elektrické přístroje",
      "question": "K jištění 3f asynchronních motorů nakrátko (3f AM) byste jako vhodnou charakteristiku použitého jističe použili vypínací charakteristiku ……?",
      "answers": {
        "A": "Charakteristiku B určenou především pro běžné rozvody.",
        "B": "Charakteristiku C určenou pro velké záběrné proudy motorů.",
        "C": "Charakteristiku F určenou pro rychlé tavné pojistky.",
        "D": "Charakteristiku T určenou pro pomalé tavné pojistky."
      },
      "correctAnswer": "B",
      "explanation": "Přednáška uvádí charakteristiku C pro velké záběrné proudy (motory apod.) a D pro ještě větší záběrné proudy. Pro běžný motor je zde očekávanou volbou C; konkrétní návrh jištění závisí na parametrech motoru a rozběhu.",
      "sources": [
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 15
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 17
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj běžnou motorovou aplikaci s vyšším záběrným proudem podle přednášky.",
      "q": "K jištění 3f asynchronních motorů nakrátko (3f AM) byste jako vhodnou charakteristiku použitého jističe použili vypínací charakteristiku ……?",
      "o": [
        "Charakteristiku B určenou především pro běžné rozvody.",
        "Charakteristiku C určenou pro velké záběrné proudy motorů.",
        "Charakteristiku F určenou pro rychlé tavné pojistky.",
        "Charakteristiku T určenou pro pomalé tavné pojistky."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "097",
      "category": "Stejnosměrné obvody",
      "question": "Jak se mění odpor s rostoucí teplotou u měděných vodičů?",
      "answers": {
        "A": "Odpor nejprve klesá a potom zůstává konstantní.",
        "B": "Odpor zůstává konstantní.",
        "C": "Odpor se zvětšuje.",
        "D": "Odpor se zmenšuje."
      },
      "correctAnswer": "C",
      "explanation": "U kovů odpor s teplotou roste. Pro měď uvádí snímek 16 kladný teplotní součinitel odporu přibližně 0,004 K⁻¹.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak se mění odpor s rostoucí teplotou u měděných vodičů?",
      "o": [
        "Odpor nejprve klesá a potom zůstává konstantní.",
        "Odpor zůstává konstantní.",
        "Odpor se zvětšuje.",
        "Odpor se zmenšuje."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "098",
      "category": "Usměrňovače a měniče",
      "question": "Kterému typu a zapojení neřízeného usměrňovače s odporovou zátěží odpovídají zobrazené časové průběhy?",
      "answers": {
        "A": "Neřízený jednofázový uzlový (jednopulzní) usměrňovač.",
        "B": "Neřízený trojfázový uzlový (třípulzní) usměrňovač.",
        "C": "Neřízený jednofázový můstkový (dvoupulzní) usměrňovač.",
        "D": "Neřízený trojfázový můstkový (šestipulzní) usměrňovač."
      },
      "correctAnswer": "C",
      "explanation": "Neřízený jednofázový můstkový (dvoupulzní) usměrňovač. Obě půlperiody vstupního napětí jsou usměrněny; na výstupu jsou dva pulzy za periodu.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 35
        }
      ],
      "status": "resolved",
      "requiresImage": true,
      "unresolvedReason": null,
      "auditNote": null,
      "variant": true,
      "q": "Kterému typu a zapojení neřízeného usměrňovače s odporovou zátěží odpovídají zobrazené časové průběhy?",
      "o": [
        "Neřízený jednofázový uzlový (jednopulzní) usměrňovač.",
        "Neřízený trojfázový uzlový (třípulzní) usměrňovač.",
        "Neřízený jednofázový můstkový (dvoupulzní) usměrňovač.",
        "Neřízený trojfázový můstkový (šestipulzní) usměrňovač."
      ],
      "c": 2,
      "img": "img/zele/098.png",
      "answerImages": null
    },
    {
      "id": "099",
      "category": "Polovodičové součástky",
      "question": "Která značka odpovídá schématické značce usměrňovací diody?",
      "answers": {
        "A": "Možnost A",
        "B": "Možnost B",
        "C": "Možnost C",
        "D": "Možnost D"
      },
      "correctAnswer": "C",
      "explanation": "Trojúhelník směřující k přímé katodové čáře, bez dalších šipek. Snímek 9 ukazuje běžnou usměrňovací diodu. Ostatní možnosti jsou značky LED (snímek 12), Zenerovy diody (snímek 11) a fotodiody (snímek 13).",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 9
        }
      ],
      "status": "resolved",
      "requiresImage": true,
      "unresolvedReason": null,
      "auditNote": null,
      "variant": false,
      "q": "Která značka odpovídá schématické značce usměrňovací diody?",
      "o": [
        "Možnost A",
        "Možnost B",
        "Možnost C",
        "Možnost D"
      ],
      "c": 2,
      "img": null,
      "answerImages": {
        "A": "img/zele/099-A.png",
        "B": "img/zele/099-B.png",
        "C": "img/zele/099-C.png",
        "D": "img/zele/099-D.png"
      }
    },
    {
      "id": "100",
      "category": "Usměrňovače a měniče",
      "question": "Kterému typu a zapojení neřízeného usměrňovače s odporovou zátěží odpovídají zobrazené časové průběhy?",
      "answers": {
        "A": "Neřízený jednofázový uzlový (jednopulzní) usměrňovač.",
        "B": "Neřízený jednofázový můstkový (dvoupulzní) usměrňovač.",
        "C": "Neřízený trojfázový můstkový (šestipulzní) usměrňovač.",
        "D": "Neřízený trojfázový uzlový (třípulzní) usměrňovač."
      },
      "correctAnswer": "D",
      "explanation": "Neřízený trojfázový uzlový (třípulzní) usměrňovač. Výstupní průběh má tři pulzy za periodu. Postupně vedou diody D1, D2 a D3.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 37
        }
      ],
      "status": "resolved",
      "requiresImage": true,
      "unresolvedReason": null,
      "auditNote": null,
      "variant": true,
      "q": "Kterému typu a zapojení neřízeného usměrňovače s odporovou zátěží odpovídají zobrazené časové průběhy?",
      "o": [
        "Neřízený jednofázový uzlový (jednopulzní) usměrňovač.",
        "Neřízený jednofázový můstkový (dvoupulzní) usměrňovač.",
        "Neřízený trojfázový můstkový (šestipulzní) usměrňovač.",
        "Neřízený trojfázový uzlový (třípulzní) usměrňovač."
      ],
      "c": 3,
      "img": "img/zele/100.png",
      "answerImages": null
    },
    {
      "id": "101",
      "category": "Transformátory a magnetismus",
      "question": "Jak se vypočítá převod transformátoru K? ( U1N, I1N , N1.. jmenovité napětí; jmenovitý proud a počet závitů na primární straně U20, I2N , N2 .. napětí naprázdno; jmenovitý proud a počet závitů na sekundární straně )",
      "answers": {
        "A": "K = N₁/N₂ ≈ U₂₀/U₁N ≈ I₂N/I₁N.",
        "B": "K = N₂/N₁ ≈ U₁N/U₂₀ ≈ I₂N/I₁N.",
        "C": "K = N₁/N₂ ≈ U₁N/U₂₀ ≈ I₂N/I₁N.",
        "D": "K = N₁/N₂ ≈ U₁N/U₂₀ ≈ I₁N/I₂N."
      },
      "correctAnswer": "C",
      "explanation": "Snímek 17 uvádí K = N₁/N₂ = U_i1/U_i2 = U_i10/U_i20 ≈ U₁/U₂ ≈ I₂/I₁. Pro jmenovité primární napětí při chodu naprázdno a jmenovité proudy odpovídá uvedená kombinace přibližnému vztahu. Poměr proudů je obrácený proti poměru napětí.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 17
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj přibližné poměry napětí a proudů skutečného transformátoru.",
      "q": "Jak se vypočítá převod transformátoru K? ( U1N, I1N , N1.. jmenovité napětí; jmenovitý proud a počet závitů na primární straně U20, I2N , N2 .. napětí naprázdno; jmenovitý proud a počet závitů na sekundární straně )",
      "o": [
        "K = N₁/N₂ ≈ U₂₀/U₁N ≈ I₂N/I₁N.",
        "K = N₂/N₁ ≈ U₁N/U₂₀ ≈ I₂N/I₁N.",
        "K = N₁/N₂ ≈ U₁N/U₂₀ ≈ I₂N/I₁N.",
        "K = N₁/N₂ ≈ U₁N/U₂₀ ≈ I₁N/I₂N."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "102",
      "category": "Točivé elektrické stroje",
      "question": "Měnič kmitočtu se používá zpravidla k (ke)?",
      "answers": {
        "A": "K řízení otáček střídavých motorů změnou napájecího kmitočtu.",
        "B": "Ke skokové změně otáček přepínáním počtu pólových dvojic motoru.",
        "C": "K řízení otáček stejnosměrného motoru změnou napětí kotvy při stálém buzení.",
        "D": "K omezení záběrného proudu výhradně změnou napětí při stálém kmitočtu (princip softstartéru)."
      },
      "correctAnswer": "A",
      "explanation": "Měnič kmitočtu umožňuje měnit napájecí frekvenci a tím otáčky střídavých motorů; přednáška jej uvádí u synchronních i asynchronních motorů.",
      "sources": [
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 27
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 39
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 43
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 44
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Měnič kmitočtu se používá zpravidla k (ke)?",
      "o": [
        "K řízení otáček střídavých motorů změnou napájecího kmitočtu.",
        "Ke skokové změně otáček přepínáním počtu pólových dvojic motoru.",
        "K řízení otáček stejnosměrného motoru změnou napětí kotvy při stálém buzení.",
        "K omezení záběrného proudu výhradně změnou napětí při stálém kmitočtu (princip softstartéru)."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "103",
      "category": "Stejnosměrné obvody",
      "question": "Ohmovou nepřímou metodou můžeme ve stejnosměrném obvodu určit?",
      "answers": {
        "A": "Elektrický odpor spotřebiče ze změřeného napětí a proudu.",
        "B": "Indukčnost spotřebiče pouze ze změřeného stejnosměrného napětí.",
        "C": "Elektrickou kapacitu spotřebiče ze změřeného napětí a proudu.",
        "D": "Elektrický odpor spotřebiče pouze ze změřeného proudu bez znalosti napětí."
      },
      "correctAnswer": "A",
      "explanation": "Ohmova nepřímá metoda vychází z Ohmova zákona R = U/I: odpor se vypočítá z naměřeného napětí a proudu. Zapojení voltmetru a ampérmetru je na snímku 7.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 7
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Ohmovou nepřímou metodou můžeme ve stejnosměrném obvodu určit?",
      "o": [
        "Elektrický odpor spotřebiče ze změřeného napětí a proudu.",
        "Indukčnost spotřebiče pouze ze změřeného stejnosměrného napětí.",
        "Elektrickou kapacitu spotřebiče ze změřeného napětí a proudu.",
        "Elektrický odpor spotřebiče pouze ze změřeného proudu bez znalosti napětí."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "104",
      "category": "Stejnosměrné obvody",
      "question": "Jak je definován elektrický proud v pevných látkách?",
      "answers": {
        "A": "Uspořádaný pohyb volných elektronů v kovových vodičích.",
        "B": "Kmitání atomů krystalové mřížky bez usměrněného přenosu náboje.",
        "C": "Uspořádaný pohyb protonů v krystalové mřížce kovu.",
        "D": "Neuspořádaný tepelný pohyb volných elektronů."
      },
      "correctAnswer": "A",
      "explanation": "Snímek 4 popisuje elektrický proud v kovech jako uspořádaný pohyb volných elektronů. Snímek 6 odlišuje uspořádaný pohyb od chaotického tepelného pohybu. Odpověď je formulována pro kovové vodiče, které prezentace v této části řeší.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 4
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 6
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "V této otázce uvažuj kovové vodiče.",
      "q": "Jak je definován elektrický proud v pevných látkách?",
      "o": [
        "Uspořádaný pohyb volných elektronů v kovových vodičích.",
        "Kmitání atomů krystalové mřížky bez usměrněného přenosu náboje.",
        "Uspořádaný pohyb protonů v krystalové mřížce kovu.",
        "Neuspořádaný tepelný pohyb volných elektronů."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "105",
      "category": "Točivé elektrické stroje",
      "question": "Jak lze nejvýhodněji plynule řídit otáčky asynchronního motoru?",
      "answers": {
        "A": "Změnou skluzu pomocí odporů v obvodu vinuté kotvy.",
        "B": "Změnou napájecího napětí při konstantním kmitočtu.",
        "C": "Změnou napájecího kmitočtu pomocí měniče kmitočtu.",
        "D": "Přepínáním počtu pólových dvojic."
      },
      "correctAnswer": "C",
      "explanation": "Snímek 43 označuje změnu kmitočtu za efektivní, moderní a časté řešení. Změna skluzu pomocí odporů je ztrátová, změna napětí zastaralá a změna počtu pólových dvojic je pouze skoková.",
      "sources": [
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 30
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 43
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 44
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak lze nejvýhodněji plynule řídit otáčky asynchronního motoru?",
      "o": [
        "Změnou skluzu pomocí odporů v obvodu vinuté kotvy.",
        "Změnou napájecího napětí při konstantním kmitočtu.",
        "Změnou napájecího kmitočtu pomocí měniče kmitočtu.",
        "Přepínáním počtu pólových dvojic."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "106",
      "category": "Střídavé a trojfázové obvody",
      "question": "K výpočtu velikosti impedance el. spotřebiče nepřímou metodou (dosazením do Ohmova vztahu) musíme změřit u el. spotřebiče …..?",
      "answers": {
        "A": "Pouze činný výkon P a jalový výkon Q.",
        "B": "Efektivní hodnotu napětí U a frekvenci f.",
        "C": "Efektivní hodnotu napětí U na spotřebiči a efektivní hodnotu proudu I spotřebičem.",
        "D": "Pouze činný výkon P a frekvenci f."
      },
      "correctAnswer": "C",
      "explanation": "Velikost impedance je Z = U/I. Vztah vyplývá ze střídavých obvodových vztahů na snímcích 22 a 24; snímek 7 stanovuje použití efektivních hodnot.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 7
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 20
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 22
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 24
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj velikost impedance, nikoli její komplexní hodnotu.",
      "q": "K výpočtu velikosti impedance el. spotřebiče nepřímou metodou (dosazením do Ohmova vztahu) musíme změřit u el. spotřebiče …..?",
      "o": [
        "Pouze činný výkon P a jalový výkon Q.",
        "Efektivní hodnotu napětí U a frekvenci f.",
        "Efektivní hodnotu napětí U na spotřebiči a efektivní hodnotu proudu I spotřebičem.",
        "Pouze činný výkon P a frekvenci f."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "107",
      "category": "Stejnosměrné obvody",
      "question": "Jak je definován elektrický proud?",
      "answers": {
        "A": "Rozdíl elektrických potenciálů mezi dvěma body.",
        "B": "Uspořádaný tok elektrických nábojů; množství náboje, které proteče za jednotku času.",
        "C": "Neuspořádaný tepelný pohyb elektronů bez výsledného toku náboje.",
        "D": "Elektrická energie přeměněná za jednotku času."
      },
      "correctAnswer": "B",
      "explanation": "Podle snímku 5 je elektrický proud uspořádaný tok nábojů ve vodiči, I = ΔQ/Δt.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 5
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak je definován elektrický proud?",
      "o": [
        "Rozdíl elektrických potenciálů mezi dvěma body.",
        "Uspořádaný tok elektrických nábojů; množství náboje, které proteče za jednotku času.",
        "Neuspořádaný tepelný pohyb elektronů bez výsledného toku náboje.",
        "Elektrická energie přeměněná za jednotku času."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "108",
      "category": "Střídavé a trojfázové obvody",
      "question": "Perioda střídavé, periodické, harmonické veličiny je udávána zpravidla v ……..?",
      "answers": {
        "A": "V hertzech (Hz).",
        "B": "Ve stupních (°).",
        "C": "V sekundách (s).",
        "D": "V radiánech za sekundu (rad/s)."
      },
      "correctAnswer": "C",
      "explanation": "Perioda T je doba jednoho kmitu a ve vztahu f = 1/T je udávána v sekundách.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 5
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Perioda střídavé, periodické, harmonické veličiny je udávána zpravidla v ……..?",
      "o": [
        "V hertzech (Hz).",
        "Ve stupních (°).",
        "V sekundách (s).",
        "V radiánech za sekundu (rad/s)."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "109",
      "category": "Střídavé a trojfázové obvody",
      "question": "Střídavé perodické harmonické veličiny jsou popsány matematickými funkcemi ……?",
      "answers": {
        "A": "Lineárními funkcemi času.",
        "B": "Kvadratickými funkcemi času.",
        "C": "Goniometrickými funkcemi sinus a kosinus.",
        "D": "Logaritmickými funkcemi času."
      },
      "correctAnswer": "C",
      "explanation": "Přednáška vyjadřuje harmonický průběh sinusovou funkcí s počáteční fází. Kosinus je sinus posunutý o π/2.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 5
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 6
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 12
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Střídavé perodické harmonické veličiny jsou popsány matematickými funkcemi ……?",
      "o": [
        "Lineárními funkcemi času.",
        "Kvadratickými funkcemi času.",
        "Goniometrickými funkcemi sinus a kosinus.",
        "Logaritmickými funkcemi času."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "110",
      "category": "Stejnosměrné obvody",
      "question": "Co je to vodič?",
      "answers": {
        "A": "Materiál, jehož hlavní elektrickou vlastností je akumulace náboje bez vedení proudu.",
        "B": "Materiál umožňující průchod elektrického proudu.",
        "C": "Materiál, který za uvažovaných podmínek brání průchodu elektrického proudu.",
        "D": "Materiál, který musí být zdrojem elektrického napětí, aby mohl být součástí obvodu."
      },
      "correctAnswer": "B",
      "explanation": "Snímek 4 uvádí vodivé látky a mechanismy vedení proudu. Snímek 10 uvádí vedení jako část obvodu umožňující přenos elektrické energie mezi zdrojem a spotřebičem.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 4
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 10
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Co je to vodič?",
      "o": [
        "Materiál, jehož hlavní elektrickou vlastností je akumulace náboje bez vedení proudu.",
        "Materiál umožňující průchod elektrického proudu.",
        "Materiál, který za uvažovaných podmínek brání průchodu elektrického proudu.",
        "Materiál, který musí být zdrojem elektrického napětí, aby mohl být součástí obvodu."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "111",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jak je definována velikost činného výkonu obecného spotřebiče v obvodu střídavého harmonického proudu?",
      "answers": {
        "A": "P = U · I · cos φ",
        "B": "P = U · I",
        "C": "P = U · I · sin φ",
        "D": "P = U · I/ cos φ"
      },
      "correctAnswer": "A",
      "explanation": "Činný výkon obecného harmonického AC spotřebiče je střední hodnota okamžitého výkonu, rovná součinu efektivních hodnot napětí, proudu a účiníku.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak je definována velikost činného výkonu obecného spotřebiče v obvodu střídavého harmonického proudu?",
      "o": [
        "P = U · I · cos φ",
        "P = U · I",
        "P = U · I · sin φ",
        "P = U · I/ cos φ"
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "112",
      "category": "Střídavé a trojfázové obvody",
      "question": "Která z níže uvedených jednotek je jednotkou jalového výkonu indukčního charakteru?",
      "answers": {
        "A": "var (voltampér reaktanční)",
        "B": "VA (voltampér)",
        "C": "H (henry)",
        "D": "W (watt)"
      },
      "correctAnswer": "A",
      "explanation": "Jednotkou jalového výkonu je var. U ideální cívky je podle konvence přednášky Q = U · I.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 16
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 18
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Která z níže uvedených jednotek je jednotkou jalového výkonu indukčního charakteru?",
      "o": [
        "var (voltampér reaktanční)",
        "VA (voltampér)",
        "H (henry)",
        "W (watt)"
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "114",
      "category": "Točivé elektrické stroje",
      "question": "Jaké generátory se využívají pro výrobu elektřiny ve velkých elektrárnách?",
      "answers": {
        "A": "Stejnosměrné generátory (dynama).",
        "B": "Trojfázové asynchronní generátory s kotvou nakrátko.",
        "C": "Jednofázové střídavé komutátorové generátory.",
        "D": "Trojfázové synchronní generátory (alternátory)."
      },
      "correctAnswer": "D",
      "explanation": "Snímek 5 uvádí synchronní generátory pro parní a vodní elektrárny o výkonech přibližně 10–1000 MW. Snímek 23 rozlišuje turboalternátory s hladkým rotorem a hydroalternátory s vyniklými póly.",
      "sources": [
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 5
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 23
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jaké generátory se využívají pro výrobu elektřiny ve velkých elektrárnách?",
      "o": [
        "Stejnosměrné generátory (dynama).",
        "Trojfázové asynchronní generátory s kotvou nakrátko.",
        "Jednofázové střídavé komutátorové generátory.",
        "Trojfázové synchronní generátory (alternátory)."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "115",
      "category": "Střídavé a trojfázové obvody",
      "question": "Které tvrzení o velikosti kapacitní reaktance XC je pravdivé?",
      "answers": {
        "A": "Kapacitní reaktance roste s frekvencí i kapacitou (XC = ω · C).",
        "B": "Kapacitní reaktance je přímo úměrná frekvenci a nepřímo úměrná kapacitě (XC = ω/C).",
        "C": "Kapacitní reaktance je nepřímo úměrná frekvenci i kapacitě (XC = 1/(ω · C)).",
        "D": "Kapacitní reaktance je nezávislá na frekvenci a roste s kapacitou."
      },
      "correctAnswer": "C",
      "explanation": "Podle vztahu XC = 1/(ω · C), kde ω = 2πf, se kapacitní reaktance při rostoucí frekvenci nebo kapacitě zmenšuje.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 5
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 19
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Které tvrzení o velikosti kapacitní reaktance XC je pravdivé?",
      "o": [
        "Kapacitní reaktance roste s frekvencí i kapacitou (XC = ω · C).",
        "Kapacitní reaktance je přímo úměrná frekvenci a nepřímo úměrná kapacitě (XC = ω/C).",
        "Kapacitní reaktance je nepřímo úměrná frekvenci i kapacitě (XC = 1/(ω · C)).",
        "Kapacitní reaktance je nezávislá na frekvenci a roste s kapacitou."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "117",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jaká frekvence se používá ve veřejné distribuční síti?",
      "answers": {
        "A": "60 Hz",
        "B": "100 Hz",
        "C": "16,67 Hz",
        "D": "50 Hz"
      },
      "correctAnswer": "D",
      "explanation": "Snímek 5 uvádí, že v naší síti je f = 50 Hz.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 5
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj veřejnou distribuční síť v ČR.",
      "q": "Jaká frekvence se používá ve veřejné distribuční síti?",
      "o": [
        "60 Hz",
        "100 Hz",
        "16,67 Hz",
        "50 Hz"
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "118",
      "category": "Střídavé a trojfázové obvody",
      "question": "Platí-li pro linkové proudy v trojfázovém obvodu, že I1 + I2 + I3 = 0, může být spojení 3f zdroje s 3f spotřebičem minimálně ….. …?",
      "answers": {
        "A": "Čtyřmi pracovními vodiči včetně povinného N.",
        "B": "Třemi linkovými vodiči, bez nulového vodiče N.",
        "C": "Dvěma linkovými vodiči, bez nulového vodiče N.",
        "D": "Jedním linkovým vodičem a nulovým vodičem N."
      },
      "correctAnswer": "B",
      "explanation": "Je-li součet linkových proudů nulový, nulovým vodičem neteče proud; pro přenos mezi trojfázovým zdrojem a spotřebičem postačí tři linkové vodiče. Jde o pracovní vodiče, nikoli požadavky na ochranný vodič.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 36
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 37
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Počítej pouze pracovní vodiče trojfázového přívodu, nikoli PE.",
      "q": "Platí-li pro linkové proudy v trojfázovém obvodu, že I1 + I2 + I3 = 0, může být spojení 3f zdroje s 3f spotřebičem minimálně ….. …?",
      "o": [
        "Čtyřmi pracovními vodiči včetně povinného N.",
        "Třemi linkovými vodiči, bez nulového vodiče N.",
        "Dvěma linkovými vodiči, bez nulového vodiče N.",
        "Jedním linkovým vodičem a nulovým vodičem N."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "119",
      "category": "Transformátory a magnetismus",
      "question": "Co tvoří vazbu mezi primárním a sekundárním obvodem transformátoru?",
      "answers": {
        "A": "Společný časově proměnný magnetický tok procházející magnetickým obvodem.",
        "B": "Přímé galvanické spojení oddělených vinutí.",
        "C": "Elektrické pole mezi elektrodami kondenzátoru.",
        "D": "Mechanický pohyb rotoru mezi vinutími."
      },
      "correctAnswer": "A",
      "explanation": "Schéma na snímku 14 ukazuje společný magnetický tok v jádře, který váže primární a sekundární vinutí. Změna magnetického toku indukuje napětí podle Faradayova zákona.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 13
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 14
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Co tvoří vazbu mezi primárním a sekundárním obvodem transformátoru?",
      "o": [
        "Společný časově proměnný magnetický tok procházející magnetickým obvodem.",
        "Přímé galvanické spojení oddělených vinutí.",
        "Elektrické pole mezi elektrodami kondenzátoru.",
        "Mechanický pohyb rotoru mezi vinutími."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "120",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jaký obvod představuje veřejná distribuční síť? (vybrat typ elektrického obvodu)",
      "answers": {
        "A": "Dvoufázový obvod střídavého proudu.",
        "B": "Jednofázový obvod stejnosměrného proudu.",
        "C": "Trojvodičový obvod stejnosměrného proudu.",
        "D": "Trojfázový obvod střídavého proudu."
      },
      "correctAnswer": "D",
      "explanation": "Přednáška zobrazuje rozvodnou soustavu jako trojfázovou střídavou soustavu, z níž lze napájet i jednofázové odběry.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 40
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 41
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jaký obvod představuje veřejná distribuční síť? (vybrat typ elektrického obvodu)",
      "o": [
        "Dvoufázový obvod střídavého proudu.",
        "Jednofázový obvod stejnosměrného proudu.",
        "Trojvodičový obvod stejnosměrného proudu.",
        "Trojfázový obvod střídavého proudu."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "121",
      "category": "Elektrické přístroje",
      "question": "V sepnuté poloze je elektromagnetický stykač nn udržován silou?",
      "answers": {
        "A": "Elektrostatickou silou mezi hlavními kontakty.",
        "B": "Silou vratné pružiny působící ve směru sepnutí.",
        "C": "Elektromagnetickou silou vyvolanou proudem v ovládací cívce.",
        "D": "Tepelnou silou vyvolanou ohřevem bimetalové spouště."
      },
      "correctAnswer": "C",
      "explanation": "Napájená ovládací cívka vytváří elektromagnetickou sílu působící na kotvu stykače. Ta udržuje stykač v sepnuté poloze proti působení vratné pružiny.",
      "sources": [
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 27
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 28
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V sepnuté poloze je elektromagnetický stykač nn udržován silou?",
      "o": [
        "Elektrostatickou silou mezi hlavními kontakty.",
        "Silou vratné pružiny působící ve směru sepnutí.",
        "Elektromagnetickou silou vyvolanou proudem v ovládací cívce.",
        "Tepelnou silou vyvolanou ohřevem bimetalové spouště."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "122",
      "category": "Elektrické přístroje",
      "question": "Jističe jistí zpravidla před účinky?",
      "answers": {
        "A": "Nadproudů při zkratu nebo přetížení.",
        "B": "Přechodných přepětí a napěťových špiček.",
        "C": "Výhradně reziduálních proudů unikajících z obvodu.",
        "D": "Pouze elektrických oblouků při běžné velikosti proudu."
      },
      "correctAnswer": "A",
      "explanation": "Jistič chrání proti nadproudu při zkratu nebo přetížení. Obvykle má tepelnou bimetalovou a elektromagnetickou zkratovou spoušť.",
      "sources": [
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 11
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jističe jistí zpravidla před účinky?",
      "o": [
        "Nadproudů při zkratu nebo přetížení.",
        "Přechodných přepětí a napěťových špiček.",
        "Výhradně reziduálních proudů unikajících z obvodu.",
        "Pouze elektrických oblouků při běžné velikosti proudu."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "123",
      "category": "Rozvod elektrické energie",
      "question": "V třífázové soustavě nn typu TN-S má ochranný vodič PE následující funkci",
      "answers": {
        "A": "Spojuje neživé vodivé části spotřebičů s ochrannou soustavou a umožňuje působení ochrany při poruše izolace.",
        "B": "Slouží k vedení běžného pracovního proudu jednofázových spotřebičů místo N.",
        "C": "Přenáší jednu ze tří fází napájecí soustavy.",
        "D": "Slučuje funkce pracovního nulového vodiče a ochranného vodiče jako PEN."
      },
      "correctAnswer": "A",
      "explanation": "PE je podle snímku 36 ochranný vodič oddělený od N. Připojuje neživé části spotřebičů k ochranné soustavě. Snímek 47 vysvětluje požadavek na rychlé odpojení při průrazu izolace na neživou část.",
      "sources": [
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 36
        },
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 47
        },
        {
          "file": "07_Vyroba_a_rozvod.pdf",
          "slide": 52
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V třífázové soustavě nn typu TN-S má ochranný vodič PE následující funkci",
      "o": [
        "Spojuje neživé vodivé části spotřebičů s ochrannou soustavou a umožňuje působení ochrany při poruše izolace.",
        "Slouží k vedení běžného pracovního proudu jednofázových spotřebičů místo N.",
        "Přenáší jednu ze tří fází napájecí soustavy.",
        "Slučuje funkce pracovního nulového vodiče a ochranného vodiče jako PEN."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "124",
      "category": "Točivé elektrické stroje",
      "question": "Co je komutátor a k čemu slouží?",
      "answers": {
        "A": "Lamelová součást spolupracující s kartáči; u generátoru usměrňuje indukované napětí, u motoru mění směr proudu ve vodičích kotvy.",
        "B": "Soustava sběracích kroužků a kartáčů, která přenáší proud do vinutí bez přepínání směru proudu ve vodičích kotvy.",
        "C": "Feromagnetický obvod statoru, který vytváří a vede magnetický tok stroje.",
        "D": "Polovodičový usměrňovač, který elektronicky převádí střídavé napětí na stejnosměrné bez mechanických kontaktů."
      },
      "correctAnswer": "A",
      "explanation": "Podle snímků 8 a 9 komutátor s kartáči u generátoru mechanicky usměrňuje indukované střídavé napětí, zatímco u motoru přepíná směr proudu ve vodičích kotvy, přestože na kartáče je přiváděn stejnosměrný proud.",
      "sources": [
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 8
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 9
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Co je komutátor a k čemu slouží?",
      "o": [
        "Lamelová součást spolupracující s kartáči; u generátoru usměrňuje indukované napětí, u motoru mění směr proudu ve vodičích kotvy.",
        "Soustava sběracích kroužků a kartáčů, která přenáší proud do vinutí bez přepínání směru proudu ve vodičích kotvy.",
        "Feromagnetický obvod statoru, který vytváří a vede magnetický tok stroje.",
        "Polovodičový usměrňovač, který elektronicky převádí střídavé napětí na stejnosměrné bez mechanických kontaktů."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "125",
      "category": "Usměrňovače a měniče",
      "question": "Kterému typu a zapojení neřízeného usměrňovače s odporovou zátěží odpovídají zobrazené časové průběhy?",
      "answers": {
        "A": "Neřízený trojfázový můstkový (šestipulzní) usměrňovač.",
        "B": "Neřízený jednofázový uzlový (jednopulzní) usměrňovač.",
        "C": "Neřízený jednofázový můstkový (dvoupulzní) usměrňovač.",
        "D": "Neřízený trojfázový uzlový (třípulzní) usměrňovač."
      },
      "correctAnswer": "A",
      "explanation": "Neřízený trojfázový můstkový (šestipulzní) usměrňovač. Výstupní napětí má šest pulzů za periodu; současně vedou vždy dvě diody.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 38
        }
      ],
      "status": "resolved",
      "requiresImage": true,
      "unresolvedReason": null,
      "auditNote": null,
      "variant": true,
      "q": "Kterému typu a zapojení neřízeného usměrňovače s odporovou zátěží odpovídají zobrazené časové průběhy?",
      "o": [
        "Neřízený trojfázový můstkový (šestipulzní) usměrňovač.",
        "Neřízený jednofázový uzlový (jednopulzní) usměrňovač.",
        "Neřízený jednofázový můstkový (dvoupulzní) usměrňovač.",
        "Neřízený trojfázový uzlový (třípulzní) usměrňovač."
      ],
      "c": 0,
      "img": "img/zele/125.png",
      "answerImages": null
    },
    {
      "id": "126",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jakými se projeví činný výkon u ideální cívky (induktoru) ve střídavém obvodu?",
      "answers": {
        "A": "Činný výkon je polovinou zdánlivého výkonu.",
        "B": "Činný výkon je nulový.",
        "C": "Činný výkon je roven −U · I.",
        "D": "Činný výkon je roven U · I."
      },
      "correctAnswer": "B",
      "explanation": "Na ideální cívce je φ = 90°, cos φ = 0, a tedy P = 0. Energie magnetického pole se periodicky vrací do zdroje.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 18
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jakými se projeví činný výkon u ideální cívky (induktoru) ve střídavém obvodu?",
      "o": [
        "Činný výkon je polovinou zdánlivého výkonu.",
        "Činný výkon je nulový.",
        "Činný výkon je roven −U · I.",
        "Činný výkon je roven U · I."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "127",
      "category": "Usměrňovače a měniče",
      "question": "Které z uvedených zapojení usměrňovačů se nejčastěji používá v silnoproudé elektronice?",
      "answers": {
        "A": "Trojfázový můstkový (6-pulzní) usměrňovač.",
        "B": "Jednofázový uzlový (1-pulzní) usměrňovač.",
        "C": "Jednofázový můstkový (2-pulzní) usměrňovač.",
        "D": "Trojfázový uzlový (3-pulzní) usměrňovač."
      },
      "correctAnswer": "A",
      "explanation": "Přednáška uvádí šestipulzní trojfázové usměrňovače jako výkonové DC zdroje a součást měničů frekvence; dvoupulzní jednofázové zejména pro napájení elektronických přístrojů a uzlová zapojení jen zřídka. Jde o očekávanou volbu mezi uvedenými základními zapojeními, nikoli o statistiku všech aplikací.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 39
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Které z uvedených zapojení usměrňovačů se nejčastěji používá v silnoproudé elektronice?",
      "o": [
        "Trojfázový můstkový (6-pulzní) usměrňovač.",
        "Jednofázový uzlový (1-pulzní) usměrňovač.",
        "Jednofázový můstkový (2-pulzní) usměrňovač.",
        "Trojfázový uzlový (3-pulzní) usměrňovač."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "128",
      "category": "Transformátory a magnetismus",
      "question": "U transformátorů velmi velkých výkonů je poměr napětí primárního k sekundárnímu U1 / U2 v přímém poměru k (ke)?",
      "answers": {
        "A": "K součinu počtů závitů N₁·N₂.",
        "B": "K poměru počtů závitů N₁/N₂.",
        "C": "Ke čtverci poměru počtů závitů (N₁/N₂)².",
        "D": "K převrácenému poměru počtů závitů N₂/N₁."
      },
      "correctAnswer": "B",
      "explanation": "Ze snímku 17 vyplývá U₁/U₂ ≈ N₁/N₂. U skutečného transformátoru při zatížení jde o přibližnou rovnost.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 17
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "U transformátorů velmi velkých výkonů je poměr napětí primárního k sekundárnímu U1 / U2 v přímém poměru k (ke)?",
      "o": [
        "K součinu počtů závitů N₁·N₂.",
        "K poměru počtů závitů N₁/N₂.",
        "Ke čtverci poměru počtů závitů (N₁/N₂)².",
        "K převrácenému poměru počtů závitů N₂/N₁."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "129",
      "category": "Transformátory a magnetismus",
      "question": "Jakou velikost má impedance nakrátko výkonového transformátoru ve stavu nakrátko? (vybrat velikost hodnoty z uvedených možností)",
      "answers": {
        "A": "Nekonečně velkou.",
        "B": "Přibližně stejnou jako U₁n/I₁n.",
        "C": "Mnohonásobně větší než U₁n/I₁n.",
        "D": "Malou ve srovnání s impedancí odpovídající jmenovitému napětí a proudu U₁n/I₁n."
      },
      "correctAnswer": "D",
      "explanation": "Snímek 25 uvádí, že při měření nakrátko postačí snížené napětí U₁k k dosažení I₁n. Z poměru napětí a proudu plyne Z_k = U₁k/I₁n, tedy Z_k je malá proti U₁n/I₁n; její konkrétní číselná hodnota závisí na transformátoru.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 25
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Porovnej impedanci nakrátko s poměrem jmenovitého primárního napětí a proudu.",
      "q": "Jakou velikost má impedance nakrátko výkonového transformátoru ve stavu nakrátko? (vybrat velikost hodnoty z uvedených možností)",
      "o": [
        "Nekonečně velkou.",
        "Přibližně stejnou jako U₁n/I₁n.",
        "Mnohonásobně větší než U₁n/I₁n.",
        "Malou ve srovnání s impedancí odpovídající jmenovitému napětí a proudu U₁n/I₁n."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "130",
      "category": "Točivé elektrické stroje",
      "question": "Jakých nejvyšších otáček může (limitně) dosáhnout asynchronní motor při kmitočtu 50 Hz?",
      "answers": {
        "A": "1 000 ot/min.",
        "B": "3 000 ot/min (mezní synchronní otáčky).",
        "C": "1 500 ot/min.",
        "D": "6 000 ot/min."
      },
      "correctAnswer": "B",
      "explanation": "Podle snímku 35 platí nₛ = 60·f/p. Nejvyšší synchronní otáčky při f = 50 Hz a jedné pólové dvojici (p = 1) jsou 3 000 ot/min. V motorickém režimu jsou skutečné otáčky n = nₛ·(1 − s) kvůli kladnému skluzu nižší.",
      "sources": [
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 30
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 35
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jakých nejvyšších otáček může (limitně) dosáhnout asynchronní motor při kmitočtu 50 Hz?",
      "o": [
        "1 000 ot/min.",
        "3 000 ot/min (mezní synchronní otáčky).",
        "1 500 ot/min.",
        "6 000 ot/min."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "131",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jakou práci vykoná elektrický výkon stejnosměrného proudu v čistě odporovém spotřebiči za určitou dobu?",
      "answers": {
        "A": "W = U · I² · t",
        "B": "W = R · I · t²",
        "C": "W = P/t = U · I/t",
        "D": "W = P · t = U · I · t = R · I² · t"
      },
      "correctAnswer": "D",
      "explanation": "Snímek 8 udává práci stejnosměrného proudu v rezistoru jako W = R · I² · T. Z výkonového vztahu P = U · I = R · I² vyplývá W = P · t pro konstantní výkon.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 8
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 17
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jakou práci vykoná elektrický výkon stejnosměrného proudu v čistě odporovém spotřebiči za určitou dobu?",
      "o": [
        "W = U · I² · t",
        "W = R · I · t²",
        "W = P/t = U · I/t",
        "W = P · t = U · I · t = R · I² · t"
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "132",
      "category": "Usměrňovače a měniče",
      "question": "Použitím filtračního kondenzátoru na výstupu usměrňovače se střední hodnota napětí U2AV vzhledem k hodnotě před filtrací ……?",
      "answers": {
        "A": "Sníží se přibližně na polovinu.",
        "B": "Zůstane beze změny.",
        "C": "Sníží se na nulu.",
        "D": "Zvýší se; při malém zvlnění se u jednofázového zapojení blíží amplitudě vstupního napětí."
      },
      "correctAnswer": "D",
      "explanation": "Při srovnatelném vstupním napětí a odporové zátěži se filtrační kondenzátor nabíjí v okolí maxima a vybíjí mezi pulzy. Snímky 33–36 ukazují zvýšení střední hodnoty; při velké kapacitě a malém odběru se u jednofázového usměrňovače blíží √2 · U.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 33
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 34
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 35
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 36
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Porovnej jednofázový neřízený usměrňovač před a po filtraci při stejné odporové zátěži a vstupním napětí.",
      "q": "Použitím filtračního kondenzátoru na výstupu usměrňovače se střední hodnota napětí U2AV vzhledem k hodnotě před filtrací ……?",
      "o": [
        "Sníží se přibližně na polovinu.",
        "Zůstane beze změny.",
        "Sníží se na nulu.",
        "Zvýší se; při malém zvlnění se u jednofázového zapojení blíží amplitudě vstupního napětí."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "133",
      "category": "Střídavé a trojfázové obvody",
      "question": "Efektivní hodnota střídavé harmonické veličiny, např. elektrického proudu, je určena vztahem ………?",
      "answers": {
        "A": "I = I_m/2",
        "B": "I = I_m/√2",
        "C": "I = √2 · I_m",
        "D": "I = 2 · I_m/π"
      },
      "correctAnswer": "B",
      "explanation": "Efektivní hodnota harmonického proudu je kvadratický průměr a rovná se amplitudě dělené odmocninou ze dvou.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 8
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Efektivní hodnota střídavé harmonické veličiny, např. elektrického proudu, je určena vztahem ………?",
      "o": [
        "I = I_m/2",
        "I = I_m/√2",
        "I = √2 · I_m",
        "I = 2 · I_m/π"
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "134",
      "category": "Polovodičové součástky",
      "question": "Jak vznikne polovodič typu P?",
      "answers": {
        "A": "Přidáním pětimocného donoru do čtyřmocného polovodiče.",
        "B": "Pouze zahřátím vlastního polovodiče bez příměsí.",
        "C": "Přidáním trojmocného akceptoru (např. bóru) do čtyřmocného polovodiče, čímž vznikají díry.",
        "D": "Připojením kladného napětí na vlastní polovodič bez příměsí."
      },
      "correctAnswer": "C",
      "explanation": "Podle snímku 5 vzniká polovodič P přidáním trojmocné akceptorové příměsi do čtyřmocného polovodiče, například křemíku. Vznikají díry.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 4
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 5
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak vznikne polovodič typu P?",
      "o": [
        "Přidáním pětimocného donoru do čtyřmocného polovodiče.",
        "Pouze zahřátím vlastního polovodiče bez příměsí.",
        "Přidáním trojmocného akceptoru (např. bóru) do čtyřmocného polovodiče, čímž vznikají díry.",
        "Připojením kladného napětí na vlastní polovodič bez příměsí."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "135",
      "category": "Transformátory a magnetismus",
      "question": "U transformátorů velmi velkých výkonů je poměr proudů vinutí primárního k sekundárnímu I1 / I2 v přímém poměru k (ke)?",
      "answers": {
        "A": "K poměru počtů závitů N₁/N₂.",
        "B": "K poměru počtů závitů N₂/N₁.",
        "C": "K součinu počtů závitů N₁·N₂.",
        "D": "Ke čtverci poměru počtů závitů (N₂/N₁)²."
      },
      "correctAnswer": "B",
      "explanation": "Podle snímku 17 platí K = N₁/N₂ ≈ I₂/I₁. Obrácením vztahu dostaneme I₁/I₂ ≈ N₂/N₁.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 17
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "U transformátorů velmi velkých výkonů je poměr proudů vinutí primárního k sekundárnímu I1 / I2 v přímém poměru k (ke)?",
      "o": [
        "K poměru počtů závitů N₁/N₂.",
        "K poměru počtů závitů N₂/N₁.",
        "K součinu počtů závitů N₁·N₂.",
        "Ke čtverci poměru počtů závitů (N₂/N₁)²."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "136",
      "category": "Točivé elektrické stroje",
      "question": "Který z následujících elektrických strojů využívá točivého magnetického pole?",
      "answers": {
        "A": "Stejnosměrný přídržný elektromagnet.",
        "B": "Stejnosměrný komutátorový motor s permanentními magnety statoru.",
        "C": "Trojfázový asynchronní motor.",
        "D": "Jednofázový síťový transformátor."
      },
      "correctAnswer": "C",
      "explanation": "Snímky 29 a 30 popisují princip asynchronního motoru: točivé magnetické pole indukuje napětí a proud v kotvě nakrátko a vzniklá síla roztáčí rotor. Také synchronní motory využívají točivé pole, proto nejsou nabídnuty jako nesprávná možnost.",
      "sources": [
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 26
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 29
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 30
        },
        {
          "file": "05_Tocive_stroje.pptx",
          "slide": 14
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Který z následujících elektrických strojů využívá točivého magnetického pole?",
      "o": [
        "Stejnosměrný přídržný elektromagnet.",
        "Stejnosměrný komutátorový motor s permanentními magnety statoru.",
        "Trojfázový asynchronní motor.",
        "Jednofázový síťový transformátor."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "137",
      "category": "Elektrické přístroje",
      "question": "Proudy provozní, nejvýše však jmenovité, můžeme zpravidla bezpečně vypnout?",
      "answers": {
        "A": "Pouze odpojovačem, který je určen k odpojování obvodu bez proudu.",
        "B": "Výhradně proudovým chráničem při vzniku reziduálního proudu.",
        "C": "Pouze tavnou pojistkou přetavením jejího tavného prvku.",
        "D": "Vypínačem nebo odpínačem dimenzovaným na příslušný provozní proud."
      },
      "correctAnswer": "D",
      "explanation": "Podle snímku 9 je odpínač určen pro vypínání provozních proudů, nikoli zkratů, a vypínač pro vypínání jmenovitého proudu. Odpojovač slouží k odpojení obvodu bez proudu. Také vhodně dimenzovaný jistič lze použít k občasnému vypínání, není však mezi možnostmi uveden jako samostatná alternativa.",
      "sources": [
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 9
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 11
        },
        {
          "file": "03_Elektricke_pristroje.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Proudy provozní, nejvýše však jmenovité, můžeme zpravidla bezpečně vypnout?",
      "o": [
        "Pouze odpojovačem, který je určen k odpojování obvodu bez proudu.",
        "Výhradně proudovým chráničem při vzniku reziduálního proudu.",
        "Pouze tavnou pojistkou přetavením jejího tavného prvku.",
        "Vypínačem nebo odpínačem dimenzovaným na příslušný provozní proud."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "138",
      "category": "Střídavé a trojfázové obvody",
      "question": "V obvodě střídavého harmonického proudu je na ideálním kondenzátoru (kapacitoru) fázový posuv proudu vůči napětí:",
      "answers": {
        "A": "Proud se zpožďuje za napětím o 90°.",
        "B": "Proud a napětí jsou ve fázi.",
        "C": "Proud předbíhá napětí o 90° (π/2).",
        "D": "Proud a napětí jsou v protifázi (180°)."
      },
      "correctAnswer": "C",
      "explanation": "Fázorový diagram ukazuje proud před napětím. Přednáška používá konvenci φ = ψ_u − ψ_i, takže pro kondenzátor je φ = −90°.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 19
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V obvodě střídavého harmonického proudu je na ideálním kondenzátoru (kapacitoru) fázový posuv proudu vůči napětí:",
      "o": [
        "Proud se zpožďuje za napětím o 90°.",
        "Proud a napětí jsou ve fázi.",
        "Proud předbíhá napětí o 90° (π/2).",
        "Proud a napětí jsou v protifázi (180°)."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "139",
      "category": "Stejnosměrné obvody",
      "question": "Jak se nazývá vodivost v látkách pevného skupenství?",
      "answers": {
        "A": "Iontová vodivost způsobená pohybem iontů jako v elektrolytu.",
        "B": "Vodivost založená na pohybu protonů v kovové mřížce.",
        "C": "Vodivost založená výhradně na neuspořádaném tepelném pohybu elektronů.",
        "D": "Elektronová vodivost (u kovových vodičů)."
      },
      "correctAnswer": "D",
      "explanation": "Snímek 4 označuje vodivost v kovech jako elektronovou. Toto označení se vztahuje na kovové vodiče, nikoliv bez výjimky na všechny pevné látky.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 4
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "V této otázce uvažuj kovové vodiče.",
      "q": "Jak se nazývá vodivost v látkách pevného skupenství?",
      "o": [
        "Iontová vodivost způsobená pohybem iontů jako v elektrolytu.",
        "Vodivost založená na pohybu protonů v kovové mřížce.",
        "Vodivost založená výhradně na neuspořádaném tepelném pohybu elektronů.",
        "Elektronová vodivost (u kovových vodičů)."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "140",
      "category": "Střídavé a trojfázové obvody",
      "question": "Jakou mezinárodní písmennou zkratkou se označuje stejnosměrný proud?",
      "answers": {
        "A": "AV (average value)",
        "B": "DC (direct current)",
        "C": "AC (alternating current)",
        "D": "RMS (root mean square)"
      },
      "correctAnswer": "B",
      "explanation": "Prezentace uvádí stejnosměrný proud jako direct current (DC).",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 3
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jakou mezinárodní písmennou zkratkou se označuje stejnosměrný proud?",
      "o": [
        "AV (average value)",
        "DC (direct current)",
        "AC (alternating current)",
        "RMS (root mean square)"
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "141",
      "category": "Transformátory a magnetismus",
      "question": "Při chodu transformátoru nakrátko jsou jeho výkonové ztráty dány ΔPk především – viz. vztah níže?",
      "answers": {
        "A": "Joulovými ztrátami v odporech vinutí (ztrátami v mědi): ΔP_Cu,n = R₁·I₁n² + R₂·I₂n².",
        "B": "Výhradně ztrátami vířivými proudy v jádře.",
        "C": "Výhradně hysterezními ztrátami v jádře.",
        "D": "Výkonem dodaným do připojeného spotřebiče."
      },
      "correctAnswer": "A",
      "explanation": "Podle snímku 25 při zkoušce nakrátko při sníženém napětí platí P_k ≈ ΔP_Cu; ztráty v magnetickém obvodu jsou oproti ztrátám ve vinutí zanedbatelné. Uvedený vztah odpovídá jmenovitým proudům.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 25
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj zkoušku nakrátko při sníženém napětí a jmenovitých proudech.",
      "q": "Při chodu transformátoru nakrátko jsou jeho výkonové ztráty dány ΔPk především – viz. vztah níže?",
      "o": [
        "Joulovými ztrátami v odporech vinutí (ztrátami v mědi): ΔP_Cu,n = R₁·I₁n² + R₂·I₂n².",
        "Výhradně ztrátami vířivými proudy v jádře.",
        "Výhradně hysterezními ztrátami v jádře.",
        "Výkonem dodaným do připojeného spotřebiče."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "142",
      "category": "Polovodičové součástky",
      "question": "Na čem závisí elektrická vodivost pevné látky?",
      "answers": {
        "A": "Na druhu materiálu, teplotě a u polovodičů také na příměsích.",
        "B": "Pouze na délce a průřezu vzorku, nikoli na jeho materiálu.",
        "C": "Pouze na přiloženém napětí, nezávisle na teplotě a složení.",
        "D": "Výhradně na počtu jader atomů, bez ohledu na volné nosiče náboje."
      },
      "correctAnswer": "A",
      "explanation": "Prezentace rozlišuje materiály podle rezistivity a popisuje změny vodivosti polovodičů s teplotou a příměsemi. První přednáška uvádí teplotní závislost odporu kovů. Geometrie vzorku ovlivňuje jeho odpor, nikoli měrnou vodivost materiálu.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 3
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 4
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 5
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 6
        },
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Uvažuj měrnou elektrickou vodivost materiálu, nikoli vodivost celého vzorku.",
      "q": "Na čem závisí elektrická vodivost pevné látky?",
      "o": [
        "Na druhu materiálu, teplotě a u polovodičů také na příměsích.",
        "Pouze na délce a průřezu vzorku, nikoli na jeho materiálu.",
        "Pouze na přiloženém napětí, nezávisle na teplotě a složení.",
        "Výhradně na počtu jader atomů, bez ohledu na volné nosiče náboje."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "143",
      "category": "Střídavé a trojfázové obvody",
      "question": "Uveďte, jaká je velikost celkového proudu sériovým obvodem s ideálními prvky R, L, C při rezonanci, vzhledem k proudu obvodem mimo rezonanci?",
      "answers": {
        "A": "Proud je při stejném napájecím napětí minimální.",
        "B": "Proud je stejný při všech frekvencích.",
        "C": "Proud je při stejném napájecím napětí maximální.",
        "D": "Proud je vždy nulový."
      },
      "correctAnswer": "C",
      "explanation": "Při sériové rezonanci se reaktance vyruší a impedance Z = R dosahuje minima. Při konstantním napájecím napětí proto proud dosahuje maxima.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 22
        },
        {
          "file": "02_AC_obvody.pdf",
          "slide": 27
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": "Porovnávej při stejném efektivním napájecím napětí.",
      "q": "Uveďte, jaká je velikost celkového proudu sériovým obvodem s ideálními prvky R, L, C při rezonanci, vzhledem k proudu obvodem mimo rezonanci?",
      "o": [
        "Proud je při stejném napájecím napětí minimální.",
        "Proud je stejný při všech frekvencích.",
        "Proud je při stejném napájecím napětí maximální.",
        "Proud je vždy nulový."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "144",
      "category": "Transformátory a magnetismus",
      "question": "Kolik vinutí má nejčastěji jednofázový transformátor?",
      "answers": {
        "A": "Tři samostatná fázová vinutí.",
        "B": "Šest vinutí: tři primární a tři sekundární.",
        "C": "Jedno společné vinutí bez odděleného sekundáru.",
        "D": "Dvě vinutí: primární a sekundární."
      },
      "correctAnswer": "D",
      "explanation": "Základní jednofázový transformátor na snímcích 14 a 21 má primární a sekundární vinutí; snímek 15 připouští i více sekundárních vinutí.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 14
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 15
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 21
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Kolik vinutí má nejčastěji jednofázový transformátor?",
      "o": [
        "Tři samostatná fázová vinutí.",
        "Šest vinutí: tři primární a tři sekundární.",
        "Jedno společné vinutí bez odděleného sekundáru.",
        "Dvě vinutí: primární a sekundární."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "145",
      "category": "Transformátory a magnetismus",
      "question": "Ampérovo pravidlo pravé ruky udává vztah mezi:",
      "answers": {
        "A": "Směrem magnetických siločar a směrem mechanické síly působící na vodič s proudem.",
        "B": "Směrem elektrického proudu a směrem elektrického pole v kondenzátoru.",
        "C": "Směrem elektrického proudu a směrem magnetických siločar kolem vodiče nebo cívky.",
        "D": "Směrem pohybu vodiče a směrem indukovaného proudu při protínání siločar."
      },
      "correctAnswer": "C",
      "explanation": "Podle snímku 4 palec pravé ruky ukazuje u přímého vodiče směr proudu a prsty směr siločar; u cívky prsty ukazují směr proudu v závitech a palec směr siločar. Pravidlo levé ruky a Flemingovo pravidlo pravé ruky řeší odlišné situace.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 4
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 11
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 12
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Ampérovo pravidlo pravé ruky udává vztah mezi:",
      "o": [
        "Směrem magnetických siločar a směrem mechanické síly působící na vodič s proudem.",
        "Směrem elektrického proudu a směrem elektrického pole v kondenzátoru.",
        "Směrem elektrického proudu a směrem magnetických siločar kolem vodiče nebo cívky.",
        "Směrem pohybu vodiče a směrem indukovaného proudu při protínání siločar."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "146",
      "category": "Polovodičové součástky",
      "question": "Jak vznikne polovodič typu N?",
      "answers": {
        "A": "Přidáním trojmocného akceptoru (např. bóru) do křemíku.",
        "B": "Přidáním pětimocného donoru (např. fosforu) do čtyřmocného polovodiče, čímž vznikají volné elektrony.",
        "C": "Připojením záporného napětí na vlastní polovodič.",
        "D": "Odstraněním všech příměsí z křemíku."
      },
      "correctAnswer": "B",
      "explanation": "Snímek 5 uvádí pětimocné donorové příměsi, například fosfor, antimon a arsen. Přebytečný valenční elektron umožňuje elektronovou vodivost typu N.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 4
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 5
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jak vznikne polovodič typu N?",
      "o": [
        "Přidáním trojmocného akceptoru (např. bóru) do křemíku.",
        "Přidáním pětimocného donoru (např. fosforu) do čtyřmocného polovodiče, čímž vznikají volné elektrony.",
        "Připojením záporného napětí na vlastní polovodič.",
        "Odstraněním všech příměsí z křemíku."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "147",
      "category": "Střídavé a trojfázové obvody",
      "question": "V obvodě střídavého harmonického proudu je na ideální civce (induktoru) fázový posuv proudu vůči napětí:",
      "answers": {
        "A": "Proud předbíhá napětí o 90°.",
        "B": "Proud a napětí jsou v protifázi (180°).",
        "C": "Proud se zpožďuje za napětím o 90° (π/2).",
        "D": "Proud a napětí jsou ve fázi."
      },
      "correctAnswer": "C",
      "explanation": "Fázorový diagram ukazuje napětí před proudem. Při konvenci φ = ψ_u − ψ_i používané v přednášce je φ = +90°.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 18
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V obvodě střídavého harmonického proudu je na ideální civce (induktoru) fázový posuv proudu vůči napětí:",
      "o": [
        "Proud předbíhá napětí o 90°.",
        "Proud a napětí jsou v protifázi (180°).",
        "Proud se zpožďuje za napětím o 90° (π/2).",
        "Proud a napětí jsou ve fázi."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "148",
      "category": "Stejnosměrné obvody",
      "question": "Který z uvedených vzorců použijete pro výpočet elektrického odporu? (l ... délka vodiče ρ ... rezistivita vodiče (měrný odpor) S -- průřez vodiče)",
      "answers": {
        "A": "R = ρ · l · S.",
        "B": "R = ρ · S/l.",
        "C": "R = ρ · l/S.",
        "D": "R = l/(ρ · S)."
      },
      "correctAnswer": "C",
      "explanation": "Snímek 16 uvádí vztah pro odpor vodiče R = ρ · l/S, kde ρ je rezistivita, l délka a S plocha průřezu.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Který z uvedených vzorců použijete pro výpočet elektrického odporu? (l ... délka vodiče ρ ... rezistivita vodiče (měrný odpor) S -- průřez vodiče)",
      "o": [
        "R = ρ · l · S.",
        "R = ρ · S/l.",
        "R = ρ · l/S.",
        "R = l/(ρ · S)."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "149",
      "category": "Polovodičové součástky",
      "question": "Polovodičová usměrňovací dioda má …….?",
      "answers": {
        "A": "Dva PN přechody a tři elektrody.",
        "B": "Tři PN přechody a řídicí elektrodu.",
        "C": "Pět polovodičových vrstev a obousměrnou spínací charakteristiku.",
        "D": "Jeden PN přechod a dvě elektrody, anodu a katodu."
      },
      "correctAnswer": "D",
      "explanation": "Přednáška na snímku 9 popisuje usměrňovací diodu jako součástku s jedním PN přechodem a označuje její elektrody jako anodu a katodu.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 9
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 16
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 24
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 26
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Polovodičová usměrňovací dioda má …….?",
      "o": [
        "Dva PN přechody a tři elektrody.",
        "Tři PN přechody a řídicí elektrodu.",
        "Pět polovodičových vrstev a obousměrnou spínací charakteristiku.",
        "Jeden PN přechod a dvě elektrody, anodu a katodu."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "150",
      "category": "Střídavé a trojfázové obvody",
      "question": "Uveďte, která kombinace vztahů pro výpočet jednofázového činného výkonu střídavého harmonického proudu je správná?",
      "answers": {
        "A": "P = U · I = S bez ohledu na φ",
        "B": "P = U · I · sin φ = S · sin φ",
        "C": "P = U · I · cos φ = S · cos φ",
        "D": "P = U · I/cos φ = S/cos φ"
      },
      "correctAnswer": "C",
      "explanation": "Pro jednofázový harmonický obvod je S = U · I a P = U · I · cos φ, proto P = S · cos φ.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Uveďte, která kombinace vztahů pro výpočet jednofázového činného výkonu střídavého harmonického proudu je správná?",
      "o": [
        "P = U · I = S bez ohledu na φ",
        "P = U · I · sin φ = S · sin φ",
        "P = U · I · cos φ = S · cos φ",
        "P = U · I/cos φ = S/cos φ"
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "151",
      "category": "Transformátory a magnetismus",
      "question": "Kolik vinutí má nejčastěji trojfázový transformátor?",
      "answers": {
        "A": "Tři vinutí: pouze jedno na každou fázi.",
        "B": "Dvě vinutí: jedno primární a jedno sekundární.",
        "C": "Šest fázových vinutí: tři primární a tři sekundární.",
        "D": "Devět vinutí: tři primární a šest sekundárních."
      },
      "correctAnswer": "C",
      "explanation": "Schéma základního trojfázového transformátoru na snímku 30 (Yy0) znázorňuje tři primární a tři sekundární fázová vinutí. Snímek 27 ukazuje jejich konstrukční uspořádání.",
      "sources": [
        {
          "file": "04_Transformatory.pdf",
          "slide": 27
        },
        {
          "file": "04_Transformatory.pdf",
          "slide": 30
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Kolik vinutí má nejčastěji trojfázový transformátor?",
      "o": [
        "Tři vinutí: pouze jedno na každou fázi.",
        "Dvě vinutí: jedno primární a jedno sekundární.",
        "Šest fázových vinutí: tři primární a tři sekundární.",
        "Devět vinutí: tři primární a šest sekundárních."
      ],
      "c": 2,
      "img": null,
      "answerImages": null
    },
    {
      "id": "152",
      "category": "Stejnosměrné obvody",
      "question": "Který ze zákonů vyjadřuje vztah mezi odporem, napětím a proudem?",
      "answers": {
        "A": "Druhý Kirchhoffův zákon.",
        "B": "První Kirchhoffův zákon.",
        "C": "Zákon pro výpočet odporu z rezistivity a geometrie vodiče.",
        "D": "Ohmův zákon."
      },
      "correctAnswer": "D",
      "explanation": "Ohmův zákon spojuje napětí, proud a odpor vztahy U = R · I, I = U/R a R = U/I.",
      "sources": [
        {
          "file": "01_Zaklady_DC_obvody.pdf",
          "slide": 7
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Který ze zákonů vyjadřuje vztah mezi odporem, napětím a proudem?",
      "o": [
        "Druhý Kirchhoffův zákon.",
        "První Kirchhoffův zákon.",
        "Zákon pro výpočet odporu z rezistivity a geometrie vodiče.",
        "Ohmův zákon."
      ],
      "c": 3,
      "img": null,
      "answerImages": null
    },
    {
      "id": "153",
      "category": "Střídavé a trojfázové obvody",
      "question": "V jakém poměru je činný a jalový výkon na ideální cívce (induktoru) v obvodu harmonického proudu?",
      "answers": {
        "A": "P = 0, Q = U · I",
        "B": "P = U · I, Q = 0",
        "C": "P = Q = U · I/2",
        "D": "P = 0, Q = −U · I"
      },
      "correctAnswer": "A",
      "explanation": "Ideální cívka má φ = 90°, cos φ = 0 a sin φ = 1, tedy nulový činný výkon a kladný induktivní jalový výkon.",
      "sources": [
        {
          "file": "02_AC_obvody.pdf",
          "slide": 18
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "V jakém poměru je činný a jalový výkon na ideální cívce (induktoru) v obvodu harmonického proudu?",
      "o": [
        "P = 0, Q = U · I",
        "P = U · I, Q = 0",
        "P = Q = U · I/2",
        "P = 0, Q = −U · I"
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "154",
      "category": "Usměrňovače a měniče",
      "question": "Jaká součástka se nejčastěji používá k vyfiltrování usměrněného napětí u neřízených usměrňovačů?",
      "answers": {
        "A": "Rezistor zapojený do série se zátěží.",
        "B": "Filtrační kondenzátor zapojený paralelně k zátěži.",
        "C": "Tyristor zapojený paralelně k zátěži.",
        "D": "Usměrňovací dioda zapojená do série se zátěží."
      },
      "correctAnswer": "B",
      "explanation": "Přednáška ukazuje filtrační kondenzátor paralelně k zátěži u jednopulzního i dvoupulzního zapojení; kondenzátor omezuje zvlnění výstupního napětí.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 34
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 36
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 39
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jaká součástka se nejčastěji používá k vyfiltrování usměrněného napětí u neřízených usměrňovačů?",
      "o": [
        "Rezistor zapojený do série se zátěží.",
        "Filtrační kondenzátor zapojený paralelně k zátěži.",
        "Tyristor zapojený paralelně k zátěži.",
        "Usměrňovací dioda zapojená do série se zátěží."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    },
    {
      "id": "155",
      "category": "Polovodičové součástky",
      "question": "Jaké elektrody má tyristor?",
      "answers": {
        "A": "Anodu (A), katodu (K) a hradlo (G).",
        "B": "Emitor (E), bázi (B) a kolektor (C).",
        "C": "Anodu (A) a katodu (K), bez řídicí elektrody.",
        "D": "Dvě hlavní elektrody A1 a A2 a hradlo (G)."
      },
      "correctAnswer": "A",
      "explanation": "Tyristor má anodu A, katodu K a řídicí elektrodu G (hradlo), do níž se přivádí spínací proudový impulz. Značka a princip jsou na snímcích 24 a 25.",
      "sources": [
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 24
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 25
        },
        {
          "file": "06_Polovodicova_technika.pdf",
          "slide": 26
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "Jaké elektrody má tyristor?",
      "o": [
        "Anodu (A), katodu (K) a hradlo (G).",
        "Emitor (E), bázi (B) a kolektor (C).",
        "Anodu (A) a katodu (K), bez řídicí elektrody.",
        "Dvě hlavní elektrody A1 a A2 a hradlo (G)."
      ],
      "c": 0,
      "img": null,
      "answerImages": null
    },
    {
      "id": "156",
      "category": "Elektrické teplo",
      "question": "U jakých materiálů lze použít přímý odporový ohřev?",
      "answers": {
        "A": "Pouze u elektricky nevodivých materiálů s velkou permitivitou.",
        "B": "U elektricky vodivých materiálů s dostatečně velkou rezistivitou.",
        "C": "Pouze u feromagnetických materiálů bez ohledu na jejich elektrickou vodivost.",
        "D": "Pouze u ideálních vodičů s nulovým elektrickým odporem."
      },
      "correctAnswer": "B",
      "explanation": "Při přímém odporovém ohřevu prochází elektrický proud přímo ohřívaným materiálem. Podle snímku 15 musí být materiál elektricky vodivý a mít velkou rezistivitu. Teplo vzniká Joulovým jevem (Q = R·I²·t). Snímek 16 uvádí například ohřev tyčí, drátů, grafitu, vodivého roztaveného skla a elektrodový ohřev vody.",
      "sources": [
        {
          "file": "08_Elektricke_teplo.pdf",
          "slide": 3
        },
        {
          "file": "08_Elektricke_teplo.pdf",
          "slide": 6
        },
        {
          "file": "08_Elektricke_teplo.pdf",
          "slide": 15
        },
        {
          "file": "08_Elektricke_teplo.pdf",
          "slide": 16
        }
      ],
      "status": "resolved",
      "requiresImage": false,
      "unresolvedReason": null,
      "auditNote": null,
      "q": "U jakých materiálů lze použít přímý odporový ohřev?",
      "o": [
        "Pouze u elektricky nevodivých materiálů s velkou permitivitou.",
        "U elektricky vodivých materiálů s dostatečně velkou rezistivitou.",
        "Pouze u feromagnetických materiálů bez ohledu na jejich elektrickou vodivost.",
        "Pouze u ideálních vodičů s nulovým elektrickým odporem."
      ],
      "c": 1,
      "img": null,
      "answerImages": null
    }
  ],
  unresolvedQuestions: [
  {
    "id": "017",
    "category": "Elektrické obvody (typ bez schématu nelze ověřit)",
    "question": "Jakou hodnotu odporu má rezistor R2 zařazený v obvodu dle obrázku? (vypočítat a vybrat hodnotu odporu podle zadaných hodnot obvodu uvedených v obrázku)",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": true,
    "unresolvedReason": "Chybí schéma obvodu a hodnoty potřebné pro výpočet odporu R2.",
    "auditNote": null
  },
  {
    "id": "036",
    "category": "Stejnosměrné obvody",
    "question": "Kolik volných elektronů má ideální izolant?",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": false,
    "unresolvedReason": "Materiály výslovně neuvádějí počet volných elektronů ideálního izolantu.",
    "auditNote": null
  },
  {
    "id": "041",
    "category": "Elektrické obvody (typ bez schématu nelze ověřit)",
    "question": "Jak velkou hodnotu má výsledný proud I tekoucí obvodem? (vypočítat a vybrat hodnotu proudu podle zadaných hodnot obvodu uvedených v obrázku)",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": true,
    "unresolvedReason": "Chybí schéma obvodu a zadané hodnoty potřebné pro výpočet výsledného proudu I.",
    "auditNote": null
  },
  {
    "id": "042",
    "category": "Neurčeno – chybí schéma",
    "question": "Jak velkou hodnotu má výstupní napětí U2? (vypočítat a vybrat hodnotu napětí podle zadaných hodnot obvodu uvedených v obrázku)",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": true,
    "unresolvedReason": "Chybí původní schéma obvodu a zadané hodnoty. Bez nich nelze určit napětí ani spolehlivě přiřadit otázku k tématu.",
    "auditNote": null
  },
  {
    "id": "053",
    "category": "Transformátory a magnetismus",
    "question": "Trojfázové výkonové transformátory patří mezi ……?",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": false,
    "unresolvedReason": "V přednáškách nebyla nalezena explicitní klasifikace trojfázových výkonových transformátorů požadovaná otázkou.",
    "auditNote": null
  },
  {
    "id": "054",
    "category": "Elektrické obvody (typ bez schématu nelze ověřit)",
    "question": "Pro elektrický obvod dle obr. určete potřebnou velikost napětí zdroje U, při kterém bude na zátěži hodnota napětí UZ = 25 V? (vypočítat a vybrat hodnotu napětí podle zadaných hodnot obvodu uvedených v obrázku)",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": true,
    "unresolvedReason": "Chybí schéma a hodnoty ostatních prvků potřebné pro výpočet napětí zdroje U.",
    "auditNote": null
  },
  {
    "id": "058",
    "category": "Stejnosměrné obvody",
    "question": "Obsahují kapaliny a plyny, které vedou elektrický proud, volné elektrony?",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": false,
    "unresolvedReason": "Materiály rozlišují iontovou a elektronovou vodivost, ale neposkytují jednoznačnou obecnou odpověď pro všechny vodivé kapaliny a plyny.",
    "auditNote": null
  },
  {
    "id": "064",
    "category": "Elektrické obvody (typ bez schématu nelze ověřit)",
    "question": "Jak velkou hodnotu má proud I tekoucí v daném místě obvodem dle obr.?",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": true,
    "unresolvedReason": "Chybí schéma obvodu, hodnoty a vyznačení místa, ve kterém se má určit proud I.",
    "auditNote": null
  },
  {
    "id": "067",
    "category": "Usměrňovače a měniče",
    "question": "Použitím tzv. nulové diody na výstupu neřízeného jednopulzního usměrňovače s připojeným R-L spotřebičem se velikost střední hodnoty usměrněného napětí ……?",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": false,
    "unresolvedReason": "V dodaných přednáškách nebyl nalezen popis vlivu nulové diody na střední hodnotu napětí jednopulzního neřízeného usměrňovače s R-L zátěží.",
    "auditNote": null
  },
  {
    "id": "071",
    "category": "Elektrické teplo",
    "question": "Který z uvedených ohřívačů bude pravděpodobně vyžadovat nejvyšší elektrický příkon? (vybrat odpověď podle způsobu napájení a objemu bojleru)",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [
      {
        "file": "08_Elektricke_teplo.pdf",
        "slide": 26
      },
      {
        "file": "08_Elektricke_teplo.pdf",
        "slide": 27
      }
    ],
    "status": "unresolved",
    "requiresImage": false,
    "unresolvedReason": "Původní možnosti nejsou dodány. Snímky 26 a 27 popisují zásobníkové a průtokové ohřívače a uvádějí příklad vysokého výkonu průtokového ohřívače (8 372 W), ale neporovnávají elektrické příkony bojlerů podle způsobu napájení a objemu. Požadovanou odpověď nelze z těchto údajů jednoznačně určit.",
    "auditNote": null
  },
  {
    "id": "076",
    "category": "Základní zákony elektrotechniky",
    "question": "Coulombův zákon uvádí vztah o silových účincích hmoty v poli...",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": false,
    "unresolvedReason": "V dodaných přednáškách nebyla nalezena definice Coulombova zákona.",
    "auditNote": null
  },
  {
    "id": "079",
    "category": "Elektrické obvody (typ bez schématu nelze ověřit)",
    "question": "Určete velikost úbytku napětí na odporu Rz (mezi body A a B) na obrázku.",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": true,
    "unresolvedReason": "Chybí schéma obvodu, hodnoty a umístění bodů A a B.",
    "auditNote": null
  },
  {
    "id": "083",
    "category": "Neurčeno – chybí schéma",
    "question": "Jak velkou hodnotu má napětí U1? (vypočítat a vybrat hodnotu napětí podle zadaných hodnot obvodu uvedených v obrázku)",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": true,
    "unresolvedReason": "Chybí původní schéma obvodu a zadané hodnoty. Bez nich nelze určit napětí ani spolehlivě přiřadit otázku k tématu.",
    "auditNote": null
  },
  {
    "id": "113",
    "category": "Neurčeno – chybí schéma",
    "question": "Jak velkou hodnotu má napětí U1? (vypočítat a vybrat hodnotu napětí podle zadaných hodnot obvodu uvedených v obrázku)",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": true,
    "unresolvedReason": "Chybí původní schéma obvodu a zadané hodnoty. Bez nich nelze určit napětí ani spolehlivě přiřadit otázku k tématu.",
    "auditNote": null
  },
  {
    "id": "116",
    "category": "Neurčeno – chybí schéma",
    "question": "Jak velkou hodnotu má výstupní napětí U2? (vypočítat a vybrat hodnotu napětí podle zadaných hodnot obvodu uvedených v obrázku)",
    "answers": null,
    "correctAnswer": null,
    "explanation": null,
    "sources": [],
    "status": "unresolved",
    "requiresImage": true,
    "unresolvedReason": "Chybí původní schéma obvodu a zadané hodnoty. Bez nich nelze určit napětí ani spolehlivě přiřadit otázku k tématu.",
    "auditNote": null
  }
]
} );
