const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

const CATEGORY_LABELS = { official: 'Offizielles Projekt', current: 'Aktuelles Projekt', school: 'Schulprojekt' };

// Arm-Ebene in senkrechte Streifen zerlegen: voll gestaucht (f = 1) ab "full", zur Innenkante "edge" hin
// schrittweise weniger (f -> 0, bewegt sich wie der Körper). So entsteht keine sichtbare Schnittkante.
function armStrips(x1, x2, full, edge) {
    const step = 1, dir = Math.sign(edge - full), strips = [];
    const core = dir > 0 ? [x1, full] : [full, x2];
    strips.push([core[0], core[1], 1]);
    for (let x = full; dir > 0 ? x < edge : x > edge; x += dir * step) {
        const a = Math.min(x, x + dir * step), b = Math.max(x, x + dir * step);
        const f = 1 - (Math.abs((a + b) / 2 - full) / Math.abs(edge - full));
        strips.push([a, b, +f.toFixed(3)]);
    }
    return strips;
}

const projects = [
    {
        slug: 'swan-calisthenics', category: 'official', featured: true, image: 'assets/images/swan-calisthenics.png',
        layers: [
            'swan-bg',
            { name: 'swan-arm-left', strips: armStrips(55, 178, 148, 178) },
            { name: 'swan-arm-right', strips: armStrips(412, 548, 442, 412) },
            'swan-body', 'swan-bar', 'swan-fists',
        ],
        title: 'Swan Calisthenics',
        card: 'Website der Swan Calisthenics Community & Verein',
        lead: 'Die offizielle Website der Swan Calisthenics Community: offene Trainings für alle Niveaus – im Sommer draußen im Street Workout Park in Horgen, im Winter in einer Halle – mit Mitgliederbereich, Blog und Vereinsseiten.',
        period: 'Juni 2026 – heute', status: 'Live',
        live: 'https://swancalisthenics.ch/', code: 'https://github.com/swancalisthenics/home', updated: '2026-10-18',
        about: [
            'Swan Calisthenics ist eine offene Community, die sich sonntags zum gemeinsamen Bodyweight-Training trifft: im Sommer von 18 bis 20 Uhr draußen im Street Workout Park in Horgen, im Herbst, wenn es früher dunkel wird, von 17 bis 19 Uhr, und ab Dezember drinnen in einer Halle. Die Website stellt die Community vor, zeigt Trainingslevels, Galerie, Standort und FAQ und informiert über den Verein.',
            'Im Team bin ich für die Webentwicklung verantwortlich. Die Seite ist aus einem Schulprojekt (Modul 293) entstanden und wurde seitdem stark ausgebaut und auf Ladezeit optimiert.',
        ],
        features: [
            'Mitgliederbereich mit Login, Profil und Avatar-Upload',
            'Trainings-Anmeldung mit Zu- und Absage für den nächsten Sonntag',
            'Kontaktformular mit Postfach für den Vorstand',
            'Blog mit Kategorie-Filter und Detailseiten',
            'Dark Mode mit gespeicherter Auswahl',
            'Lightbox mit Zoom und Swipe, FAQ-Akkordeon, Community-Slider',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'Web Components'],
        techNotes: [
            'Vanilla JavaScript ohne Build-Schritt',
            'Topbar und Modals als Web Components',
            'Supabase für Login und Daten, mit Row-Level Security',
            'Responsive Bilder, Sitemap und eigene Domain',
        ],
    },
    {
        slug: 'learn', category: 'current',
        title: 'Learn',
        card: 'Lern-Quizzes nach Modul im Browser: mit Erklärung zu jeder Antwort, Wiederholen falscher Fragen und Offline-Betrieb.',
        lead: 'Eine Übersicht mit Lern-Quizzes nach Modul: Man sucht oder filtert ein Quiz, bekommt zu jeder Antwort sofort eine Erklärung und kann falsche Fragen gezielt wiederholen.',
        period: 'Dezember 2026 – heute', status: 'In Arbeit',
        live: 'https://n-brand.github.io/learn/', code: 'https://github.com/n-brand/learn', updated: '2026-12-17',
        about: [
            'Learn läuft auf PC und Handy, lässt sich als App installieren und funktioniert nach dem ersten Besuch auch offline. Der Fortschritt wird auf dem Gerät gespeichert, angefangene Quizzes gehen später an derselben Stelle weiter.',
            'Das erste Quiz ist „Cloud-Grundlagen“ zum Modul M346. Neue Quizzes sind einfache JSON-Dateien mit Titel, Modul, Beschreibung und Fragen, die Antworten werden bei jedem Durchgang gemischt. Das Projekt ist ganz neu und wächst mit weiteren Quizzes.',
        ],
        features: [
            'Übersicht mit Suche und Filter nach Modul',
            'Sofortige Auflösung mit Erklärung zu jeder Antwort',
            'Falsche Fragen gezielt wiederholen',
            'Fortschritt wird auf dem Gerät gespeichert',
            'Hell- und Dunkelmodus',
            'Als App installierbar und offline nutzbar',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'JSON', 'PWA'],
        techNotes: [
            'Quizzes als JSON-Dateien, neue Quizzes ohne Änderung am Code',
            'Logik mit automatischen Tests (Node)',
            'Schrift Nunito liegt selbst auf dem Server, keine externen Anfragen',
            'Service Worker für den Offline-Betrieb',
            'Gehostet auf GitHub Pages',
        ],
    },
    {
        slug: 'batverse', category: 'current',
        title: 'Batverse',
        card: 'Wayne Manor, Batcave und Gotham als begehbare 3D-Welt im Browser – mit Fahrzeugen zum Fahren und Fliegen.',
        lead: 'Wayne Manor als begehbare 3D-Welt im Browser, inzwischen mit Batcave, Gotham City, Fahrzeugen zum Fahren und Fliegen und einem Handy im Spiel.',
        period: 'November 2026 – heute', status: 'In Arbeit',
        live: 'https://n-brand.github.io/Batverse/', code: 'https://github.com/n-brand/Batverse', updated: '2026-12-12',
        about: [
            'Das Projekt begann als „Wayne Manor 3D“: das Anwesen als begehbare Szene, gebaut nach Lageplänen. Weil es mehr als die Villa geworden ist, heißt es seit dem 12. November Batverse. Man läuft zu Fuß, fliegt als Geist durch die Welt, steigt in Fahrzeuge ein oder fährt mit Aufzügen und Garagenrampe in die Batcave.',
            'Zum Anwesen gehören Plateau mit Schloss, Heckenlabyrinth, Pool und Tiefgarage, eine Serpentinenstraße den Hang hinunter und die Batcave auf zwei Ebenen mit Hangars und Höhlensee. Dazu kommt Gotham City mit großer Stadtkarte. Das Projekt wächst schrittweise, deshalb steht der Status auf „In Arbeit“.',
        ],
        features: [
            'Wayne Manor auf einem Plateau mit Heckenlabyrinth, Pool, Tennisplatz und Tiefgarage',
            'Batcave auf zwei Ebenen mit Hangars, Medical Bay, Höhlensee, Steg und Boot',
            'Autoaufzug, Personenaufzug und Garagenrampe',
            'Zehn Fahrzeuge zum Fahren, dazu Boot, Batwing und Kampfjet zum Fliegen',
            'Gotham City mit großer Stadtkarte und Minikarte',
            'Handy im Spiel mit Internet, Bank und Garage',
            'Tag und Nacht, Einstellungen für Detailgrad, Auflösung und Schatten',
            'Steuerung am PC mit Tastatur und Maus, am Handy mit Joysticks',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
        techNotes: [
            '3D-Szene mit three.js, ohne Build-Tools',
            'Eine index.html lädt die Skripte, nach Themen in Ordnern geordnet (Gelände, Straßen, Haus, Höhle, Fahrzeuge …)',
            'Gebaut nach Lageplänen: ein Kartenpixel entspricht 0,2 Metern',
            'Werkstatt als Teststrecke für die Fahrzeugmodelle',
            'Gehostet auf GitHub Pages',
        ],
    },
    {
        slug: 'platformer', category: 'current',
        title: '2D Parkour',
        card: 'Parkour-Spiel in der Seitenansicht: laufen, springen, Kanten greifen und Saltos – an Land und unter Wasser.',
        lead: 'Ein 2D-Parkour-Spiel im Browser: laufen, springen, rutschen, Kanten greifen und Saltos, dazu Lianen, Eis, Kisten, TNT und eine Unterwasserwelt.',
        period: 'Dezember 2026 – heute', status: 'In Arbeit',
        live: 'https://n-brand.github.io/platformer/', code: 'https://github.com/n-brand/platformer', updated: '2026-12-12',
        about: [
            'Das Spielprinzip ist von Plonky und Dreadhead Parkour inspiriert, Figur, Levels und Grafik sind eigen. Zuerst werden die Mechaniken geklärt: Im Testlevel zeigt jede Mechanik einmal mit einem nummerierten Hinweis, wie sie funktioniert. Danach folgen echte Levels, deshalb steht der Status auf „In Arbeit“.',
            'Neben Land gibt es ein Testlevel unter Wasser mit Schiffswrack, Hai, Orca, Oktopus und Kraken. Auf dem Startbildschirm lassen sich Spielen, Entwicklung, Bauen, Plan und Aussehen wählen.',
        ],
        features: [
            'Laufen, Springen, Rutschen, Kantenhängen, Salto und Abrollen',
            'Trampoline, Leitern und Lianen mit Schwung',
            'Eis, Kisten zum Schieben und Ziehen, TNT mit Kettenreaktion, Hebel, Tore und Schlüsseltüren',
            'Unterwasserwelt mit Schiffswrack, Strömung, Quallen, Hai, Orca, Oktopus und Kraken',
            'Bauen: eigene Strecken aus Bausteinen, an Land oder unter Wasser',
            'Aussehen: Farben der Figur ändern',
            'Spielstand, Notizen und Strecken bleiben im Browser gespeichert',
        ],
        tech: ['HTML', 'JavaScript', 'Canvas'],
        techNotes: [
            'Eine einzelne HTML-Datei mit Canvas 2D, ohne Build und ohne Bibliotheken',
            'Levels als Ketten von Bausteinen, gezeichnet aus Zeichen-Karten (Kachel 32 Pixel)',
            'Dunkelheit in Höhlen wird in einem Drittel der Auflösung gezeichnet (Leistung)',
            'Testen mit ?debug',
            'Gehostet auf GitHub Pages',
        ],
    },
    {
        slug: 'casino-tycoon', category: 'current',
        title: 'CasinoTycoon',
        card: 'Aufbauspiel im Browser: Vom pleitegegangenen Hinterzimmer zum Casino-Hochhaus – in 3D, nur mit Spielgeld.',
        lead: 'Ein Aufbauspiel im Browser: Du erbst ein Hinterzimmer mit drei Automaten und Schulden und baust daraus Stockwerk für Stockwerk ein Casino.',
        period: 'Dezember 2026 – heute', status: 'In Arbeit',
        live: 'https://n-brand.github.io/CasinoTycoon/', code: 'https://github.com/n-brand/CasinoTycoon', updated: '2026-12-23',
        about: [
            'Du übernimmst ein Hinterzimmer mit drei Automaten und einem Berg Schulden. Gäste setzen Geld ein, der Hausvorteil landet in deiner Kasse, der Rest geht in den Gewinntopf. Mit dem Verdienst kaufst du Verbesserungen und zahlst die Schulden in drei Raten ab. Ziel ist das ganze Casino-Hochhaus, spielbar ist bisher Stockwerk 1.',
            'Es gibt ausschliesslich Spielgeld: keine Zahlungen, keine echten Gewinne, keine Werbung. Die Halle ist in 3D, daneben gibt es eine 2D-Ansicht mit demselben Spielstand.',
        ],
        features: [
            'Automaten, Gäste und Verbesserungen mit Hausvorteil als Stellschraube',
            'Schulden in drei Raten und Kundenkampf gegen die Spielhalle gegenüber',
            'Halle in 3D mit 2D-Ansicht als Alternative',
            'Spielstand im Browser, Offline-Einnahmen und Statistik',
            'Ruhige Hintergrundmusik mit Klavier',
            'Als App installierbar (PWA)',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'PWA'],
        techNotes: [
            'Reine ES-Module ohne Framework und ohne Abhängigkeiten, Three.js liegt im Projekt',
            'Spiellogik ohne DOM, alle Zahlen an einer Stelle, Tests und Simulation per Node',
            'Gewinntabelle zahlt im Schnitt genau 100 % minus Hausvorteil aus',
            'Gehostet auf GitHub Pages',
        ],
    },
    {
        slug: 'soundtracks', category: 'current',
        title: 'Soundtracks Created with AI',
        card: 'Musik-App im Stil von YouTube Music für KI-erzeugte Songs – installierbar und offline nutzbar.',
        lead: 'Eine installierbare Musik-App mit Playlists, Warteschlange und Likes für Songs, die mit KI entstehen.',
        period: 'Dezember 2026 – heute', status: 'In Arbeit',
        live: 'https://n-brand.github.io/SoundtracksCreatedwithAI/', code: 'https://github.com/n-brand/SoundtracksCreatedwithAI', updated: '2026-12-23',
        about: [
            'Die App sieht aus und bedient sich wie ein Musik-Streamingdienst: Songs und Playlists, Warteschlange, Likes und Steuerung über die Medien-Tasten des Geräts. Aktuell spielen Platzhalter-Songs, die der Browser per Web Audio selbst erzeugt, dazu Klavierstücke wie „Für Elise“ und das Präludium in C-Dur.',
            'Echte Songs kommen später als Audiodateien dazu. Alle Songs und Playlists stehen in einer einzigen Liste, ein neuer Eintrag genügt.',
        ],
        features: [
            'Songs und Playlists wie bei einer Musik-App, mit Warteschlange und Likes',
            'Töne werden live im Browser erzeugt, auch mehrstimmige Klavierstücke',
            'Steuerung über Sperrbildschirm und Medien-Tasten (Media Session)',
            'Als App installierbar und offline nutzbar (PWA)',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'Web Audio', 'PWA'],
        techNotes: [
            'ES-Module ohne Framework und ohne Build-Schritt',
            'Songliste als JSON-Datei, Ton aus Web Audio oder eigener Audiodatei',
            'Service Worker: Netz zuerst, offline aus dem Speicher',
            'Gehostet auf GitHub Pages',
        ],
    },
    {
        slug: 'shooting-gallery', category: 'current',
        title: 'Shooting Gallery',
        card: 'Sammlung kleiner Schiessstand-Spiele im Browser: Zielen, Rätsel, Parcours auf Zeit und mehr.',
        lead: 'Eine Spielesammlung im Browser rund um den Schiessstand: fünf kleine Spiele mit Bestzeiten, Sternen und eigenen Reglern für Maus und Lautstärke.',
        period: 'Dezember 2026 – heute', status: 'In Arbeit',
        live: 'https://n-brand.github.io/shooting-gallery/', code: 'https://github.com/n-brand/shooting-gallery', updated: '2026-12-23',
        about: [
            'Auf der Startseite wählst du ein Spiel aus: Schiessstand mit Dosen, Flaschen und Scheiben, Zerstörung von Auto, Mauer und Turm, eine Werkstatt, in der nach Kundenwunsch etwas zusammengesetzt wird, das Trickschuss-Rätsel mit Abprallern und Seilen und ein Parcours auf Zeit.',
            'Alle Spiele teilen sich eine Basis mit Einstellungen für Lautstärke, Maus und Zielen sowie Soundeffekten und ruhiger Hintergrundmusik. Ein Spiel hinzuzufügen oder zu entfernen ist ein Ordner und eine Zeile in einer Liste.',
        ],
        features: [
            'Fünf Spiele: Schiessstand, Zerstörung, Werkstatt, Trickschuss-Rätsel, Parcours auf Zeit',
            'Bestwerte, Sterne und Medaillen je Spiel',
            'Eigene Regler für Lautstärke, Mausempfindlichkeit und Zielen',
            'Soundeffekte und ruhige Hintergrundmusik',
            'Startseite auch am Handy bedienbar',
        ],
        tech: ['HTML', 'CSS', 'JavaScript'],
        techNotes: [
            'ES-Module ohne Framework, jedes Spiel als eigener Ordner mit Beschreibung',
            'Gemeinsame Basis für Anzeige, Ton und Einstellungen',
            'Tests per Node',
            'Gehostet auf GitHub Pages',
        ],
    },
    {
        slug: 'random', category: 'current',
        title: 'random',
        card: 'Sammlung kleiner Experimente: begehbare 3D-Welten wie Haus, Villa und Wayne-Berg, Minecraft-Tools, Präsentationen und Lernseiten – als App installierbar.',
        lead: 'Ein Sammelprojekt für Ideen ohne eigenes Projekt: Die Startseite listet begehbare 3D-Welten, Präsentationen, Blockbench-Werkzeuge und Prüfungsvorbereitung als Karten und lässt sich als App installieren.',
        period: 'Oktober 2026 – heute', status: 'Live',
        live: 'https://n-brand.github.io/random/', code: 'https://github.com/n-brand/random', updated: '2026-12-12',
        about: [
            'random ist mein Ort für Ideen, die kein eigenes Projekt brauchen. Jede Sache bekommt einen eigenen Ordner mit einer Seite und erscheint auf der Übersicht mit Beschreibung, Datum und Tags.',
            'Den Kern bilden begehbare 3D-Welten, ganz aus Code mit Three.js gebaut: Haus und Villa mit Pool, ein Wohnwagen, der sich zur Villa ausklappt, und ein Berg mit Wayne Manor und Batcave hinter einem Wasserfall. Dazu kommen die Superhelden als drehbare 3D-Modelle.',
            'Daneben gibt es eigene Bereiche: Blockbench mit Resource Pack, Cowboyhut und einem Pack-Viewer für Minecraft sowie eine Prüfungsvorbereitung mit Lernkarten und Quiz.',
            'Wenn aus einer Idee ein eigenes Projekt wird, zieht sie aus. Batverse und 2D Parkour sind inzwischen eigene Projekte mit eigenem Repo und stehen in der Übersicht nur noch als Verweis.',
        ],
        features: [
            'Übersicht mit Filter (Sachen/Tests), Suche und Vorschaubildern',
            'Begehbare 3D-Welten mit Tag und Nacht, am PC mit WASD, am Handy mit zwei Joysticks',
            'Wayne-Berg mit Batcave hinter dem Wasserfall, Aufzug und Bat-Signal bei Nacht',
            'Wohnwagen, der sich auf Knopfdruck zur Villa ausklappt',
            'Retro-Game-Hub-Präsentationen und Superhelden 3D',
            'Blockbench-Bereich mit Resource Pack und Pack-Viewer, Prüfungsvorbereitung mit Lernkarten und Quiz',
            'Verweise auf die ausgezogenen Projekte Batverse und 2D Parkour',
            'Als App installierbar und offline nutzbar',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'PWA'],
        techNotes: [
            'Reines HTML/CSS/JS ohne Build-Schritt',
            'Einträge als Daten-Array in der Übersichtsseite',
            'Gemeinsamer Service Worker mit Offline-Cache, große 3D-Modelle werden im Hintergrund nachgeladen',
            'Gehostet auf GitHub Pages',
        ],
    },
    {
        slug: 'adventskalender', category: 'current',
        title: 'Adventskalender',
        card: 'Ein Adventskalender im Browser: 24 Türchen mit Herzensbotschaften, jedes öffnet sich erst an seinem Tag.',
        lead: 'Ein emotionaler Adventskalender als Web-App: Vom 1. bis 24. Dezember öffnet sich jeden Tag ein Türchen mit einer Herzensbotschaft, die man teilen kann.',
        period: 'Oktober 2026', status: 'Live',
        live: 'https://n-brand.github.io/Adventskalender/', code: 'https://github.com/n-brand/Adventskalender', updated: '2026-11-10',
        about: [
            'Die 24 Türchen sind durcheinander angeordnet und lassen sich erst ab ihrem Datum öffnen. Beim Öffnen klappt die Tür zur Seite und gibt eine Botschaft frei, die man über das Teilen-Menü des Handys weitergeben kann. Ab dem 25. Dezember zeigt ein Rückblick alle 24 Botschaften.',
            'Die ganze Seite steckt in einer einzigen HTML-Datei ohne Abhängigkeiten und lässt sich als App aufs Handy installieren.',
        ],
        features: [
            '24 Türchen, die sich jeweils ab ihrem Datum öffnen – vorher ein Hinweis mit Countdown',
            'Aufklapp-Animation und Botschaft zum Teilen (Teilen-Menü oder Zwischenablage)',
            'Rückblick mit allen 24 Botschaften ab dem 25. Dezember',
            'Geöffnete Türchen bleiben ein Jahr lang gespeichert',
            'Wechsel um Mitternacht ohne Neuladen',
            'Als App installierbar und offline nutzbar (PWA)',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'PWA'],
        techNotes: [
            'Alles in einer HTML-Datei, keine Abhängigkeiten',
            'Datumslogik, die jede Minute neu prüft',
            'Service Worker: Netz zuerst, offline aus dem Speicher',
            'Testmodus per URL-Parameter für beliebige Daten',
        ],
    },
    {
        slug: 'minecraft-creations', category: 'current',
        title: 'Minecraft Creations',
        card: 'Meine Mods, Texturepacks und Skins für Minecraft zum Herunterladen.',
        lead: 'Eine Download-Seite für meine eigenen Minecraft-Inhalte: Mods, Texturepacks und Skins, sortiert nach Kategorie, mit Filter und Suche.',
        period: 'Oktober 2026 – heute', status: 'Live',
        live: 'https://n-brand.github.io/minecraft-creations/', code: 'https://github.com/n-brand/minecraft-creations', updated: '2026-11-07',
        about: [
            'Auf Minecraft Creations sammle ich, was ich für Minecraft baue. Jeder Eintrag hat Version, Edition (Java oder Bedrock), Datum und Dateigrösse, dazu einen Download-Button und bei Bedarf eine Detailansicht.',
            'Der erste echte Eintrag ist „Mein Pack“, ein Texturepack für Java ab 1.21.5. Es fasst vier Packs zusammen: goldene Dreizacke, niedrigeres Feuer, freie Sicht mit Kürbis-Kopf und 47 Essens-Texturen, die man am Amboss durch Umbenennen freischaltet. Die Credits der Originalpacks stehen in der Detailansicht. Die übrigen Einträge sind noch Platzhalter („Bald verfügbar“).',
        ],
        features: [
            'Kategorien Mods, Texturepacks und Skins, Filter nach Edition und Suche',
            'Detailansicht mit Beschreibung, Funktionen, Credits und Anleitung',
            'Pixel-Art-Ersatzbilder, wenn ein Eintrag kein eigenes Vorschaubild hat',
            'Hell- und Dunkelmodus, auf dem Handy mit Tab-Leiste unten',
        ],
        tech: ['HTML', 'CSS', 'JavaScript'],
        techNotes: [
            'Statische Seite ohne Build-Schritt',
            'Alle Downloads als Daten in einer Datei, Karten werden daraus erzeugt',
            'Gehostet auf GitHub Pages',
        ],
    },
    {
        slug: 'watch-shop', category: 'current',
        title: 'Watch-Shop',
        card: 'Demo-Shop der erfundenen Uhrenmarke Orvane: fotorealistische 3D-Uhr zum Drehen, Konfigurator und Warenkorb.',
        lead: 'Ein Demo-Shop für die erfundene Uhrenmarke Orvane: Die Uhr Meridian ist ein fotorealistisches 3D-Modell, das man drehen und im Konfigurator anpassen kann.',
        period: 'Oktober 2026 – heute', status: 'Live',
        live: 'https://n-brand.github.io/Watch-Shop/', code: 'https://github.com/n-brand/Watch-Shop', updated: '2026-10-23',
        about: [
            'Der Shop stellt die Meridian vor: Beim Scrollen erzählt die Seite in Animationen vom Gehäuse, dem Saphirglas und dem Uhrwerk. Im Konfigurator wählt man Gehäuse und Armband, der Preis passt sich an, und die Uhr landet im Warenkorb – bezahlt wird nichts.',
            'Die Uhr ist komplett im Code gebaut, nicht aus einer fertigen 3D-Datei. Marke, Logo und Bilder sind frei erfunden bzw. Platzhalter.',
        ],
        features: [
            'Meridian als fotorealistisches 3D-Modell, mit der Maus drehbar',
            'Scroll-Animationen zu Gehäuse, Saphirglas und Kaliber',
            'Konfigurator: 3 Gehäuse (Roségold, Gelbgold, Edelstahl) und 3 Armbänder, Preis in CHF',
            'Kollektion mit vier Modellen und Warenkorb ohne Zahlung',
            'Modell-Verlauf aller gespeicherten Uhrenversionen und Logo-Entwürfe in 2D und 3D',
            'Hell- und Dunkelmodus, offline nutzbar als App (PWA)',
        ],
        tech: ['JavaScript', 'Three.js', 'GSAP', 'PWA'],
        techNotes: [
            'Gehäuse, Zifferblatt, Zeiger, Armband und Materialien aus Code erzeugt',
            'Studio-Licht und Kamera mit three.js, Scroll-Animationen mit GSAP und Lenis',
            'Gespeicherte Modelle als glb, mit Meshopt und WebP komprimiert',
            'Service Worker für Offline-Betrieb',
            'Kleiner Node.js-Server speichert lokal neue Modellversionen',
        ],
    },
    {
        slug: 'jarvis-mobile', category: 'current',
        title: 'Jarvis Mobile',
        card: 'Mein JARVIS-Sprachassistent als installierbare Web-App fürs Handy – bewusst ohne Erinnerung.',
        lead: 'Ein Ableger meines JARVIS-Forks: dieselbe holografische Iron-Man-Oberfläche als Web-App fürs Handy, die sich nichts über den Nutzer merkt.',
        period: 'Oktober 2026 – heute', status: 'In Arbeit',
        live: 'https://n-brand.github.io/Jarvis-Mobile/', code: 'https://github.com/n-brand/Jarvis-Mobile', updated: '2026-10-21',
        about: [
            'JARVIS ist ein Open-Source-Sprachassistent im Browser, dessen „Gehirn“ Claude Code ist; das Original stammt nicht von mir. In meinem eigenen Fork habe ich ihn stark erweitert: weitere Personas wie EDITH, FRIDAY und KAREN mit eigenem Weckwort und eigener Persönlichkeit, ein Einstellungs-Panel, Sprachbefehle für fast alle Einstellungen, Anhänge und eine Desktop-App mit Electron.',
            'Jarvis Mobile ist die Kopie davon fürs Handy, als installierbare Web-App (PWA) gedacht. Bewusst ohne Erinnerung: kein persönlicher Kontext, kein Standort, kein Notizblock – jedes Gespräch beginnt leer, gespeichert werden nur Einstellungen im Browser. Die Oberfläche läuft im Browser, das Gehirn (die Bridge) weiterhin auf dem eigenen Rechner.',
        ],
        features: [
            'Holografische Iron-Man-Oberfläche mit Arc-Reaktor (Three.js und eigene Shader)',
            'Weckwort „Hey Jarvis“, Sprache rein und raus, Unterbrechen mitten im Satz',
            'Mehrere Personas mit eigenem Weckwort und eigener Persönlichkeit',
            'Ohne Erinnerung: jedes Gespräch beginnt leer',
            'Steuert die eigene Oberfläche per Sprache (Farben, Reaktor, Effekte)',
            'Schreibende Aktionen sind standardmässig gesperrt',
        ],
        tech: ['React', 'TypeScript', 'Three.js', 'Node.js', 'PWA'],
        techNotes: [
            'Oberfläche mit React, Vite, Three.js und eigenen GLSL-Shadern',
            'Bridge in Node.js mit dem Claude Agent SDK, verbunden per WebSocket',
            'Spracherkennung und Stimme im Browser, optional ElevenLabs',
            'Sicherheits-Filter für Werkzeuge: lesend erlaubt, schreibend nur nach Freigabe',
        ],
    },
    {
        slug: 'gamehub', category: 'current',
        title: 'Gamehub',
        card: 'Browser-Spieleplattform: Spiele direkt im Browser spielen – mit Kategorien, Suche, Favoriten und Highscores.',
        lead: 'Eine Spieleplattform im Browser: Spiele starten sofort, ohne Installation und ohne Login – mit Katalog, Suche, Favoriten und Highscores.',
        period: 'Oktober 2026 – heute', status: 'Live',
        live: 'https://n-brand.github.io/gamehub/', code: 'https://github.com/n-brand/gamehub', updated: '2026-10-17',
        about: [
            'Gamehub ist eine Sammlung kleiner Browser-Spiele unter einem Dach. Die Startseite zeigt alle Spiele als Kacheln, jedes Spiel hat eine eigene Seite mit Vollbild-Modus, Steuerung und Vorschlägen für ähnliche Spiele.',
            'Das erste fertige Spiel ist Snake. Weitere Spiele wie 2048 oder Memory sind geplant, später auch Accounts und Bestenlisten.',
        ],
        features: [
            'Spiele-Katalog mit Kategorie-Filter und Suche',
            '„Zuletzt gespielt“ und Favoriten',
            'Spieleseite mit Vollbild, Beschreibung und ähnlichen Spielen',
            'Snake mit Tastatur-, Wisch- und Touch-Steuerung, Pause und Highscore',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
        techNotes: [
            'Single Page mit Hash-Routing',
            'Jedes Spiel als eigenes JavaScript-Modul',
            'Favoriten und Highscores im localStorage',
            'Kleiner Node.js-Server für die lokale Entwicklung',
        ],
    },
    {
        slug: 'strategiespiel', category: 'current',
        title: 'StrategieSpiel',
        card: 'Rundenbasiertes Strategiespiel in Low-Poly-3D: Stamm wählen, Städte gründen, forschen und die Karte erobern – direkt im Browser.',
        lead: 'Ein eigenes rundenbasiertes 4X-Strategiespiel im Browser: erkunden, ausbauen, forschen und erobern auf einer Low-Poly-3D-Insel – auch als App installierbar.',
        period: 'Oktober 2026 – heute', status: 'Live',
        live: 'https://n-brand.github.io/StrategieSpiel/', code: 'https://github.com/n-brand/StrategieSpiel', updated: '2026-10-17',
        about: [
            'Das Spiel ist inspiriert von Polytopia, aber komplett selbst gebaut: eigene Stämme, eigene Grafik, eigene Töne und eigene Namen. Man startet mit einer Stadt, erkundet die Karte im Nebel, gründet weitere Städte und kämpft gegen Computer-Gegner.',
            'Es läuft im Browser in 3D und lässt sich als App aufs Handy installieren. Es ist spielbar, wird aber noch weiterentwickelt.',
        ],
        features: [
            '4 Stämme mit eigenem Look (Nordlinge, Steinvolk, Ebenenreich, Sandreiter)',
            'Forschungsbaum mit 25 Techniken als Stern, mit eigenen Icons',
            'Städte mit Stufen, Ruinen, Straßen, Häfen und Schiffe',
            'Computer-Gegner in vier Stufen (Leicht bis Verrückt)',
            'Spielarten „30 Runden“ und „Eroberung“ auf 4 Kartentypen',
            'Töne und Musik pro Stamm, als App installierbar und offline spielbar',
        ],
        tech: ['JavaScript', 'Three.js', 'PWA'],
        techNotes: [
            '3D-Ansicht mit Three.js, ohne Build-Schritt',
            'Spiellogik ohne DOM, getrennt von der 3D-Ansicht',
            'Töne per Web Audio API, ohne Audiodateien',
            'Service Worker für Offline-Betrieb',
            'Über 120 Unit-Tests und eine KI-gegen-KI-Simulation',
        ],
    },
    {
        slug: 'minecraft-skin-merger', category: 'current',
        title: 'Minecraft Skin Merger',
        card: 'Browser-Tool, das zwei Minecraft-Java-Skins zusammenführt – Körperteile und Layer lassen sich pro Skin auswählen.',
        lead: 'Ein Browser-Tool, das zwei Minecraft-Java-Skins zu einem neuen Skin kombiniert – Körperteil für Körperteil, mit Live-Vorschau und Download.',
        period: 'September 2026', status: 'Live',
        live: 'https://n-brand.github.io/minecraft-skinmerger/', code: 'https://github.com/n-brand/minecraft-skinmerger', updated: '2026-09-22',
        about: [
            'Man lädt zwei Skins (64×64 PNG) hoch und entscheidet für jedes Körperteil, ob es von Skin A oder Skin B kommen soll – getrennt für die Basis- und die Overlay-Ebene. Das Ergebnis wird sofort angezeigt und lässt sich als PNG herunterladen.',
            'Alles läuft direkt im Browser, ohne Server und ohne Upload ins Internet.',
        ],
        features: [
            'Upload von zwei Skins mit Prüfung auf 64×64 Pixel',
            'Auswahl für Kopf, Torso, Arme und Beine',
            'Basis- und Overlay-Ebene getrennt wählbar, Overlay auch abschaltbar',
            'Schnellauswahl „Körper von B, Kopf von A“',
            'Live-Vorschau und PNG-Download',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
        techNotes: [
            'HTML5 Canvas ohne Bildglättung für pixelgenaue Skins',
            'Feste UV-Regionen pro Körperteil',
            'Keine Libraries, kein Build, läuft auf GitHub Pages',
        ],
    },
    {
        slug: 'jarvis-anleitung', category: 'current',
        title: 'JARVIS-Anleitung',
        card: 'Schritt-für-Schritt-Anleitung zum Einrichten von JARVIS, einem Sprachassistenten im Browser auf Basis von Claude Code.',
        lead: 'Eine deutschsprachige Schritt-für-Schritt-Anleitung, mit der man den Open-Source-Sprachassistenten JARVIS unter Windows einrichtet.',
        period: 'September 2026', status: 'Live',
        live: 'https://n-brand.github.io/jarvis-Anleitung/', code: 'https://github.com/n-brand/jarvis-Anleitung', updated: '2026-09-21',
        about: [
            'JARVIS ist ein Open-Source-Sprachassistent im Browser, der Claude Code als „Gehirn“ nutzt. Ich habe dazu eine verständliche Anleitung geschrieben, damit auch Einsteiger ihn zum Laufen bringen.',
            'Die Anleitung führt durch alle Schritte von PowerShell und Node.js bis zum Start im Browser. Das Projekt JARVIS selbst stammt nicht von mir und wird auf der Seite verlinkt.',
        ],
        features: [
            '10 nummerierte Schritte für Windows',
            'Installation von Node.js und Claude Code CLI',
            'Repo klonen, Abhängigkeiten installieren, App starten',
            'Optionaler Schritt für eine ElevenLabs-Stimme',
            'Hell- und Dunkel-Design, responsives Layout',
        ],
        tech: ['HTML', 'CSS'],
        techNotes: [
            'Eine einzelne, statische HTML-Seite',
            'Farben über CSS-Variablen',
            'Gehostet auf GitHub Pages',
        ],
    },
    {
        slug: 'modul-320', category: 'school',
        title: 'Modul 320',
        card: 'Lernseite zum Modul 320 (Objektorientiert programmieren): Kompetenzraster, Aufgaben, UML-Diagramme und Quiz.',
        lead: 'Eine Lernseite zum Modul 320 „Objektorientiert programmieren“: Ein Kompetenzraster führt von Niveau 1 bis 4 durch elf Aufgaben, mit UML-Diagrammen, Lernzielen zum Abhaken und Quiz.',
        period: 'November 2026', status: 'Live',
        live: 'https://marlenzhh.github.io/Modul_320/index.html', code: 'https://github.com/marlenzhh/Modul_320', updated: '2026-11-12',
        about: [
            'Oben steht das Kompetenzraster mit vier Bereichen: Modellieren (UML), Delegation, Vererbung und Interfaces sowie Qualität und Dokumentation, je mit vier Niveaus. Gearbeitet wird von links nach rechts, von Niveau 1 bis 4. Ein Zähler zeigt, wie viele der elf Aufgaben erledigt sind.',
            'Die Aufgaben folgen einer festen Reihenfolge: Klassendiagramm mit HAT-Beziehungen, Klassen und Kapselung, Vererbung und Interfaces, Sequenzdiagramm, Delegation, Polymorphismus, eigene Exceptions, Datenstrukturen und zum Schluss ein eigenes Projekt mit UML und Dokumentation.',
        ],
        features: [
            'Kompetenzraster mit vier Bereichen und je vier Niveaus',
            'Elf Aufgaben in empfohlener Reihenfolge mit Fortschrittszähler',
            'UML-Diagramme direkt auf der Seite, die sich dem Hell- und Dunkelmodus anpassen',
            'Lernziele zum Abhaken, der Stand bleibt im Browser gespeichert',
            'Quiz mit Bestwert pro Aufgabe auf der Übersicht',
            'Offline verfügbar',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'Mermaid'],
        techNotes: [
            'Reines HTML, CSS und JavaScript ohne Framework',
            'UML-Diagramme mit Mermaid, Farben je nach Design',
            'Fortschritt, Lernziele und Quiz-Bestwerte im Browser-Speicher',
            'Gehostet auf GitHub Pages',
        ],
    },
    {
        slug: 'm346-lernhilfe', category: 'school', private: true,
        title: 'M346 Lernhilfe',
        card: 'Quiz-App zum Modul 346 (Cloud-Lösungen, AWS): Fragen zu allen Kompetenznachweisen, mit Statistik und Lernjournal – als App installierbar.',
        lead: 'Eine Lernhilfe zum Modul 346 „Cloud-Lösungen konzipieren und realisieren“: Multiple-Choice-Quiz mit 316 Fragen zu neun Themen, Statistik und Lernjournal, als App installierbar und offline nutzbar.',
        period: 'November 2026 – heute', status: 'In Arbeit',
        live: null, code: null, updated: '2026-11-12',
        about: [
            'Zum Üben vor den Fachgesprächen gibt es ein Quiz mit 316 Fragen, aufgeteilt nach den neun Kompetenznachweisen KN01 bis KN09, von Virtualisierung über IaaS und IaC, Netzwerk und Speicherarten bis zu Skalierung, PaaS und FaaS und Kostenberechnungen. Das Quiz lässt sich nach Thema filtern, die Anzahl der Fragen ist wählbar.',
            'Nach dem Prüfen erscheint eine Erklärung. Das Lernjournal kann Einträge erfassen und als Markdown exportieren, die Statistik zeigt die Trefferquote gesamt und pro Thema. Das Repo ist privat, deshalb gibt es hier keinen Live-Link.',
        ],
        features: [
            'Multiple-Choice-Quiz mit Einfach- und Mehrfachauswahl',
            'Themenfilter nach Kompetenznachweis und wählbare Fragenanzahl',
            'Erklärung nach dem Prüfen, optional mit Screenshots zum Vergrößern',
            'Statistik mit Trefferquote gesamt und pro Thema',
            'Lernjournal: Einträge erfassen, bearbeiten, löschen und als Markdown kopieren oder herunterladen',
            'Als App installierbar und offline nutzbar',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'PWA'],
        techNotes: [
            'Reines HTML, CSS und JavaScript ohne Framework',
            'Fragen als Daten in je einer Datei pro Kompetenznachweis',
            'Journal und Ergebnisse im Browser-Speicher (localStorage)',
            'Service Worker für den Offline-Betrieb',
        ],
    },
    {
        slug: 'escape-room', category: 'school',
        title: 'Escape Room',
        card: 'Prototyp eines Point-and-Click-Spiels: ein Haus mit klickbaren Räumen.',
        lead: 'Der Prototyp eines Point-and-Click-Abenteuers: Man sieht ein Haus und kann einzelne Räume anklicken und betreten.',
        period: 'Juni 2026', status: 'Prototyp',
        live: null, code: 'https://github.com/n-brand/escape-room', updated: '2026-06-17',
        about: [
            'Das Spiel zeigt ein Haus, dessen Räume als klickbare Bereiche über dem Bild liegen. Ein Klick öffnet die Detailansicht des Raums, über „Zurück“ geht es wieder zum Haus.',
            'Der Prototyp legt die Grundlage für Navigation und Raumansichten; Rätsel und ein Spielziel sind noch nicht umgesetzt.',
        ],
        features: [
            'Hausansicht mit klickbaren Räumen',
            'Hover-Effekt auf den Räumen',
            'Detailansicht für das Schlafzimmer',
            'Zurück-Navigation zur Hausansicht',
        ],
        tech: ['HTML', 'CSS', 'JavaScript'],
        techNotes: [
            'Räume absolut über einem Hintergrundbild positioniert',
            'Ansichtswechsel mit Vanilla JavaScript',
        ],
    },
    {
        slug: 'textbased-game', category: 'school',
        title: 'Textbased Game',
        card: 'Text-Adventure im Browser: In einer Höhle entscheidest du zwischen Schleichen und Kämpfen.',
        lead: 'Ein kleines Text-Adventure im Browser: Als Abenteurer in einer Höhle triffst du Entscheidungen, die Punkte bringen oder Leben kosten.',
        period: 'Juni 2026', status: 'Fertig',
        live: null, code: 'https://github.com/n-brand/textbased-game', updated: '2026-06-16',
        about: [
            'In einer Höhle stehen eine verschlossene Schatztruhe und eine schlafende Wache. Du entscheidest, ob du dich vorbeischleichst oder kämpfst – jede Wahl hat Folgen für deine Lebenspunkte und deinen Punktestand.',
            'Erreichst du 50 Punkte, gewinnst du. Verlierst du alle Leben, ist das Spiel vorbei und du kannst neu starten.',
        ],
        features: [
            'Statusleiste mit Leben, Punkten und Ziel',
            'Entscheidungs-Buttons für jede Szene',
            'Optionen geben Punkte oder kosten Leben',
            'Sieg- und Niederlage-Ende mit Neustart',
        ],
        tech: ['HTML', 'JavaScript'],
        techNotes: [
            'Story als Datenstruktur in einer eigenen Datei',
            'Szenen und Buttons werden dynamisch erzeugt',
        ],
    },
    {
        slug: 'hofladen-webshop', category: 'school',
        title: 'Hofladen-Webshop',
        card: 'Produktkatalog für einen Hofladen mit Kategorie-Filter, Detailansicht und Aktionspreisen.',
        lead: 'Ein Produktkatalog für einen Hofladen – frische Produkte vom Bauernhof mit Kategorien, Detailansicht und Aktionspreisen.',
        period: 'Juni 2026', status: 'Fertig',
        live: null, code: 'https://github.com/n-brand/Hofladen-Webshop', updated: '2026-06-03',
        about: [
            'Der Katalog zeigt 18 Produkte vom Hof – von Äpfeln und Eiern bis zu Kürbis und Bratwurst – mit Preisen in CHF. Über Filter-Buttons lässt sich nach Kategorie sortieren, ein Klick auf ein Produkt zeigt die ausführliche Beschreibung.',
            'Das Projekt entstand gemeinsam mit Emilijan Russ.',
        ],
        features: [
            '18 Produkte aus einer JSON-Datei',
            'Kategorie-Filter (Früchte, Beeren, Gemüse, Tierprodukte, Nüsse)',
            'Detailansicht mit langer Beschreibung',
            'Aktionspreise mit automatisch berechnetem Rabatt',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'JSON'],
        techNotes: [
            'Produktdaten per fetch aus JSON geladen',
            'Produktkarten aus einem HTML-Template geklont',
            'Filter-Buttons werden dynamisch erzeugt',
        ],
    },
    {
        slug: 'influencer', category: 'school',
        title: 'Influencer',
        card: 'Übersicht bekannter Influencer mit Filter nach Herkunft und Detailansicht.',
        lead: 'Eine Übersichtsseite mit bekannten deutschen und amerikanischen Influencern, als Karten mit Filter und Detailansicht.',
        period: 'Mai – Juni 2026', status: 'Prototyp',
        live: null, code: 'https://github.com/n-brand/Influencer', updated: '2026-06-02',
        about: [
            'Die Seite zeigt 19 Influencer als Karten in einem Grid. Über einen Filter lässt sich zwischen deutschen und amerikanischen Creatorn wechseln, ein Klick öffnet die Detailansicht.',
            'Technisch baut das Projekt auf dem Code des Hofladen-Katalogs auf und überträgt das Prinzip auf ein neues Thema.',
        ],
        features: [
            '19 Einträge aus einer JSON-Datei',
            'Filter nach Kategorie: Deutsch oder Amerikanisch',
            'Detailansicht mit Bild und Beschreibung',
            'Responsives Grid',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'JSON'],
        techNotes: [
            'Daten per fetch aus JSON geladen',
            'Karten aus einem HTML-Template geklont',
        ],
    },
    {
        slug: 'mediensammlung', category: 'school',
        title: 'Mediensammlung',
        card: 'Meine Lieblingsfilme und -serien als Karten mit Poster, Jahr und IMDb-Link.',
        lead: 'Eine kleine Website mit meinen Lieblingsfilmen und -serien – als Karten mit Poster, Erscheinungsjahr und Kurzbeschreibung.',
        period: 'Juni 2026', status: 'Live',
        live: 'https://n-brand.github.io/Mediensammlung/', code: 'https://github.com/n-brand/Mediensammlung', updated: '2026-06-06',
        about: [
            'Die Seite zeigt neun Filme und Serien, darunter die Dark-Knight-Trilogie, Iron Man, Snowden und Lucifer. Jede Karte hat Poster, Titel, Jahr, eine kurze Beschreibung und einen Link zu IMDb.',
        ],
        features: [
            'Karten mit Poster, Titel, Jahr und Beschreibung',
            'Link „Auf IMDb ansehen“',
            'Responsives Grid',
        ],
        tech: ['HTML', 'CSS', 'JavaScript'],
        techNotes: [
            'Filmdaten als JavaScript-Modul',
            'Karten werden per ES-Module-Import gerendert',
            'Gehostet auf GitHub Pages',
        ],
    },
];

const THEME_SCRIPT = `    <script>try { if (localStorage.getItem('theme') === 'light') document.documentElement.dataset.theme = 'light'; } catch (e) {}</script>`;

const FONT_LINKS = `${THEME_SCRIPT}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap">`;

// PWA: Manifest, Icons und iPhone-Angaben (Home-Bildschirm-App) für jede Seite
const appHead = prefix => `    <link rel="manifest" href="${prefix}manifest.webmanifest">
    <meta name="theme-color" content="#0d1a2d">
    <link rel="icon" href="${prefix}assets/icons/icon.svg" type="image/svg+xml">
    <link rel="icon" href="${prefix}assets/icons/icon-32.png" sizes="32x32" type="image/png">
    <link rel="apple-touch-icon" href="${prefix}assets/icons/apple-touch-icon.png">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black">
    <meta name="apple-mobile-web-app-title" content="Nicolas B.">`;

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const dateDe = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d}. ${MONTHS[m - 1]} ${y}`; };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ext = 'target="_blank" rel="noopener"';

const GITHUB_PATH = 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z';

const STEVE_FACE = [
    ['#2f2010', '#2b1e0e', '#2f2010', '#281c0b', '#271a0a', '#271a0a', '#2b1e0d', '#2b1e0d'],
    ['#2f2010', '#2b1e0e', '#2b1e0e', '#332410', '#422a12', '#3f2a15', '#2b1e0e', '#271c0b'],
    ['#2b1e0d', '#b6896c', '#bd8e72', '#c69680', '#bd8b72', '#bd8e74', '#ac765a', '#342512'],
    ['#aa7d66', '#b4846d', '#aa7d66', '#ad806d', '#9c725c', '#bb8972', '#9c694c', '#9c694c'],
    ['#b4846d', '#ffffff', '#2a28b0', '#b57b67', '#bb8972', '#2a28b0', '#ffffff', '#aa7d66'],
    ['#9c6346', '#b4846d', '#b78272', '#6a4030', '#6a4030', '#be886c', '#a26a47', '#805334'],
    ['#90583c', '#965f40', '#412110', '#8a4a3a', '#8a4a3a', '#412110', '#905e43', '#815539'],
    ['#6f452c', '#6d432a', '#412110', '#3f2010', '#3f2010', '#412110', '#815539', '#815539'],
];

const ZOMBIE_FACE = [
    ['#487a36', '#3f6b2e', '#4a7535', '#3a6630', '#345e29', '#3a6030', '#426d34', '#416232'],
    ['#466e36', '#436c34', '#436c34', '#4a7a3a', '#5a9640', '#5a8d44', '#456c33', '#3a6830'],
    ['#476e36', '#6a9a59', '#6c9a5c', '#7c9e68', '#72995e', '#72975e', '#5f8a4a', '#4a7a3a'],
    ['#628a52', '#6a9658', '#618a52', '#6a8c5c', '#577a48', '#6e995e', '#4e7a3a', '#4e7a3a'],
    ['#6a8f58', '#1c1c1c', '#1c1c1c', '#6a8f50', '#72995e', '#1c1c1c', '#1c1c1c', '#628652'],
    ['#4a7a36', '#6a9658', '#7a9060', '#344f22', '#344f22', '#6a9658', '#4a7a36', '#386a2c'],
    ['#456c33', '#466e30', '#3a6028', '#4a6a30', '#4a6a30', '#345222', '#3f6b2e', '#3a5e2a'],
    ['#345222', '#2e4e20', '#345222', '#345222', '#3c5e2a', '#335826', '#3e6230', '#3a5a2a'],
];

const mergeFaces = (left, right) => left.map((row, y) => [...row.slice(0, 4), ...right[y].slice(4)]);

const colorGrid = (rows, size, x0, y0) => rows.flatMap((row, y) => row.map((color, x) => (
    color ? `<rect x="${x0 + x * size}" y="${y0 + y * size}" width="${size + 0.6}" height="${size + 0.6}" fill="${color}"/>` : ''
))).join('');

const pixels = (rows, palette, size, x0, y0) => rows.flatMap((row, y) => [...row].map((c, x) => (
    palette[c] ? `<rect x="${x0 + x * size}" y="${y0 + y * size}" width="${size + 0.6}" height="${size + 0.6}" fill="${palette[c]}"/>` : ''
))).join('');

const PICKAXE = [
    '................',
    '................',
    '......DDDDD.....',
    '.....DBMCCMDST..',
    '......DKKKCCLO..',
    '..........SMCK..',
    '.........STOCMK.',
    '........SLO.KCK.',
    '.......STO..KCK.',
    '......SLO...KMK.',
    '.....STO....KBK.',
    '....SLO......K..',
    '...STO..........',
    '..SLO...........',
    '..OO............',
    '................',
];
const PICKAXE_PALETTE = { D: '#0d4037', K: '#082521', C: '#28b299', M: '#2ac7ac', B: '#32edcc', S: '#4a3516', T: '#694c20', L: '#8a6628', O: '#291c0b' };

const GRASS_BLOCK = [
    ['#74b44a', '#76b64c', '#73b349', '#66a63c', '#66a63c', '#6faf45', '#5f9f35', '#6cac42', '#7ebe54', '#76b64c', '#6aaa40', '#67a73d', '#69a93f', '#61a137', '#509026', '#6dad43'],
    ['#75b54b', '#6cac42', '#8ab95a', '#81b051', '#83b253', '#593d29', '#68a83e', '#62a238', '#5f9f35', '#93c263', '#90bf60', '#73b349', '#61a137', '#6cac42', '#67a73d', '#6bab41'],
    ['#8dbc5d', '#593d29', '#9ccb6c', '#64a43a', '#69a93f', '#593d29', '#70b046', '#593d29', '#74b44a', '#7fbf55', '#92c162', '#97c667', '#593d29', '#57972d', '#60a036', '#593d29'],
    ['#593d29', '#6c6c6c', '#593d29', '#593d29', '#71b147', '#593d29', '#593d29', '#593d29', '#5f9f35', '#593d29', '#6dad43', '#593d29', '#79553a', '#593d29', '#593d29', '#79553a'],
    ['#966c4a', '#79553a', '#966c4a', '#b9855c', '#593d29', '#966c4a', '#79553a', '#79553a', '#593d29', '#593d29', '#593d29', '#6c6c6c', '#79553a', '#966c4a', '#593d29', '#79553a'],
    ['#79553a', '#593d29', '#966c4a', '#966c4a', '#79553a', '#966c4a', '#593d29', '#593d29', '#593d29', '#79553a', '#79553a', '#593d29', '#79553a', '#79553a', '#79553a', '#b9855c'],
    ['#b9855c', '#79553a', '#79553a', '#79553a', '#878787', '#79553a', '#79553a', '#b9855c', '#b9855c', '#79553a', '#b9855c', '#b9855c', '#79553a', '#966c4a', '#79553a', '#966c4a'],
    ['#79553a', '#79553a', '#b9855c', '#b9855c', '#966c4a', '#966c4a', '#79553a', '#79553a', '#966c4a', '#593d29', '#966c4a', '#966c4a', '#79553a', '#79553a', '#966c4a', '#966c4a'],
    ['#966c4a', '#79553a', '#79553a', '#966c4a', '#79553a', '#966c4a', '#79553a', '#593d29', '#79553a', '#966c4a', '#966c4a', '#79553a', '#79553a', '#79553a', '#593d29', '#79553a'],
    ['#79553a', '#966c4a', '#593d29', '#79553a', '#79553a', '#593d29', '#593d29', '#79553a', '#79553a', '#79553a', '#79553a', '#79553a', '#b9855c', '#b9855c', '#79553a', '#966c4a'],
    ['#79553a', '#966c4a', '#79553a', '#b9855c', '#b9855c', '#79553a', '#b9855c', '#966c4a', '#593d29', '#b9855c', '#b9855c', '#593d29', '#966c4a', '#966c4a', '#878787', '#79553a'],
    ['#966c4a', '#79553a', '#79553a', '#966c4a', '#966c4a', '#b9855c', '#79553a', '#966c4a', '#6c6c6c', '#966c4a', '#966c4a', '#79553a', '#593d29', '#966c4a', '#79553a', '#593d29'],
    ['#79553a', '#593d29', '#966c4a', '#79553a', '#966c4a', '#966c4a', '#b9855c', '#79553a', '#79553a', '#79553a', '#79553a', '#79553a', '#79553a', '#79553a', '#b9855c', '#b9855c'],
    ['#79553a', '#966c4a', '#79553a', '#79553a', '#745844', '#79553a', '#966c4a', '#966c4a', '#79553a', '#593d29', '#b9855c', '#593d29', '#79553a', '#b9855c', '#966c4a', '#966c4a'],
    ['#966c4a', '#79553a', '#593d29', '#b9855c', '#79553a', '#593d29', '#79553a', '#593d29', '#b9855c', '#b9855c', '#79553a', '#966c4a', '#79553a', '#79553a', '#966c4a', '#966c4a'],
    ['#966c4a', '#79553a', '#b9855c', '#966c4a', '#966c4a', '#79553a', '#878787', '#79553a', '#966c4a', '#966c4a', '#79553a', '#79553a', '#966c4a', '#966c4a', '#79553a', '#593d29'],
];

const TRIDENT = [
    ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', '', '', '#f7bb18', '#fffde0', '', '', '', '', ''],
    ['', '', '', '', '', '', '', '', '#f7bb18', '#fffde0', '#ffe056', '', '#ffe056', '#ffffff', '', ''],
    ['', '', '', '', '', '', '', '#f7bb18', '#fffde0', '#ffe056', '', '#ffe056', '#ffffff', '#f7bb18', '', ''],
    ['', '', '', '', '', '', '', '#c68510', '#ffe056', '', '#ffe056', '#ffffff', '#f7bb18', '', '', ''],
    ['', '', '', '', '', '', '', '#a15502', '#edaf07', '#ffe056', '#ffffff', '#f7bb18', '', '#ffe056', '#ffffff', ''],
    ['', '', '', '', '', '', '', '#6b2302', '#d16b06', '#edaf07', '#f7bb18', '', '#ffe056', '#ffffff', '#f7bb18', ''],
    ['', '', '', '', '', '', '', '#752402', '#be6405', '#c96706', '#edaf07', '#ffe056', '#ffffff', '#f7bb18', '', ''],
    ['', '', '', '', '', '', '#f28518', '#e9b115', '#752402', '#6b2302', '#a15502', '#be7103', '#eb9b04', '', '', ''],
    ['', '', '', '', '', '#ea8117', '#e9b115', '#993203', '', '', '', '', '', '', '', ''],
    ['', '', '', '', '#e27c16', '#f2b818', '#993203', '', '', '', '', '', '', '', '', ''],
    ['', '', '', '#dd7a16', '#f2b818', '#993203', '', '', '', '', '', '', '', '', '', ''],
    ['', '', '#d37415', '#e9b115', '#993203', '', '', '', '', '', '', '', '', '', '', ''],
    ['', '#cc7014', '#e9b115', '#993203', '', '', '', '', '', '', '', '', '', '', '', ''],
    ['#c66d13', '#e9b115', '#993203', '', '', '', '', '', '', '', '', '', '', '', '', ''],
    ['#752802', '#993203', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
];
const BIG_MAC = [
    ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '#c89461', '#c89461', '#c89461', '#c89461', '', '', '', '', '', ''],
    ['', '', '', '', '#c89461', '#c89461', '#f5ece2', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#c89461', '#c89461', '', '', '', ''],
    ['', '', '', '#c89461', '#e5b380', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#eedecd', '#e1ae7a', '#e1ae7a', '#c89461', '', '', ''],
    ['', '', '#c89461', '#e9ba8b', '#e9ba8b', '#e5b380', '#eedecd', '#e1ae7a', '#e5b380', '#e5b380', '#e5b380', '#eedecd', '#e9ba8b', '#c89461', '', ''],
    ['', '', '#c89461', '#e9c49e', '#f5ece2', '#e9ba8b', '#e5b380', '#e5b380', '#e9ba8b', '#f5ece2', '#e9c49e', '#e9c49e', '#e9c49e', '#c89461', '', ''],
    ['', '', '', '#a97644', '#a97644', '#a97644', '#a97644', '#a3703e', '#a3703e', '#a3703e', '#a3703e', '#93663a', '#93663a', '', '', ''],
    ['', '', '', '#99cd91', '#99cd91', '#99cd91', '#99cd91', '#99cd91', '#99cd91', '#99cd91', '#99cd91', '#99cd91', '#99cd91', '', '', ''],
    ['', '', '#c89461', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e1ae7a', '#c89461', '', ''],
    ['', '', '#ffd000', '#ffd000', '#ffd000', '#ffd000', '#ffd000', '#ffd000', '#ffd000', '#ffd000', '#eec200', '#eec200', '#eec200', '#eec200', '', ''],
    ['', '#ffd000', '', '#a97644', '#a97644', '#a97644', '#a97644', '#a3703e', '#a3703e', '#a3703e', '#a3703e', '#93663a', '#93663a', '', '#eec200', ''],
    ['', '', '', '#93663a', '#93663a', '#93663a', '#93663a', '#93663a', '#a97644', '#a97644', '#a97644', '#a97644', '#93663a', '', '', ''],
    ['', '', '#c89461', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e9ba8b', '#e1ae7a', '#c89461', '', ''],
    ['', '', '#c89461', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#e1ae7a', '#c89461', '', ''],
    ['', '', '', '#c89461', '#c89461', '#c89461', '#c89461', '#c89461', '#c89461', '#c89461', '#c89461', '#c89461', '#c89461', '', '', ''],
];

// Fledermaus des Batsignals: halbe Kontur aus dem Batverse (BAT_SIGNAL_PTS in js/gotham/gotham-polizei.js), gespiegelt
const BAT_SIGNAL_PTS = [[0, -0.16], [0.05, -0.3], [0.09, -0.18], [0.3, -0.24], [0.62, -0.34], [1, -0.05], [0.78, 0.02], [0.66, 0.24], [0.5, 0.08], [0.36, 0.3], [0.22, 0.12], [0, 0.36]];
const batPath = (cx, cy, w) => {
    const s = w / 2, r = v => +v.toFixed(2);
    const right = BAT_SIGNAL_PTS.map(([x, y]) => [cx + x * s, cy + y * s]);
    const left = BAT_SIGNAL_PTS.slice(0, -1).reverse().map(([x, y]) => [cx - x * s, cy + y * s]);
    return 'M' + [...right, ...left].map(([x, y]) => `${r(x)} ${r(y)}`).join('L') + 'Z';
};

const ART = {
    'swan-calisthenics': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <defs><radialGradient id="glow-swan"><stop offset="0" stop-color="#ff6b6b" stop-opacity=".55"/><stop offset="1" stop-color="#ff6b6b" stop-opacity="0"/></radialGradient></defs>
        <circle cx="120" cy="62" r="62" fill="url(#glow-swan)"/>
        <rect x="46" y="22" width="10" height="112" rx="5" fill="#8fa4c4"/>
        <rect x="184" y="22" width="10" height="112" rx="5" fill="#8fa4c4"/>
        <rect x="40" y="20" width="160" height="10" rx="5" fill="#e9eef6"/>
        <path d="M104 25 L112 52 M136 25 L128 52" stroke="#ffd43b" stroke-width="9" stroke-linecap="round"/>
        <circle cx="120" cy="46" r="11" fill="#ffd43b"/>
        <rect x="108" y="56" width="24" height="38" rx="12" fill="#e63946"/>
        <path d="M113 92 L108 124 M127 92 L132 124" stroke="#e9eef6" stroke-width="9" stroke-linecap="round"/>
    </svg>`,
    'minecraft-skin-merger': `<svg viewBox="0 0 240 140" aria-hidden="true">
        ${colorGrid(mergeFaces(STEVE_FACE, ZOMBIE_FACE), 13, 68, 18)}
        <rect x="117" y="10" width="6" height="120" fill="#ffd43b"/>
    </svg>`,
    gamehub: `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="36" y="19" width="168" height="104" rx="12" fill="#4a1fbf"/>
        <rect x="36" y="14" width="168" height="104" rx="12" fill="#f8f6ff"/>
        <circle cx="50" cy="28" r="3.5" fill="#ff6b6b"/><circle cx="61" cy="28" r="3.5" fill="#ffd43b"/><circle cx="72" cy="28" r="3.5" fill="#a9e34b"/>
        <rect x="84" y="24" width="106" height="8" rx="4" fill="#e2d9ff"/>
        <rect x="46" y="44" width="44" height="60" rx="8" fill="#183153"/>
        ${pixels([
            '......',
            '.....a',
            '......',
            'sss..h',
            '..s..s',
            '..ssss',
        ], { s: '#a9e34b', h: '#d8f5a2', a: '#ff6b6b' }, 6, 50, 56)}
        <rect x="98" y="44" width="44" height="60" rx="8" fill="#ffd43b"/>
        <rect x="104" y="52" width="14" height="14" rx="3" fill="#fff3bf"/><rect x="122" y="52" width="14" height="14" rx="3" fill="#ffa94d"/>
        <rect x="104" y="70" width="14" height="14" rx="3" fill="#ffa94d"/><rect x="122" y="70" width="14" height="14" rx="3" fill="#fff3bf"/>
        <text x="120" y="98" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11" font-weight="900" fill="#183153">2048</text>
        <rect x="150" y="44" width="44" height="60" rx="8" fill="#ff6b6b"/>
        <rect x="158" y="54" width="28" height="40" rx="5" fill="#ffffff"/>
        <text x="172" y="83" text-anchor="middle" font-family="Nunito, sans-serif" font-size="24" font-weight="900" fill="#ff6b6b">?</text>
        <g transform="rotate(-10 196 114)">
            <rect x="164" y="103" width="64" height="30" rx="15" fill="#c7b8ff"/>
            <rect x="164" y="99" width="64" height="30" rx="15" fill="#ffffff"/>
            <rect x="174" y="111" width="14" height="5" rx="2" fill="#6c3ce9"/>
            <rect x="178.5" y="106.5" width="5" height="14" rx="2" fill="#6c3ce9"/>
            <circle cx="210" cy="110" r="4" fill="#ff6b6b"/>
            <circle cx="218" cy="118" r="4" fill="#ffd43b"/>
        </g>
        <path d="M24 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd43b"/>
        <path d="M214 22l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".8"/>
    </svg>`,
    'm346-lernhilfe': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="40" y="28" width="132" height="104" rx="14" fill="#c3c6d1"/>
        <rect x="40" y="22" width="132" height="104" rx="14" fill="#ffffff"/>
        <rect x="54" y="36" width="72" height="7" rx="3.5" fill="#183153"/>
        <rect x="54" y="48" width="104" height="5" rx="2.5" fill="#c3c6d1"/>
        <rect x="54" y="60" width="104" height="16" rx="8" fill="#edf2ff"/>
        <circle cx="66" cy="68" r="5" fill="none" stroke="#91a7ff" stroke-width="2.4"/>
        <rect x="78" y="66" width="52" height="4" rx="2" fill="#c3c6d1"/>
        <rect x="54" y="80" width="104" height="16" rx="8" fill="#d3f9d8"/>
        <circle cx="66" cy="88" r="6" fill="#40c057"/>
        <path d="M62.8 88l2.4 2.4 4-4.6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="78" y="86" width="64" height="4" rx="2" fill="#8ce99a"/>
        <rect x="54" y="100" width="104" height="16" rx="8" fill="#edf2ff"/>
        <circle cx="66" cy="108" r="5" fill="none" stroke="#91a7ff" stroke-width="2.4"/>
        <rect x="78" y="106" width="40" height="4" rx="2" fill="#c3c6d1"/>
        <g fill="#ffffff">
            <circle cx="186" cy="52" r="13"/><circle cx="203" cy="43" r="17"/><circle cx="220" cy="54" r="12"/><rect x="186" y="52" width="34" height="13" rx="6.5"/>
        </g>
        <path d="M203 46v13M197.5 54l5.5 5.5 5.5-5.5" fill="none" stroke="#3b5bdb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="198" cy="100" r="15" fill="#ffd43b"/>
        <path d="M191 100l5 5 9-10" fill="none" stroke="#183153" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M24 26l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".8"/>
        <circle cx="26" cy="92" r="3" fill="#ffd43b"/>
    </svg>`,
    learn: `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="32" y="14" width="176" height="26" rx="13" fill="#ffffff"/>
        <circle cx="52" cy="27" r="6" fill="none" stroke="#a61e4d" stroke-width="2.6"/>
        <path d="M56.5 31.5l5 5" stroke="#a61e4d" stroke-width="2.6" stroke-linecap="round"/>
        <rect x="70" y="24" width="64" height="6" rx="3" fill="#ffdeeb"/>
        <g transform="rotate(-6 56 88)">
            <rect x="22" y="58" width="68" height="64" rx="12" fill="#1864ab"/>
            <rect x="22" y="53" width="68" height="64" rx="12" fill="#74c0fc"/>
            <g fill="#ffffff"><circle cx="45" cy="80" r="8"/><circle cx="55" cy="75" r="10"/><circle cx="67" cy="81" r="7"/><rect x="45" y="80" width="22" height="8" rx="4"/></g>
            <rect x="34" y="100" width="44" height="6" rx="3" fill="#ffffff" opacity=".5"/><rect x="34" y="100" width="26" height="6" rx="3" fill="#ffffff"/>
        </g>
        <rect x="86" y="54" width="68" height="68" rx="12" fill="#2b8a3e"/>
        <rect x="86" y="49" width="68" height="68" rx="12" fill="#8ce99a"/>
        <path d="M110 72l-10 11 10 11M130 72l10 11-10 11M124 68l-8 30" fill="none" stroke="#183153" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="98" y="104" width="44" height="6" rx="3" fill="#183153" opacity=".25"/><rect x="98" y="104" width="34" height="6" rx="3" fill="#183153"/>
        <g transform="rotate(6 184 88)">
            <rect x="150" y="58" width="68" height="64" rx="12" fill="#e0a800"/>
            <rect x="150" y="53" width="68" height="64" rx="12" fill="#ffd43b"/>
            <rect x="162" y="65" width="44" height="29" rx="5" fill="#183153"/>
            <path d="M166 68.5Q176 66 184 71V90Q176 86 166 88.5Z" fill="#ffffff"/>
            <path d="M202 68.5Q192 66 184 71V90Q192 86 202 88.5Z" fill="#e9ecef"/>
            <path d="M170 75Q175 73.5 180 76M170 80.5Q175 79 180 81.5M188 76Q193 73.5 198 75M188 81.5Q193 79 198 80.5" fill="none" stroke="#adb5bd" stroke-width="2" stroke-linecap="round"/>
            <path d="M194 64.5h6v14l-3-2.6-3 2.6z" fill="#ff6b6b"/>
            <rect x="162" y="100" width="44" height="6" rx="3" fill="#183153" opacity=".25"/><rect x="162" y="100" width="12" height="6" rx="3" fill="#183153"/>
        </g>
        <circle cx="118" cy="128" r="7" fill="#a9e34b"/>
        <path d="M114.5 128l2.5 2.5 4.5-5" fill="none" stroke="#183153" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M20 22l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".8"/>
        <path d="M222 126l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".8"/>
    </svg>`,
    batverse: `<svg viewBox="0 0 240 140" aria-hidden="true">
        <defs>
            <radialGradient id="bv-glow"><stop offset="0" stop-color="#ffecaa"/><stop offset=".62" stop-color="#ffe28c" stop-opacity=".85"/><stop offset="1" stop-color="#ffe28c" stop-opacity="0"/></radialGradient>
            <linearGradient id="bv-beam" gradientUnits="userSpaceOnUse" x1="164" y1="74" x2="118" y2="50"><stop offset="0" stop-color="#fff1c0" stop-opacity=".85"/><stop offset="1" stop-color="#fff1c0" stop-opacity=".22"/></linearGradient>
        </defs>
        <path d="M164 74L96 50L142 64Z" fill="url(#bv-beam)"/>
        <ellipse cx="118" cy="40" rx="44" ry="27" fill="url(#bv-glow)"/>
        <path d="${batPath(118, 41, 54)}" fill="#000000"/>
        <g fill="#262b3d">
            <rect x="0" y="92" width="22" height="48"/><rect x="22" y="80" width="18" height="60"/><rect x="40" y="100" width="20" height="40"/>
            <rect x="60" y="88" width="16" height="52"/><rect x="76" y="108" width="28" height="32"/><rect x="104" y="102" width="32" height="38"/>
            <rect x="136" y="90" width="18" height="50"/><rect x="154" y="76" width="20" height="64"/><rect x="174" y="98" width="22" height="42"/>
            <rect x="196" y="86" width="16" height="54"/><rect x="212" y="96" width="28" height="44"/>
        </g>
        <rect x="160" y="71" width="10" height="5" rx="2" fill="#4a4f66"/>
        <g fill="#ffd43b" opacity=".85">
            <rect x="26" y="88" width="4" height="5"/><rect x="32" y="100" width="4" height="5"/><rect x="5" y="102" width="4" height="5"/><rect x="13" y="114" width="4" height="5"/>
            <rect x="64" y="96" width="4" height="5"/><rect x="66" y="112" width="4" height="5"/><rect x="108" y="110" width="4" height="5"/><rect x="124" y="118" width="4" height="5"/>
            <rect x="158" y="86" width="4" height="5"/><rect x="164" y="102" width="4" height="5"/><rect x="140" y="100" width="4" height="5"/><rect x="180" y="108" width="4" height="5"/>
            <rect x="200" y="96" width="4" height="5"/><rect x="218" y="106" width="4" height="5"/><rect x="226" y="118" width="4" height="5"/>
        </g>
        <path d="M30 22l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".7"/>
        <path d="M206 30l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".7"/>
    </svg>`,
    platformer: `<svg viewBox="0 0 240 140" aria-hidden="true">
        <g fill="#9a6232">
            <rect x="10" y="100" width="62" height="36" rx="4"/><rect x="96" y="84" width="48" height="52" rx="4"/><rect x="168" y="68" width="62" height="68" rx="4"/>
        </g>
        <g fill="#5cbf3a">
            <rect x="10" y="100" width="62" height="9" rx="4"/><rect x="96" y="84" width="48" height="9" rx="4"/><rect x="168" y="68" width="62" height="9" rx="4"/>
        </g>
        <g fill="#7a4a21">
            <rect x="22" y="116" width="8" height="8"/><rect x="48" y="122" width="8" height="8"/><rect x="108" y="106" width="8" height="8"/><rect x="124" y="120" width="8" height="8"/><rect x="186" y="92" width="8" height="8"/><rect x="208" y="108" width="8" height="8"/>
        </g>
        <path d="M76 134l5-14 5 14zM86 134l5-14 5 14z" fill="#dee2e6"/>
        <path d="M146 134l5-14 5 14zM156 134l5-14 5 14z" fill="#dee2e6"/>
        <path d="M60 78Q84 44 104 68" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7" opacity=".85"/>
        <path d="M120 38l3.2 7 7.6.8-5.7 5 1.7 7.5-6.8-3.9-6.8 3.9 1.7-7.5-5.7-5 7.6-.8z" fill="#ffd43b"/>
        <g transform="translate(78 56) rotate(-18)">
            <path d="M0 22L-9 34M0 22L9 30" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" fill="none"/>
            <rect x="-7" y="6" width="14" height="19" rx="6" fill="#ff6b6b"/>
            <circle cx="0" cy="0" r="8" fill="#ffd43b"/>
            <path d="M-7 12L-15 6M7 12L15 18" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        </g>
        <path d="M30 24l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".8"/>
        <path d="M208 30l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".8"/>
    </svg>`,
    'casino-tycoon': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="64" y="22" width="112" height="100" rx="10" fill="#000" opacity=".3" transform="translate(0 4)"/>
        <rect x="64" y="22" width="112" height="100" rx="10" fill="#c92a2a"/>
        <rect x="64" y="22" width="112" height="20" rx="10" fill="#ffd43b"/>
        <text x="120" y="37" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="13" fill="#7a1010">CASINO</text>
        <rect x="76" y="50" width="88" height="40" rx="6" fill="#fff8e6"/>
        <text x="90" y="79" text-anchor="middle" font-size="24" fill="#c92a2a">7</text>
        <text x="120" y="79" text-anchor="middle" font-size="24" fill="#c92a2a">7</text>
        <text x="150" y="79" text-anchor="middle" font-size="24" fill="#c92a2a">7</text>
        <circle cx="152" cy="106" r="8" fill="#ffd43b"/><rect x="80" y="100" width="40" height="10" rx="5" fill="#7a1010"/>
        <circle cx="38" cy="100" r="16" fill="#1c7c4a"/><circle cx="38" cy="100" r="16" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/><circle cx="38" cy="100" r="7" fill="#fff"/>
        <circle cx="206" cy="92" r="16" fill="#3b5bdb"/><circle cx="206" cy="92" r="16" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/><circle cx="206" cy="92" r="7" fill="#fff"/>
        <path d="M30 34l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#ffd43b"/>
        <path d="M208 40l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#ffd43b"/>
    </svg>`,
    soundtracks: `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="70" y="18" width="100" height="100" rx="14" fill="#000" opacity=".35" transform="translate(0 4)"/>
        <defs><linearGradient id="sg-cover" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2a6d"/><stop offset="1" stop-color="#05d9e8"/></linearGradient></defs>
        <rect x="70" y="18" width="100" height="100" rx="14" fill="url(#sg-cover)"/>
        <circle cx="120" cy="68" r="30" fill="#0b0d1a" opacity=".85"/>
        <path d="M110 52v32l28-16z" fill="#fff"/>
        <path d="M24 70h6M36 56v28M48 62v16M58 48v44" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
        <path d="M182 48v44M194 58v24M206 42v56M216 62v16" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
        <circle cx="30" cy="112" r="3" fill="#ffd43b"/><circle cx="212" cy="24" r="3" fill="#ffd43b"/>
    </svg>`,
    'shooting-gallery': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="0" y="104" width="240" height="36" fill="#000" opacity=".25"/>
        <circle cx="70" cy="62" r="40" fill="#fff"/><circle cx="70" cy="62" r="40" fill="none" stroke="#fff" stroke-width="2"/>
        <circle cx="70" cy="62" r="32" fill="#e8705a"/><circle cx="70" cy="62" r="22" fill="#fff"/><circle cx="70" cy="62" r="13" fill="#e8705a"/><circle cx="70" cy="62" r="5" fill="#ffd43b"/>
        <rect x="116" y="70" width="26" height="34" rx="4" fill="#a9d6ea"/><rect x="123" y="58" width="12" height="14" rx="3" fill="#a9d6ea"/>
        <rect x="156" y="78" width="26" height="26" rx="4" fill="#f2b84b"/><ellipse cx="169" cy="78" rx="13" ry="4" fill="#ffd97a"/>
        <circle cx="206" cy="44" r="14" fill="#ffd43b"/><circle cx="206" cy="44" r="7" fill="#e8705a"/>
        <path d="M70 62l30-28M96 28l6 3 1 6" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>
    </svg>`,
    random: `<svg viewBox="0 0 240 140" aria-hidden="true">
        <ellipse cx="92" cy="92" rx="26" ry="3.6" fill="#7a2b90" opacity=".45"/>
        <ellipse cx="152" cy="88" rx="21" ry="3.2" fill="#7a2b90" opacity=".45"/>
        <g transform="translate(22.4 -9.2) scale(.8) rotate(-12 82 74)">
            <rect x="46" y="46" width="72" height="72" rx="16" fill="#8a2fa3"/>
            <rect x="46" y="42" width="72" height="72" rx="16" fill="#d9c4e6"/>
            <rect x="46" y="38" width="72" height="72" rx="16" fill="#ffffff"/>
            <rect x="46" y="38" width="72" height="72" rx="16" fill="none" stroke="#efe2f6" stroke-width="3"/>
            <path d="M54 100a8 8 0 0 0 8 6h40a8 8 0 0 0 8-8v-4a14 14 0 0 1-14 8z" fill="#f1e6f8"/>
            <path d="M54 54a8 8 0 0 1 8-8h22" fill="none" stroke="#f6eefb" stroke-width="3.5" stroke-linecap="round"/>
            <g fill="#ae3ec9">
                <circle cx="64" cy="56" r="7"/><circle cx="100" cy="56" r="7"/><circle cx="82" cy="74" r="7"/>
                <circle cx="64" cy="92" r="7"/><circle cx="100" cy="92" r="7"/>
            </g>
            <g fill="#8a2fa3">
                <path d="M57.4 58.6a7 7 0 0 0 11.4 3.8 7 7 0 0 1-11.4-3.8z"/><path d="M93.4 58.6a7 7 0 0 0 11.4 3.8 7 7 0 0 1-11.4-3.8z"/><path d="M75.4 76.6a7 7 0 0 0 11.4 3.8 7 7 0 0 1-11.4-3.8z"/>
                <path d="M57.4 94.6a7 7 0 0 0 11.4 3.8 7 7 0 0 1-11.4-3.8z"/><path d="M93.4 94.6a7 7 0 0 0 11.4 3.8 7 7 0 0 1-11.4-3.8z"/>
            </g>
            <g fill="#d27be6">
                <circle cx="62" cy="54" r="2"/><circle cx="98" cy="54" r="2"/><circle cx="80" cy="72" r="2"/><circle cx="62" cy="90" r="2"/><circle cx="98" cy="90" r="2"/>
            </g>
        </g>
        <g transform="translate(14.8 -12) scale(.8) rotate(14 170 80)">
            <rect x="140" y="58" width="58" height="58" rx="13" fill="#c96a00"/>
            <rect x="140" y="55" width="58" height="58" rx="13" fill="#f0a500"/>
            <rect x="140" y="51" width="58" height="58" rx="13" fill="#ffd43b"/>
            <rect x="140" y="51" width="58" height="58" rx="13" fill="none" stroke="#ffe27a" stroke-width="3"/>
            <path d="M147 98a7 7 0 0 0 7 5h32a7 7 0 0 0 7-7v-3a11 11 0 0 1-11 7z" fill="#f7bf1c"/>
            <path d="M147 63a7 7 0 0 1 7-7h18" fill="none" stroke="#fff0a8" stroke-width="3" stroke-linecap="round"/>
            <g fill="#183153">
                <circle cx="155" cy="66" r="6"/><circle cx="169" cy="80" r="6"/><circle cx="183" cy="94" r="6"/>
            </g>
            <g fill="#4b6f9e">
                <circle cx="153.2" cy="64.2" r="1.8"/><circle cx="167.2" cy="78.2" r="1.8"/><circle cx="181.2" cy="92.2" r="1.8"/>
            </g>
        </g>
        <circle cx="124" cy="20" r="8" fill="#ff6b6b"/><circle cx="124" cy="20" r="3.6" fill="#ffe3e3"/>
        <path d="M30 56l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd43b"/>
        <path d="M208 30l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".8"/>
        <text x="204" y="84" text-anchor="middle" font-family="Nunito, sans-serif" font-size="16" font-weight="900" fill="#ffffff" opacity=".85">?</text>
        <text x="120" y="124" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="32" font-weight="700" letter-spacing="-1" fill="#ecebe6">random<tspan fill="#ff8a4c">.</tspan></text>
    </svg>`,
    'modul-320': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <path d="M120 55V72M54 72H186M54 72V86M186 72V86" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M120 55L112.5 67H127.5Z" fill="#ffffff" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
        <rect x="80" y="14" width="80" height="44" rx="9" fill="#b84408"/>
        <rect x="80" y="10" width="80" height="44" rx="9" fill="#ffffff"/>
        <path d="M80 19a9 9 0 0 1 9-9h62a9 9 0 0 1 9 9v7H80z" fill="#ffd43b"/>
        <rect x="91" y="33" width="46" height="4" rx="2" fill="#c3c6d1"/><rect x="91" y="42" width="32" height="4" rx="2" fill="#dfe1e6"/>
        <rect x="14" y="90" width="80" height="40" rx="9" fill="#b84408"/>
        <rect x="14" y="86" width="80" height="40" rx="9" fill="#ffffff"/>
        <path d="M14 95a9 9 0 0 1 9-9h62a9 9 0 0 1 9 9v5H14z" fill="#ffc9c9"/>
        <rect x="25" y="108" width="44" height="4" rx="2" fill="#c3c6d1"/><rect x="25" y="116" width="30" height="4" rx="2" fill="#dfe1e6"/>
        <rect x="146" y="90" width="80" height="40" rx="9" fill="#b84408"/>
        <rect x="146" y="86" width="80" height="40" rx="9" fill="#ffffff"/>
        <path d="M146 95a9 9 0 0 1 9-9h62a9 9 0 0 1 9 9v5H146z" fill="#74c0fc"/>
        <rect x="157" y="108" width="44" height="4" rx="2" fill="#c3c6d1"/><rect x="157" y="116" width="30" height="4" rx="2" fill="#dfe1e6"/>
        <circle cx="200" cy="30" r="12" fill="#a9e34b"/>
        <path d="M194 30l4.5 4.5 8-9" fill="none" stroke="#183153" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="181" cy="52" r="6.5" fill="none" stroke="#ffffff" stroke-width="2.4" opacity=".7"/>
        <path d="M40 24l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".8"/>
        <circle cx="30" cy="58" r="3" fill="#ffd43b"/>
    </svg>`,
    'minecraft-creations': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <g transform="rotate(-8 50 52)">
            <rect x="22" y="30" width="56" height="56" rx="14" fill="#e0a800"/>
            <rect x="22" y="24" width="56" height="56" rx="14" fill="#ffd43b"/>
            ${pixels(PICKAXE, PICKAXE_PALETTE, 3.2, 22.8, 24.8)}
        </g>
        <g transform="rotate(8 190 52)">
            <rect x="162" y="30" width="56" height="56" rx="14" fill="#f09a9a"/>
            <rect x="162" y="24" width="56" height="56" rx="14" fill="#ffc9c9"/>
            ${colorGrid(STEVE_FACE, 5, 170, 32)}
        </g>
        <rect x="85" y="16" width="70" height="70" rx="18" fill="#c3c6d1"/>
        <rect x="85" y="10" width="70" height="70" rx="18" fill="#ffffff"/>
        <clipPath id="mc-block-clip"><rect x="93" y="18" width="54" height="54" rx="10"/></clipPath>
        <g clip-path="url(#mc-block-clip)">${colorGrid(GRASS_BLOCK, 3.375, 93, 18)}</g>
        <rect x="78" y="96" width="36" height="36" rx="10" fill="#4a9fe0"/>
        <rect x="78" y="93" width="36" height="36" rx="10" fill="#74c0fc"/>
        ${colorGrid(TRIDENT, 1.95, 81.4, 94.4)}
        <rect x="126" y="96" width="36" height="36" rx="10" fill="#c3c6d1"/>
        <rect x="126" y="93" width="36" height="36" rx="10" fill="#ffffff"/>
        ${colorGrid(BIG_MAC, 1.95, 128.4, 93.5)}
        <g transform="translate(120 45) scale(1.6) translate(-120 -114)">
            <g transform="translate(0 1.2)" opacity=".45"><path d="M120 105.5v11M114.5 111.5l5.5 5.5 5.5-5.5M110.5 118.5v1.5a2.5 2.5 0 0 0 2.5 2.5h14a2.5 2.5 0 0 0 2.5-2.5v-1.5" fill="none" stroke="#183153" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
            <path d="M120 105.5v11M114.5 111.5l5.5 5.5 5.5-5.5M110.5 118.5v1.5a2.5 2.5 0 0 0 2.5 2.5h14a2.5 2.5 0 0 0 2.5-2.5v-1.5" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <path transform="translate(42 110) scale(.7) translate(-32 -110)" d="M32 98C33.5 106 36 108.5 44 110C36 111.5 33.5 114 32 122C30.5 114 28 111.5 20 110C28 108.5 30.5 106 32 98Z" fill="#ffd43b" stroke="#ffd43b" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M214 8l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".8"/>
        <path d="M26 14l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffffff" opacity=".8"/>
    </svg>`,
    strategiespiel: `<svg viewBox="0 0 240 140" aria-hidden="true">
        <g fill="#a5e0f2" opacity=".5">
            <path d="M16 40l6-3 6 3v1.5l-6-3-6 3z"/><path d="M200 30l6-3 6 3v1.5l-6-3-6 3z"/><path d="M214 116l5-2.5 5 2.5v1.5l-5-2.5-5 2.5z"/>
        </g>
        <g transform="translate(18 110)">
            <path d="M0 0h26l-5 7H5z" fill="#8b5a2b"/>
            <path d="M13 -1V-26" stroke="#2b3445" stroke-width="1.6"/>
            <path d="M13.8 -25L25 -4H13.8z" fill="#f1f3f5"/><path d="M12.2 -21L4 -4H12.2z" fill="#c5ccd6"/>
        </g>
        <g transform="translate(37.5 -13.5) scale(1.65)">
            <path d="M8 62L50 83L50 88L8 67Z" fill="#23709d"/>
            <path d="M50 83L92 62L92 67L50 88Z" fill="#1b5a80"/>
            <path d="M8 62L50 41L92 62L50 83Z" fill="#2f8fc6"/>
            <path d="M19 64L50 48.5L81 64L50 79.5Z" fill="#5cc3dd"/>
            <path d="M24 57L50 70L50 77L24 64Z" fill="#7a5839"/>
            <path d="M50 70L76 57L76 64L50 77Z" fill="#5f4430"/>
            <path d="M24 57L50 44L76 57L50 70Z" fill="#8cc657"/>
            <path d="M47.5 55L55 58.75L55 39.75L47.5 36Z" fill="#f1f3f5"/>
            <path d="M55 58.75L62.5 55L62.5 36L55 39.75Z" fill="#c5ccd6"/>
            <path d="M50.05 48.3L52.45 49.5L52.45 44.18L50.05 42.98Z" fill="#3d4a5c"/>
            <path d="M57.25 57.63L59.65 56.43L59.65 49.58L57.25 50.79Z" fill="#6b4a2b"/>
            <path d="M45.25 36L55 40.88L55 23Z" fill="#f59f00"/>
            <path d="M55 40.88L64.75 36L55 23Z" fill="#c77700"/>
            <path d="M54.45 24L55.55 24L55.55 13L54.45 13Z" fill="#2b3445"/>
            <path d="M55.55 13L64.5 15.4L55.55 17.8Z" fill="#f03e3e"/>
            <path d="M30 57.5L36 60.2L36 45.94Z" fill="#58a64b"/><path d="M36 60.2L42 57.5L36 45.94Z" fill="#3c8c3c"/>
            <path d="M31.56 51.04L36 53.04L36 40.5Z" fill="#58a64b"/><path d="M36 53.04L40.44 51.04L36 40.5Z" fill="#3c8c3c"/>
            <path d="M62.5 59.5L67 61.53L67 51.34Z" fill="#58a64b"/><path d="M67 61.53L71.5 59.5L67 51.34Z" fill="#3c8c3c"/>
            <path d="M63.67 54.94L67 56.44L67 47.5Z" fill="#58a64b"/><path d="M67 56.44L70.33 54.94L67 47.5Z" fill="#3c8c3c"/>
            <path d="M38 63L43 65.25L43 54.16Z" fill="#58a64b"/><path d="M43 65.25L48 63L43 54.16Z" fill="#3c8c3c"/>
            <path d="M39.3 58.06L43 59.73L43 50Z" fill="#58a64b"/><path d="M43 59.73L46.7 58.06L43 50Z" fill="#3c8c3c"/>
        </g>
    </svg>`,
    'watch-shop': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <path d="M100 6h40l-4 30h-32zM104 104h32l4 30h-40z" fill="#b8913f"/>
        <path d="M104 12h32M104 22h32M106 114h28M105 124h30" stroke="#8a6a26" stroke-width="2"/>
        <circle cx="120" cy="74" r="40" fill="#8a6a26"/>
        <circle cx="120" cy="70" r="40" fill="#e2c07a"/>
        <rect x="158" y="65" width="8" height="10" rx="2" fill="#b8913f"/>
        <circle cx="120" cy="70" r="32" fill="#1c1914"/>
        <g stroke="#e2c07a" stroke-width="3" stroke-linecap="round">
            <path d="M120 44v5M120 91v5M94 70h5M141 70h5"/>
            <path d="M133 47.5l-1.5 2.6M143.5 57l-2.6 1.5M143.5 83l-2.6-1.5M133 92.5l-1.5-2.6M107 92.5l1.5-2.6M96.5 83l2.6-1.5M96.5 57l2.6 1.5M107 47.5l1.5 2.6" stroke-width="2"/>
        </g>
        <path d="M120 52l2.5 5-2.5 5-2.5-5z" fill="#74c0fc"/>
        <path d="M120 70L106 62" stroke="#f1e3c2" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M120 70L136 58" stroke="#f1e3c2" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M120 70v20" stroke="#ff6b6b" stroke-width="1.2" stroke-linecap="round"/>
        <circle cx="120" cy="70" r="3" fill="#e2c07a"/>
        <path d="M84 118a50 12 0 0 0 72 0" fill="none" stroke="#a9e34b" stroke-width="3" stroke-linecap="round"/>
        <path d="M156 118l-7-2 3 7z" fill="#a9e34b"/>
        <circle cx="42" cy="44" r="9" fill="#d9a383"/><circle cx="42" cy="70" r="9" fill="#e2c07a"/><circle cx="42" cy="96" r="9" fill="#c9ccd0"/>
        <circle cx="42" cy="70" r="13" fill="none" stroke="#ffffff" stroke-width="2.5"/>
        <path d="M184 62h34l-4 42h-26z" fill="#ffffff"/>
        <path d="M193 62v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#ffffff" stroke-width="3"/>
        <rect x="190" y="76" width="22" height="12" rx="3" fill="#e2c07a"/>
        <text x="201" y="85.5" text-anchor="middle" font-family="Nunito, sans-serif" font-size="8" font-weight="900" fill="#1c1914">CHF</text>
    </svg>`,
    'jarvis-mobile': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <defs><radialGradient id="glow-jarvis-mobile"><stop offset="0" stop-color="#4dd4ff" stop-opacity=".75"/><stop offset="1" stop-color="#4dd4ff" stop-opacity="0"/></radialGradient></defs>
        <rect x="92" y="12" width="56" height="124" rx="12" fill="#c98a12"/>
        <rect x="92" y="8" width="56" height="124" rx="12" fill="#16202c"/>
        <rect x="97" y="15" width="46" height="110" rx="7" fill="#0a1018"/>
        <rect x="112" y="18" width="16" height="3.5" rx="1.75" fill="#16202c"/>
        <circle cx="120" cy="62" r="24" fill="url(#glow-jarvis-mobile)"/>
        <circle cx="120" cy="62" r="16" fill="none" stroke="#4dd4ff" stroke-width="3" stroke-dasharray="7 4"/>
        <circle cx="120" cy="62" r="10" fill="none" stroke="#a5ecff" stroke-width="2.5"/>
        <circle cx="120" cy="62" r="5" fill="#e9fbff"/>
        <g fill="#4dd4ff">
            <rect x="104" y="98" width="4" height="8" rx="2"/><rect x="110" y="94" width="4" height="16" rx="2"/><rect x="116" y="96" width="4" height="12" rx="2"/>
            <rect x="122" y="92" width="4" height="20" rx="2"/><rect x="128" y="96" width="4" height="12" rx="2"/><rect x="134" y="99" width="4" height="6" rx="2"/>
        </g>
        <rect x="10" y="26" width="74" height="28" rx="14" fill="#ffffff"/>
        <path d="M72 52l14 8-4-12z" fill="#ffffff"/>
        <text x="47" y="44.5" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11" font-weight="900" fill="#3a2200">Hey Jarvis</text>
        <circle cx="190" cy="96" r="20" fill="#ffffff"/>
        <path d="M190 84v15M183.5 92.5l6.5 6.5 6.5-6.5" fill="none" stroke="#3a2200" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M181 103.5h18" stroke="#3a2200" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M200 32l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffffff" opacity=".85"/>
    </svg>`,
    adventskalender: `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="40" y="29" width="34" height="36" rx="5" fill="#0f1a2e" opacity=".35"/>
        <rect x="40" y="26" width="34" height="36" rx="5" fill="#a8262b"/>
        <text x="57" y="50" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#fdf4e3">7</text>
        <rect x="82" y="29" width="34" height="36" rx="5" fill="#0f1a2e" opacity=".35"/>
        <rect x="82" y="26" width="34" height="36" rx="5" fill="#2f6b3f"/>
        <text x="99" y="50" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#fdf4e3">15</text>
        <rect x="124" y="29" width="34" height="36" rx="5" fill="#0f1a2e" opacity=".35"/>
        <rect x="124" y="26" width="34" height="36" rx="5" fill="#a8262b"/>
        <text x="141" y="50" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#fdf4e3">2</text>
        <rect x="166" y="29" width="34" height="36" rx="5" fill="#0f1a2e" opacity=".35"/>
        <rect x="166" y="26" width="34" height="36" rx="5" fill="#3b5a8a"/>
        <text x="183" y="50" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#fdf4e3">21</text>
        <rect x="40" y="75" width="34" height="36" rx="5" fill="#0f1a2e" opacity=".35"/>
        <rect x="40" y="72" width="34" height="36" rx="5" fill="#3b5a8a"/>
        <text x="57" y="96" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#fdf4e3">13</text>
        <rect x="82" y="75" width="34" height="36" rx="5" fill="#0f1a2e" opacity=".35"/>
        <rect x="82" y="72" width="34" height="36" rx="5" fill="#a8262b"/>
        <text x="99" y="96" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#fdf4e3">24</text>
        <rect x="124" y="75" width="34" height="36" rx="5" fill="#0f1a2e" opacity=".35"/>
        <rect x="124" y="72" width="34" height="36" rx="5" fill="#2f6b3f"/>
        <text x="141" y="96" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#fdf4e3">9</text>
        <rect x="166" y="75" width="34" height="36" rx="5" fill="#0f1a2e" opacity=".35"/>
        <rect x="166" y="72" width="34" height="36" rx="5" fill="#1b2a44"/>
        <path d="M183 99c-6-4-9-7-9-10.5a4.5 4.5 0 0 1 9-1.5 4.5 4.5 0 0 1 9 1.5c0 3.5-3 6.5-9 10.5z" fill="#ff6b6b"/>
        <path d="M22 22l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#ffd43b"/>
        <path d="M214 92l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffd43b"/>
        <circle cx="216" cy="30" r="2.5" fill="#ffd43b"/><circle cx="26" cy="112" r="2" fill="#ffd43b"/>
    </svg>`,
    'jarvis-anleitung': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <defs><radialGradient id="glow-jarvis"><stop offset="0" stop-color="#4dd4ff" stop-opacity=".7"/><stop offset="1" stop-color="#4dd4ff" stop-opacity="0"/></radialGradient></defs>
        <circle cx="120" cy="70" r="66" fill="url(#glow-jarvis)"/>
        <circle cx="120" cy="70" r="40" fill="none" stroke="#4dd4ff" stroke-width="4" stroke-dasharray="16 8"/>
        <circle cx="120" cy="70" r="26" fill="none" stroke="#a5ecff" stroke-width="3"/>
        <circle cx="120" cy="70" r="12" fill="#e9fbff"/>
        <g fill="#4dd4ff">
            <rect x="22" y="62" width="6" height="16" rx="3"/><rect x="34" y="52" width="6" height="36" rx="3"/><rect x="46" y="58" width="6" height="24" rx="3"/><rect x="58" y="64" width="6" height="12" rx="3"/>
            <rect x="176" y="64" width="6" height="12" rx="3"/><rect x="188" y="58" width="6" height="24" rx="3"/><rect x="200" y="52" width="6" height="36" rx="3"/><rect x="212" y="62" width="6" height="16" rx="3"/>
        </g>
    </svg>`,
    'escape-room': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="146" y="20" width="12" height="22" fill="#6b4a2a"/>
        <path d="M60 56L120 14L180 56Z" fill="#8b5a2b"/>
        <rect x="70" y="52" width="100" height="78" fill="#a8703a"/>
        <rect x="76" y="58" width="42" height="32" rx="3" fill="#fff3d6"/>
        <rect x="87" y="63" width="20" height="18" rx="2" fill="#74c0fc"/><path d="M97 63v18M87 72h20" stroke="#fff3d6" stroke-width="2.5"/>
        <rect x="120" y="56" width="46" height="36" rx="5" fill="#ffd43b"/>
        <rect x="122" y="58" width="42" height="32" rx="3" fill="#fff0b3"/>
        <rect x="126" y="66" width="4" height="20" rx="1.5" fill="#6b4a2a"/>
        <rect x="130" y="77" width="28" height="8" rx="2" fill="#e03131"/><rect x="131" y="72" width="9" height="5" rx="2" fill="#ffffff"/>
        <rect x="76" y="94" width="42" height="32" rx="3" fill="#fff3d6"/>
        <rect x="81" y="99" width="16" height="24" rx="2" fill="#c2773a"/><path d="M81 107h16M81 115h16" stroke="#8b5a2b" stroke-width="2"/>
        <text x="108" y="118" text-anchor="middle" font-family="Nunito, sans-serif" font-size="20" font-weight="900" fill="#6b4a2a">?</text>
        <rect x="122" y="94" width="42" height="32" rx="3" fill="#fff3d6"/>
        <path d="M133 126V106a10 10 0 0 1 20 0V126Z" fill="#6b4a2a"/>
        <circle cx="148" cy="116" r="2.2" fill="#ffd43b"/>
        <rect x="56" y="128" width="128" height="5" rx="2.5" fill="#c9a26b"/>
        <path d="M156 78v19l5-5 4.5 8.5 3.5-1.8-4.5-8.5h7z" fill="#ffffff" stroke="#3b2412" stroke-width="2" stroke-linejoin="round"/>
        <g transform="rotate(-30 40 62)">
            <circle cx="28" cy="62" r="10" fill="none" stroke="#ffd43b" stroke-width="6"/>
            <rect x="37" y="59" width="28" height="6" rx="3" fill="#ffd43b"/>
            <rect x="54" y="64" width="5" height="8" rx="1.5" fill="#ffd43b"/><rect x="60" y="64" width="5" height="6" rx="1.5" fill="#ffd43b"/>
        </g>
        <path d="M195 82v-9a8.5 8.5 0 0 1 17 0v9" fill="none" stroke="#8a6d3b" stroke-width="5"/>
        <rect x="188" y="80" width="31" height="26" rx="5" fill="#d1a10f"/>
        <rect x="188" y="78" width="31" height="26" rx="5" fill="#ffd43b"/>
        <circle cx="203.5" cy="88" r="3.5" fill="#3b2412"/><path d="M202 90h3l1 7h-5z" fill="#3b2412"/>
    </svg>`,
    'textbased-game': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="20" y="14" width="200" height="112" rx="12" fill="#1c1f1c" stroke="#2f3a2f" stroke-width="3"/>
        <circle cx="38" cy="30" r="4" fill="#ff6b6b"/><circle cx="52" cy="30" r="4" fill="#ffd43b"/><circle cx="66" cy="30" r="4" fill="#39ff6a"/>
        <g font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="700" fill="#39ff6a">
            <text x="36" y="62">Eine Wache schläft…</text>
            <text x="36" y="84" fill="#b9ffc9">&gt; 1) Schleichen</text>
            <text x="36" y="104" fill="#b9ffc9">&gt; 2) Kämpfen</text>
        </g>
        <rect x="144" y="93" width="9" height="14" fill="#39ff6a"/>
    </svg>`,
    'hofladen-webshop': `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="44" y="28" width="7" height="72" fill="#9a5a26"/><rect x="189" y="28" width="7" height="72" fill="#9a5a26"/>
        <g>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
            const x = 34 + i * 21.5, c = i % 2 ? '#fff8ec' : '#e03131';
            return `<rect x="${x}" y="14" width="21.6" height="20" fill="${c}"/><circle cx="${x + 10.75}" cy="34" r="10.75" fill="${c}"/>`;
        }).join('')}</g>
        <rect x="30" y="8" width="180" height="10" rx="5" fill="#a61e1e"/>
        <path d="M140 40v8" stroke="#5c2a06" stroke-width="2"/>
        <g transform="rotate(-8 140 56)">
            <rect x="124" y="47" width="32" height="18" rx="5" fill="#ffd43b"/>
            <text x="140" y="60" text-anchor="middle" font-family="Nunito, sans-serif" font-size="10" font-weight="900" fill="#5c2a06">-20%</text>
        </g>
        <circle cx="66" cy="74" r="9" fill="#e03131"/><circle cx="82" cy="72" r="9" fill="#f03e3e"/><circle cx="97" cy="74" r="9" fill="#e03131"/>
        <ellipse cx="85" cy="62" rx="5" ry="2.8" fill="#5cbf3a" transform="rotate(-25 85 62)"/>
        <rect x="56" y="78" width="52" height="18" rx="3" fill="#e8a35a"/><path d="M58 87h48" stroke="#c2773a" stroke-width="2"/>
        <ellipse cx="123" cy="77" rx="5.5" ry="7" fill="#fff8ec"/><ellipse cx="135" cy="76" rx="5.5" ry="7" fill="#f4e4cc"/><ellipse cx="147" cy="77" rx="5.5" ry="7" fill="#fff8ec"/>
        <rect x="114" y="84" width="42" height="12" rx="3" fill="#b9a487"/>
        <path d="M168 66l-4-10M175 64v-11M182 66l4-10" stroke="#5cbf3a" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="164" y="64" width="8" height="20" rx="4" fill="#fd7e14"/><rect x="171" y="62" width="8" height="22" rx="4" fill="#ff922b"/><rect x="178" y="64" width="8" height="20" rx="4" fill="#fd7e14"/>
        <rect x="160" y="80" width="30" height="16" rx="3" fill="#e8a35a"/>
        <rect x="30" y="94" width="180" height="9" rx="4" fill="#9a5a26"/>
        <rect x="36" y="102" width="168" height="30" rx="4" fill="#c2773a"/>
        <path d="M36 112h168M36 122h168" stroke="#a8622c" stroke-width="2"/>
    </svg>`,
    influencer: `<svg viewBox="0 0 240 140" aria-hidden="true">
        <rect x="92" y="13" width="56" height="124" rx="11" fill="#d6336c"/>
        <rect x="92" y="9" width="56" height="124" rx="11" fill="#5a0f2e"/>
        <rect x="96" y="15" width="48" height="112" rx="7" fill="#ffffff"/>
        <circle cx="120" cy="34" r="11" fill="#f03e7e"/><circle cx="120" cy="34" r="8.5" fill="#ffe3ec"/>
        <circle cx="120" cy="32" r="3.2" fill="#5a0f2e"/><path d="M114.5 40a5.5 5 0 0 1 11 0z" fill="#5a0f2e"/>
        <rect x="108" y="49" width="24" height="4" rx="2" fill="#5a0f2e"/>
        <rect x="102" y="57" width="10" height="3" rx="1.5" fill="#f7a8c4"/><rect x="115" y="57" width="10" height="3" rx="1.5" fill="#f7a8c4"/><rect x="128" y="57" width="10" height="3" rx="1.5" fill="#f7a8c4"/>
        <rect x="104" y="65" width="32" height="9" rx="4.5" fill="#f03e7e"/>
        ${[['#ffd43b', '#74c0fc', '#a9e34b'], ['#ff8fb1', '#6c3ce9', '#ffa94d']].map((row, r) => row.map((c, i) => (
            `<rect x="${99 + i * 14.5}" y="${80 + r * 14.5}" width="13" height="13" rx="2.5" fill="${c}"/>`
        )).join('')).join('')}
        <g transform="rotate(-6 56 48)">
            <rect x="30" y="34" width="52" height="26" rx="13" fill="#ffffff"/>
            <path d="M70 58l6 8 2-8z" fill="#ffffff"/>
            <path d="M40 46c0-5 7.5-5 7.5 0c0-5 7.5-5 7.5 0c0 5-7.5 8.5-7.5 11c0-2.5-7.5-6-7.5-11z" fill="#f03e7e"/>
            <text x="60" y="52" font-family="Nunito, sans-serif" font-size="11" font-weight="900" fill="#5a0f2e">12k</text>
        </g>
        <g transform="rotate(6 188 40)">
            <rect x="164" y="27" width="48" height="26" rx="13" fill="#5a0f2e"/>
            <circle cx="180" cy="36" r="3.5" fill="#ffffff"/><path d="M174 46a6 5 0 0 1 12 0z" fill="#ffffff"/>
            <path d="M196 40h10M201 35v10" stroke="#ffd43b" stroke-width="3" stroke-linecap="round"/>
        </g>
        <rect x="160" y="100" width="58" height="22" rx="11" fill="#ffffff"/>
        <rect x="162" y="102" width="27" height="18" rx="9" fill="#f03e7e"/>
        <text x="175.5" y="115" text-anchor="middle" font-family="Nunito, sans-serif" font-size="9" font-weight="900" fill="#ffffff">DE</text>
        <text x="203" y="115" text-anchor="middle" font-family="Nunito, sans-serif" font-size="9" font-weight="900" fill="#5a0f2e">US</text>
        <g transform="rotate(-4 50 108)">
            <rect x="26" y="96" width="46" height="24" rx="12" fill="#ffffff"/>
            <circle cx="39" cy="108" r="3" fill="#f03e7e"/><circle cx="49" cy="108" r="3" fill="#f03e7e"/><circle cx="59" cy="108" r="3" fill="#f03e7e"/>
        </g>
    </svg>`,
    mediensammlung: `<svg viewBox="0 0 240 140" aria-hidden="true">
        ${[[-14, '#183153', '<circle cx="113" cy="40" r="10" fill="#ffd43b"/><circle cx="118" cy="36" r="9" fill="#183153"/>'],
            [14, '#6c3ce9', '<path d="M120 26l4.5 9.2 10.1 1.5-7.3 7.1 1.7 10.1-9-4.8-9 4.8 1.7-10.1-7.3-7.1 10.1-1.5z" fill="#ffd43b"/>'],
            [0, '#e03131', '<circle cx="120" cy="44" r="14" fill="#ffffff"/><path d="M116 37v14l11-7z" fill="#e03131"/>'],
        ].map(([deg, bg, motif]) => `<g transform="rotate(${deg} 120 120)">
            <rect x="95" y="20" width="50" height="74" rx="6" fill="#1c7ed6"/>
            <rect x="95" y="16" width="50" height="74" rx="6" fill="#ffffff"/>
            <rect x="99" y="20" width="42" height="50" rx="3" fill="${bg}"/>${motif}
            <rect x="99" y="75" width="30" height="4" rx="2" fill="#183153"/><rect x="99" y="82" width="20" height="3" rx="1.5" fill="#a5c8ec"/>
        </g>`).join('')}
        <path d="M30 86h34l-4 42H34z" fill="#ffffff"/>
        <path d="M37 86h6l1 42h-5zM51 86h6l-1 42h-5z" fill="#e03131"/>
        <g fill="#fff3bf"><circle cx="34" cy="84" r="6"/><circle cx="43" cy="80" r="7"/><circle cx="53" cy="81" r="6.5"/><circle cx="61" cy="85" r="5.5"/><circle cx="47" cy="74" r="5"/></g>
        <g fill="#ffd43b"><circle cx="38" cy="78" r="2.5"/><circle cx="56" cy="76" r="2.5"/></g>
        <g transform="rotate(12 196 104)">
            <path d="M174 92h44v8a5 5 0 0 0 0 10v8h-44v-8a5 5 0 0 0 0-10z" fill="#ffd43b"/>
            <path d="M206 94v22" stroke="#183153" stroke-width="2" stroke-dasharray="3 3"/>
            <rect x="181" y="100" width="18" height="4" rx="2" fill="#183153"/><rect x="181" y="107" width="12" height="3" rx="1.5" fill="#183153" opacity=".5"/>
        </g>
    </svg>`,
};

const art = (slug, n) => indent(ART[slug].split('\n').map(l => l.replace(/^ {4}/, '')).join('\n'), n);

const artImage = (src, prefix, cls) => `<img src="${prefix}${src}" alt="" class="${cls}" width="600" height="600">`;

const artFor = (p, n, prefix) => {
    if (p.layers) {
        return indent([
            `<div class="art-layers art-${p.slug} is-looping">`,
            ...p.layers.flatMap(layer => {
                const img = (name, extra = '') => `    <img src="${prefix}assets/images/${name}.png" alt="" class="art-layer layer-${name}"${extra} width="600" height="600">`;
                if (typeof layer === 'string') return [img(layer)];
                const pct = v => +(v / 6).toFixed(3) + '%';
                return layer.strips.map(([a, b, f]) => img(layer.name, ` style="--f: ${f}; clip-path: inset(0 ${pct(600 - b - 1)} 0 ${pct(a - 1)})"`));
            }),
            '</div>',
        ].join('\n'), n);
    }
    if (p.frames) {
        return indent([
            '<div class="art-frames">',
            ...p.frames.map(src => '    ' + artImage(src, prefix, 'art-image art-frame')),
            '</div>',
        ].join('\n'), n);
    }
    if (p.image) {
        return indent(artImage(p.image, prefix, 'art-image'), n);
    }
    return art(p.slug, n);
};

const STATUS_BADGE = { 'Live': 'live', 'In Arbeit': 'wip', 'Prototyp': 'proto', 'Fertig': 'done' };

const tags = list => list.map(t => `<span class="tag">${esc(t)}</span>`).join('\n');

const links = (p, withCode) => {
    const out = [];
    if (p.live) out.push(`<a href="${p.live}" ${ext} class="project-link primary">Live ansehen</a>`);
    if (p.code && withCode) out.push(`<a href="${p.code}" ${ext} class="project-link">Code</a>`);
    if (!out.length && !p.live && !p.code) out.push(`<span class="project-link soon">${p.private ? 'Privates Repo' : 'Bald spielbar'}</span>`);
    return out.join('\n');
};

const indent = (html, n) => html.split('\n').map(l => (l ? ' '.repeat(n) + l : l)).join('\n');

const ARROW = '<svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const badge = p => `<span class="card-badge badge-${STATUS_BADGE[p.status]}">${esc(p.status)}</span>`;

// Play/Pause-Knopf für Animationen aus Ebenen: Klimmzug läuft standardmässig, der Knopf schaltet ihn aus und an
const PLAY_BUTTON = `<button class="art-play" type="button" aria-pressed="true" aria-label="Animation ausschalten">
    <svg class="art-play-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>
    <svg class="art-pause-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1.2"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.2"/></svg>
</button>`;

const cardArt = p => (p.layers ? `    <div class="card-art">
        <div class="art-stage">
            <a href="projekte/${p.slug}.html" class="card-art-link" tabindex="-1" aria-hidden="true">
${artFor(p, 16, '')}
            </a>
${indent(PLAY_BUTTON, 12)}
        </div>
    </div>` : `    <a href="projekte/${p.slug}.html" class="card-art" tabindex="-1" aria-hidden="true">
${artFor(p, 8, '')}
    </a>`);

function card(p) {
    const label = p.featured ? `
        <span class="project-label">${CATEGORY_LABELS[p.category]}</span>` : '';
    return `<div class="project-card theme-${p.slug}${p.featured ? ' featured' : ''}" data-category="${p.category}">
    ${badge(p)}
${cardArt(p)}
    <div class="project-content">${label}
        <h3><a href="projekte/${p.slug}.html" class="project-title-link">${esc(p.title)}</a></h3>
        <span class="card-go" aria-hidden="true">${ARROW}</span>
        <div class="card-details">
            <p class="project-desc">${esc(p.card)}</p>
            <div class="project-tags">
${indent(tags(p.tech), 16)}
            </div>
            <div class="card-footer">
                <div class="card-buttons">
${indent(links(p), 20)}
                </div>
                <a href="projekte/${p.slug}.html" class="arrow-link">Mehr lesen ${ARROW}</a>
            </div>
        </div>
    </div>
</div>`;
}

function sidebar(prefix, active) {
    const on = key => (active === key ? ' active' : '');
    return `<!-- --- Sidebar --- -->
<aside class="sidebar">
    <button class="theme-toggle" type="button" aria-label="Hell/Dunkel umschalten" aria-pressed="false">
        <svg class="theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        <svg class="theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
    </button>
    <div class="profile">
        <div class="profile-initials" aria-hidden="true">NB</div>
        <div class="profile-info">
            <h1 class="profile-name"><a href="${prefix}index.html">Nicolas Brand</a></h1>
            <p class="profile-headline">Webentwicklung · Websites &amp; Web-Tools</p>
        </div>
    </div>

    <p class="profile-bio">Ich baue Websites und kleine Web-Tools – von Community-Seiten bis zu Spielen im Browser.</p>

    <!-- --- Navigation --- -->
    <nav class="nav-menu" aria-label="Hauptnavigation">
        <a href="${prefix}ueber-mich.html" class="nav-link${on('about')}">
            <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>
            <span>Über mich</span>
        </a>
        <a href="${prefix}index.html#projects" class="nav-link${on('projects')}" data-section="projects">
            <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            <span>Projekte</span>
        </a>
        <a href="${prefix}kontakt.html" class="nav-link${on('contact')}">
            <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
            <span>Kontakt</span>
        </a>
    </nav>

    <!-- --- Social Links --- -->
    <div class="social-links">
        <a href="https://github.com/n-brand" ${ext} class="social-icon" aria-label="GitHub">
            <svg viewBox="0 0 16 16" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="${GITHUB_PATH}"/></svg>
            <span>github.com/n-brand</span>
        </a>
    </div>

    <!-- --- Footer --- -->
    <footer class="footer">
        <p>&copy; <span id="year"></span> Nicolas Brand</p>
    </footer>
</aside>`;
}

function detailPage(p, i) {
    const prev = projects[i - 1];
    const next = projects[i + 1];
    const pager = [
        prev ? `<a href="${prev.slug}.html" class="pager-link prev"><span class="meta-label">← Vorheriges Projekt</span>${esc(prev.title)}</a>` : '',
        next ? `<a href="${next.slug}.html" class="pager-link next"><span class="meta-label">Nächstes Projekt →</span>${esc(next.title)}</a>` : '',
    ].filter(Boolean).join('\n');

    return `<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(p.title)} – Nicolas Brand</title>
    <meta name="description" content="${esc(p.lead)}">
${appHead('../')}
${FONT_LINKS}
    <link rel="stylesheet" href="../css/styles.css">
</head>
<body>

<div class="layout">

${indent(sidebar('../', 'projects'), 4)}

    <!-- --- Main Content --- -->
    <main class="main-content">
        <article class="detail">
            <a href="../index.html#projects" class="back-link">← Alle Projekte</a>

            <!-- --- Detail Art --- -->
            <div class="detail-art theme-${p.slug}">
                ${badge(p)}
${p.layers ? `                <div class="art-stage">
${artFor(p, 20, '../')}
${indent(PLAY_BUTTON, 20)}
                </div>` : artFor(p, 16, '../')}
            </div>

            <!-- --- Detail Header --- -->
            <header class="detail-header">
                <span class="project-label">${CATEGORY_LABELS[p.category]}</span>
                <h1>${esc(p.title)}</h1>
                <p class="detail-lead">${esc(p.lead)}</p>
                <div class="project-links">
${indent(links(p, true), 20)}
                </div>
            </header>

            <!-- --- Detail Meta --- -->
            <div class="detail-meta">
                <div class="meta-item">
                    <span class="meta-label">Zeitraum</span>
                    ${esc(p.period)}
                </div>
                <div class="meta-item">
                    <span class="meta-label">Status</span>
                    ${esc(p.status)}
                </div>
                <div class="meta-item">
                    <span class="meta-label">Stand</span>
                    ${dateDe(p.updated)}
                </div>
                <div class="meta-item">
                    <span class="meta-label">Tech</span>
                    <div class="project-tags">
${indent(tags(p.tech), 24)}
                    </div>
                </div>
            </div>

            <!-- --- Detail Body --- -->
            <div class="detail-body">
                <section>
                    <h2>Über das Projekt</h2>
${indent(p.about.map(t => `<p>${esc(t)}</p>`).join('\n'), 20)}

                    <h2>Features</h2>
                    <ul class="feature-list">
${indent(p.features.map(f => `<li>${esc(f)}</li>`).join('\n'), 24)}
                    </ul>
                </section>
                <section>
                    <h2>Technik</h2>
                    <ul class="feature-list">
${indent(p.techNotes.map(f => `<li>${esc(f)}</li>`).join('\n'), 24)}
                    </ul>
                </section>
            </div>

            <!-- --- Pager --- -->
            <nav class="detail-pager" aria-label="Weitere Projekte">
${indent(pager, 16)}
            </nav>
        </article>
    </main>
</div>

<script src="../javascript/main.js"></script>
</body>
</html>
`;
}

const INTEREST_ICONS = {
    calisthenics: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3.5h20"/><path d="M7 3.5l2.5 7M17 3.5l-2.5 7"/><path d="M9.5 10.5h5"/><circle cx="12" cy="7.5" r="2"/><path d="M12 10.5V16"/><path d="M12 16l-2.5 5M12 16l2.5 5"/></svg>',
    gaming: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5.5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="14" r="1"/></svg>',
    ai: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
};

// Entwurf für den Werdegang: schmale Spuren für parallel laufende Zeiträume, daneben pro Zeitabschnitt Projekte und Meilensteine
function careerTimeline() {
    const css = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
    const color = slug => (css.match(new RegExp('\\.theme-' + slug + '\\s*\\{[^}]*?--card-bg:\\s*([^;]+);')) || [])[1] || '#183153';
    const lehre = { cls: 'lehre', title: 'Informatiker EFZ – Applikationsentwicklung', date: '2025 – heute', text: 'Berufslehre mit Schwerpunkt Softwareentwicklung.' };
    const swan = { cls: 'swan', title: 'Webentwicklung bei Swan Calisthenics', date: 'Juni 2026 – heute', text: 'Ich habe die Website der Community gebaut und betreue sie – vom Design über den Mitgliederbereich bis zum Blog.' };
    const schule = { cls: 'school', title: 'Sekundarschule', date: '2022 – 2025' };
    const slices = [
        { label: 'November 2026', test: /^November 2026/ },
        { label: 'Oktober 2026', test: /^Oktober 2026/ },
        { label: 'September 2026', test: /^September 2026/ },
        { label: 'Mai – Juni 2026', test: /^(Mai – )?Juni 2026$/, start: swan },
        { label: '2025 – Mai 2026', start: lehre },
        { label: '2022 – 2025', start: schule },
    ];
    // Spuren: Zeilen von … bis (1-basiert, inklusive)
    const lanes = [
        { cls: 'lehre', lane: 1, from: 1, to: 5 },
        { cls: 'swan', lane: 2, from: 1, to: 4 },
        { cls: 'school', lane: 1, from: 6, to: 6 },
    ];
    const legend = [lehre, swan].map(m => `<span class="career-key"><span class="career-line ${m.cls}"></span>${esc(m.title.split(' – ')[0])}</span>`).join('\n');
    const laneHtml = lanes.map(l => `<div class="career-lane ${l.cls}" style="grid-column: ${l.lane}; grid-row: ${l.from} / ${l.to + 1}"></div>`);
    const sliceHtml = slices.map((sl, i) => {
        const chips = sl.test ? projects.filter(p => p.category !== 'official' && sl.test.test(p.period)).map(p => `<a class="career-chip${/heute/.test(p.period) ? ' is-ongoing' : ''}" href="projekte/${p.slug}.html"><span class="career-swatch" style="background-color: ${color(p.slug)}"></span>${esc(p.title)}</a>`) : [];
        const m = sl.start;
        return [
            `<div class="career-slice" style="grid-row: ${i + 1}">`,
            `    <div class="career-date">${esc(sl.label)}</div>`,
            ...(chips.length ? ['    <div class="career-chips">', ...chips.map(c => `        ${c}`), '    </div>'] : []),
            ...(m ? [
                `    <div class="career-start ${m.cls}">`,
                `        <span class="career-start-label">Start</span>`,
                `        <h3>${esc(m.title)}</h3>`,
                `        <div class="career-start-date">${esc(m.date)}</div>`,
                ...(m.text ? [`        <p>${esc(m.text)}</p>`] : []),
                '    </div>',
            ] : []),
            '</div>',
        ].join('\n');
    });
    return [
        '<div class="career-legend" aria-hidden="true">',
        indent(legend, 4),
        '    <span class="career-key career-key-note">laufen parallel</span>',
        '    <span class="career-key"><span class="ongoing-dot"></span>läuft noch</span>',
        '</div>',
        '<div class="career">',
        indent([...laneHtml, ...sliceHtml].join('\n'), 4),
        '</div>',
    ].join('\n');
}

// Entwurf 2 für den Werdegang: waagerechter Zeitstrahl mit Pfeilen, Symbolen und Texten abwechselnd oben und unten (auf dem Handy seitlich wischbar)
function zeitstrahl() {
    const css = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
    const color = slug => (css.match(new RegExp('\\.theme-' + slug + '\\s*\\{[^}]*?--card-bg:\\s*([^;]+);')) || [])[1] || '#183153';
    const ICONS = {
        book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/>',
        code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
        flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
        grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
        star: '<path d="M12 3l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.8 6.4 20.1l1.4-6.3L3 9.5l6.4-.6z"/>',
        check: '<path d="M5 12.5l5 5 9-10"/>',
    };
    const byPeriod = test => projects.filter(p => p.category !== 'official' && test.test(p.period));
    const items = [
        { icon: 'book', color: '#74c0fc', title: '2022 – 2025', sub: 'Sekundarschule' },
        { icon: 'code', color: '#748ffc', title: '2025', sub: 'Informatiker EFZ', text: 'Berufslehre mit Schwerpunkt Softwareentwicklung.', lehre: true },
        { icon: 'flag', color: '#9775fa', title: 'Mai – Juni 2026', sub: 'Swan Calisthenics', text: 'Ich habe die Website der Community gebaut und betreue sie.', chips: byPeriod(/^(Mai – )?Juni 2026$/), lehre: true, swan: true },
        { icon: 'grid', color: '#b266e0', title: 'September 2026', chips: byPeriod(/^September 2026/), lehre: true, swan: true },
        { icon: 'star', color: '#d6459f', title: 'Oktober 2026', chips: byPeriod(/^Oktober 2026/), lehre: true, swan: true },
        { icon: 'check', color: '#ff6b9d', title: 'November 2026', chips: byPeriod(/^November 2026/), lehre: true, swan: true },
    ];
    const li = items.map((it, i) => [
        `<li class="zt-item${it.lehre ? ' has-lehre' : ''}${it.swan ? ' has-swan' : ''}" style="--n: ${i + 1}; --c: ${it.color}">`,
        '    <div class="zt-chev"></div>',
        `    <div class="zt-pin"><span class="zt-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[it.icon]}</svg></span></div>`,
        '    <div class="zt-text">',
        `        <h3>${esc(it.title)}</h3>`,
        ...(it.sub ? [`        <div class="zt-sub">${esc(it.sub)}</div>`] : []),
        ...(it.text ? [`        <p>${esc(it.text)}</p>`] : []),
        ...(it.chips && it.chips.length ? [
            '        <div class="zt-chips">',
            ...it.chips.map(p => `            <a class="zt-chip${/heute/.test(p.period) ? ' is-ongoing' : ''}" href="projekte/${p.slug}.html"><span class="career-swatch" style="background-color: ${color(p.slug)}"></span>${esc(p.title)}</a>`),
            '        </div>',
        ] : []),
        '    </div>',
        '</li>',
    ].join('\n')).join('\n');
    return [
        '<div class="zt">',
        '    <div class="career-legend" aria-hidden="true">',
        '        <span class="career-key"><span class="career-line lehre"></span>Lehre seit 2025</span>',
        '        <span class="career-key"><span class="career-line swan"></span>Swan Calisthenics seit Juni 2026</span>',
        '        <span class="career-key career-key-note">laufen parallel</span>',
        '        <span class="career-key"><span class="ongoing-dot"></span>läuft noch</span>',
        '    </div>',
        '    <ol class="zt-track">',
        indent(li, 8),
        '        <li class="zt-lanes" aria-hidden="true"><span class="zt-lane lehre"></span><span class="zt-lane swan"></span></li>',
        '    </ol>',
        '</div>',
    ].join('\n');
}

function aboutPage(draft = false) {
    const intro = 'Ich bin Nicolas, Informatiker in Ausbildung (EFZ Applikationsentwicklung, seit 2025). Am liebsten baue ich Dinge fürs Web – von der Website meiner Calisthenics-Community bis zu kleinen Tools und Spielen im Browser. Neue Tools probiere ich gern aus, gerade im Bereich KI.';
    const facts = [
        ['Ausbildung', 'Informatiker EFZ – Applikationsentwicklung'],
        ['Lehrbeginn', '2025'],
        ['Schwerpunkt', 'Webentwicklung'],
    ];
    const timeline = [
        { date: 'Juni 2026 – heute', title: 'Webentwicklung bei Swan Calisthenics', text: 'Ich habe die Website der Community gebaut und betreue sie – vom Design über den Mitgliederbereich bis zum Blog.' },
        { date: '2025 – heute', title: 'Informatiker EFZ – Applikationsentwicklung', text: 'Berufslehre mit Schwerpunkt Softwareentwicklung.' },
        { date: '2022 – 2025', title: 'Sekundarschule' },
    ];
    const skills = [
        ['Frontend', ['HTML', 'CSS', 'JavaScript', 'Web Components', 'Canvas']],
        ['Backend & Daten', ['Supabase', 'Node.js', 'JSON']],
        ['Tools & Hosting', ['Git', 'GitHub Pages', 'Claude Code']],
    ];
    const interests = [
        { icon: 'calisthenics', title: 'Calisthenics', text: 'Training mit dem eigenen Körpergewicht – und Teil des Teams von Swan Calisthenics.' },
        { icon: 'gaming', title: 'Gaming', text: 'Videospiele – und eigene Spiele im Browser, zum Beispiel im Gamehub.' },
        { icon: 'ai', title: 'KI & neue Tools', text: 'Neue Tools ausprobieren – zum Beispiel Claude Code oder KI für Bilder.' },
    ];

    const factItems = facts.map(([label, value]) => `<div class="meta-item">
    <span class="meta-label">${esc(label)}</span>
    ${esc(value)}
</div>`).join('\n');
    const timelineItems = timeline.map(item => [
        '<div class="timeline-item">',
        '    <div class="timeline-dot"></div>',
        `    <div class="timeline-date">${esc(item.date)}</div>`,
        `    <h3>${esc(item.title)}</h3>`,
        ...(item.text ? [`    <p>${esc(item.text)}</p>`] : []),
        '</div>',
    ].join('\n')).join('\n');
    const skillGroups = skills.map(([name, list]) => `<div class="skill-group">
    <h3>${esc(name)}</h3>
    <div class="project-tags">
${indent(tags(list), 8)}
    </div>
</div>`).join('\n');
    const interestCards = interests.map(item => `<div class="interest-card">
    <div class="interest-icon">${INTEREST_ICONS[item.icon]}</div>
    <h3>${esc(item.title)}</h3>
    <p>${esc(item.text)}</p>
</div>`).join('\n');

    const werdegangHtml = draft === 'zeitstrahl'
        ? indent(zeitstrahl(), 20)
        : draft
        ? indent(careerTimeline(), 20)
        : `                    <div class="timeline">
${indent(timelineItems, 24)}
                    </div>`;

    return `<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Über mich${draft ? ' (Entwurf)' : ''} – Nicolas Brand</title>${draft ? `
    <meta name="robots" content="noindex">` : ''}
    <meta name="description" content="Über Nicolas Brand: Werdegang, Skills und Interessen.">
${appHead('./')}
${FONT_LINKS}
    <link rel="stylesheet" href="./css/styles.css">
</head>
<body>

<div class="layout">

${indent(sidebar('', 'about'), 4)}

    <!-- --- Main Content --- -->
    <main class="main-content">
        <article class="detail">

            <!-- --- About Header --- -->
            <header class="detail-header">
                <span class="project-label">Über mich</span>
                <h1>Hallo, ich bin Nicolas</h1>
                <p class="detail-lead">${esc(intro)}</p>
            </header>

            <!-- --- Profile Facts --- -->
            <div class="detail-meta">
${indent(factItems, 16)}
            </div>

            <div class="detail-body">

                <!-- --- Timeline --- -->
                <section>
                    <h2>Werdegang</h2>
${werdegangHtml}
                </section>

                <!-- --- Skills --- -->
                <section>
                    <h2>Skills</h2>
                    <div class="skill-groups">
${indent(skillGroups, 24)}
                    </div>
                </section>
            </div>

            <!-- --- Interests --- -->
            <section class="about-block">
                <h2>Interessen</h2>
                <div class="interest-grid">
${indent(interestCards, 20)}
                </div>
            </section>

            <!-- --- Call to Action --- -->
            <nav class="detail-pager" aria-label="Weiter">
                <a href="index.html#projects" class="pager-link"><span class="meta-label">Weiter zu</span>Meinen Projekten</a>
                <a href="kontakt.html" class="pager-link next"><span class="meta-label">Lust auf Austausch?</span>Kontakt</a>
            </nav>
        </article>
    </main>
</div>

<script src="./javascript/main.js"></script>
</body>
</html>
`;
}

function contactPage() {
    const channels = [
        {
            icon: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="${GITHUB_PATH}"/></svg>`,
            title: 'GitHub',
            text: 'Hier liegen alle meine Projekte mit Code – und hier erreichst du mich am einfachsten.',
            href: 'https://github.com/n-brand', label: 'github.com/n-brand',
        },
    ];
    const cards = channels.map(c => `<a href="${c.href}" ${ext} class="interest-card contact-card">
    <div class="interest-icon">${c.icon}</div>
    <h3>${esc(c.title)}</h3>
    <p>${esc(c.text)}</p>
    <span class="arrow-link">${esc(c.label)} ${ARROW}</span>
</a>`).join('\n');

    return `<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kontakt – Nicolas Brand</title>
    <meta name="description" content="So erreichst du Nicolas Brand.">
${appHead('./')}
${FONT_LINKS}
    <link rel="stylesheet" href="./css/styles.css">
</head>
<body>

<div class="layout">

${indent(sidebar('', 'contact'), 4)}

    <!-- --- Main Content --- -->
    <main class="main-content">
        <article class="detail">

            <!-- --- Contact Header --- -->
            <header class="detail-header">
                <span class="project-label">Kontakt</span>
                <h1>Lust auf Austausch?</h1>
                <p class="detail-lead">Du hast eine Frage zu einem Projekt oder eine Idee? Am einfachsten erreichst du mich über GitHub.</p>
            </header>

            <!-- --- Channels --- -->
            <section class="about-block">
                <div class="interest-grid">
${indent(cards, 20)}
                </div>
            </section>

            <!-- --- Pager --- -->
            <nav class="detail-pager" aria-label="Weiter">
                <a href="index.html#projects" class="pager-link"><span class="meta-label">Weiter zu</span>Meinen Projekten</a>
                <a href="ueber-mich.html" class="pager-link next"><span class="meta-label">Mehr über mich</span>Über mich</a>
            </nav>
        </article>
    </main>
</div>

<script src="./javascript/main.js"></script>
</body>
</html>
`;
}

fs.mkdirSync(path.join(ROOT, 'projekte'), { recursive: true });
projects.forEach((p, i) => fs.writeFileSync(path.join(ROOT, 'projekte', `${p.slug}.html`), detailPage(p, i)));

const indexPath = path.join(ROOT, 'index.html');
let index = fs.readFileSync(indexPath, 'utf8').replace(/\r\n/g, '\n');
const start = index.indexOf('            <div class="projects-grid">');
const endMarker = '            </div>\n        </section>\n\n    </main>';
const end = index.indexOf(endMarker);
if (start < 0 || end < 0) throw new Error('grid markers not found');
const grid = '            <div class="projects-grid">\n' + indent(projects.map(card).join('\n'), 16) + '\n';
index = index.slice(0, start) + grid + index.slice(end);
const asideStart = index.indexOf('    <!-- --- Sidebar --- -->');
const asideEnd = index.indexOf('</aside>') + '</aside>'.length;
if (asideStart < 0 || asideEnd < 8) throw new Error('aside not found');
index = index.slice(0, asideStart) + indent(sidebar('', 'projects'), 4) + index.slice(asideEnd);
if (!index.includes('fonts.googleapis.com')) {
    index = index.replace('    <link rel="stylesheet" href="./css/styles.css">', FONT_LINKS + '\n    <link rel="stylesheet" href="./css/styles.css">');
} else if (!index.includes(THEME_SCRIPT)) {
    index = index.replace('    <link rel="preconnect" href="https://fonts.googleapis.com">', THEME_SCRIPT + '\n    <link rel="preconnect" href="https://fonts.googleapis.com">');
}
if (!index.includes('manifest.webmanifest')) {
    index = index.replace(THEME_SCRIPT, appHead('./') + '\n' + THEME_SCRIPT);
}

// Service Worker: alle Seiten, Styles, Skripte und Bilder für den Offline-Betrieb vorab laden
const walk = dir => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap(e => (
    e.isDirectory() ? walk(path.posix.join(dir, e.name)) : [path.posix.join(dir, e.name)]
));
const precache = [
    './', 'index.html', 'ueber-mich.html', 'kontakt.html', 'manifest.webmanifest',
    ...projects.map(p => `projekte/${p.slug}.html`),
    'css/styles.css', 'javascript/main.js',
    ...walk('assets').filter(f => /\.(png|svg|webp|jpg)$/.test(f)),
];
const swPath = path.join(ROOT, 'sw.js');
const sw = fs.readFileSync(swPath, 'utf8');
const list = 'const PRECACHE = [\n' + precache.map(f => `    '${f.startsWith('./') ? f : './' + f}',`).join('\n') + '\n];';
fs.writeFileSync(swPath, sw.replace(/(\/\/ PRECACHE-START[^\n]*\n)[\s\S]*?(\n\/\/ PRECACHE-END)/, `$1${list}$2`));

fs.writeFileSync(path.join(ROOT, 'ueber-mich.html'), aboutPage());
fs.writeFileSync(path.join(ROOT, 'ueber-mich-entwurf.html'), aboutPage(true));
fs.writeFileSync(path.join(ROOT, 'ueber-mich-entwurf-2.html'), aboutPage('zeitstrahl'));
fs.writeFileSync(path.join(ROOT, 'kontakt.html'), contactPage());
fs.writeFileSync(indexPath, index);
console.log('ok', projects.length);
