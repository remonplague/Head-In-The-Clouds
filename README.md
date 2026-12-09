# Head In The Clouds

Skin e script del forum **Head In The Clouds** (provegeneraligdr.forumfree.it), un GDR play by forum in
cui gli universi Marvel e DC esistono da sempre, uno accanto all'altro: New York e Gotham, Metropolis e
Central City, Wakanda e Themyscira, le due Atlantidi. Si giocano i personaggi canon dei due universi
(fino a 12 per account), con il sistema **Marvel Multiverse Role-Playing Game** per tutti.

Il motore (barra in alto, Portfolio, "Chi scrive?", Tocca a te, calendario, schede, profilo,
Comunicatore) deriva da quello di Excelsior; identità grafica e homepage sono nuove.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `hitc-boot.js` | Avvio: dati salvati, tema notte/giorno, ingresso riservato agli utenti registrati | Riquadro "in cima", per primo |
| `hitc.css` | Tutta la grafica del forum, homepage compresa | Riquadro "in cima" |
| `hitc.js` | Tutti gli script | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | — |

`forumfree/colori-e-stili.css` è una base di emergenza: vale solo se i file di GitHub non arrivano e
nelle pagine di errore, dove ForumFree non carica i riquadri HTML.

## L'identità

- **La notte della città, in viola**: il viola è il rosso e il blu mescolati insieme. Un filo che va dal
  rosso al blu segna le cose condivise; i luoghi "di casa" Marvel hanno un bordo rosso, quelli DC blu.
- **Nuvole chiare sopra la città**: sezioni, giocate e schede sono pannelli chiari su sfondo notturno,
  con i numeri in prugna, i titoli gotici in filigrana e le etichette a macchina.
- **Notte** (predefinita) e **giorno** (cielo coperto, lilla).
- Caratteri: UnifrakturMaguntia (titoli gotici), Montserrat (titoli), Karla (testo), Cormorant Garamond
  (racconto), Space Mono (etichette).
- Atmosfera notturna e titoli gotici ispirati a Hallowed Ground (ground.jcink.net); grafica e codice sono
  originali.

## Le schede

Come su Excelsior: una scheda è il primo messaggio di una discussione in Schede approvate (o in
revisione), con righe `Campo: valore` (Nome, Nome in codice, Ritratto, Affiliazione, Schieramento,
Origine, Occupazione, Base, Età, Rango, Salute, Focus, Karma, Mischia, Agilità, Resistenza, Vigilanza,
Ego, Logica, Poteri, Debolezza, Tratti, Tag, Citazione, Moodboard, Interpretato da) e poi il racconto.
Le squadre dei due universi stanno in `hitc.js`, nel blocco `VILL`; le sezioni in `WG_CONFIG.sections`
(foto, battuta, lato `m`/`d`/`x`, luoghi).

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso. Una modifica qui diventa
visibile sul forum solo quando si scrive il codice del nuovo commit nel riquadro "in cima" (tre volte).

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto è pubblico.
- Le pubblicità e i crediti di ForumFree non vengono toccati.
- Niente loghi ufficiali Marvel o DC: i simboli delle squadre sono disegni originali.
- Foto da Unsplash (licenza Unsplash).

Codice di Skylark. Tutti i diritti riservati.
