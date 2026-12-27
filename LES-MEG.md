# ChoirMIDI – slik legger du appen ut

ChoirMIDI er en øvespiller for kor. Hver person laster opp sine egne MIDI-filer, og filene lagres bare på den telefonen eller datamaskinen de ble lastet opp på. Appen trenger ingen innlogging og virker uten nett etter første besøk.

Innholdet i denne mappa skal ligge på en nettside. Under står fremgangsmåten for Webflow Cloud. Du trenger ikke bruke Terminal.

---

## 1. Legg filene på GitHub

1. Gå til github.com og lag en gratis konto, hvis du ikke har en.
2. Trykk **New** (eller «+» øverst til høyre → **New repository**).
3. Gi prosjektet et navn, for eksempel `choirmidi`. Velg **Public** eller **Private**, og trykk **Create repository**.
4. Trykk på lenken **uploading an existing file** på siden som kommer opp.
5. Åpne mappa `choirmidi` på maskinen din, merk **alt innholdet** og dra det inn i nettleseren: `index.html`, `manifest.webmanifest`, `sw.js`, `LES-MEG.md` og mappene `icons` og `vendor`.
   - Viktig: `index.html` må ligge **øverst** i prosjektet, ikke inne i en undermappe.
6. Trykk **Commit changes**.

## 2. Koble prosjektet til Webflow Cloud

1. Gå til Webflow-kontoen din og åpne **Cloud** (Webflow Cloud).
2. Velg å lage en ny app eller et nytt prosjekt, og velg **Import a GitHub repository**. Gi Webflow tilgang til GitHub-prosjektet når du blir spurt.
3. Velg prosjektet `choirmidi` og grenen `main`.
4. Velg **stien** appen skal ligge på, for eksempel `/choirmidi`. Da blir adressen `dittdomene.no/choirmidi`. Du kan også gi appen et eget domene.
5. Trykk **Deploy**. Webflow skal selv se at dette er en enkel app uten rammeverk.
6. Åpne adressen og sjekk at appen vises.

Navnene på knappene i Webflow kan være litt annerledes enn beskrevet her.

## 3. Installer appen på telefonen

Dette er viktig. Når appen er installert, blir filene liggende. Hvis den bare brukes i nettleseren, kan telefonen rydde bort lagrede data etter en tid uten bruk.

**iPhone og iPad (Safari)**
1. Åpne adressen i **Safari**.
2. Trykk på **Del-knappen** (firkant med pil opp).
3. Velg **Legg til på Hjem-skjerm**, og trykk **Legg til**.
4. Åpne ChoirMIDI fra Hjem-skjermen fra nå av.

**Android (Chrome)**
1. Åpne adressen i **Chrome**.
2. Trykk på menyen (tre prikker) øverst til høyre.
3. Velg **Installer app** eller **Legg til på startskjermen**.

Appen viser selv et tips om dette når den åpnes i nettleseren på en telefon.

## Bra å vite

- **Filene er private.** De ligger bare på enheten der de ble lastet opp. Andre ser dem ikke, og de følger ikke med til en annen telefon.
- **Filene blir borte hvis** du sletter ChoirMIDI fra Hjem-skjermen eller startskjermen, eller sletter nettstedsdata for adressen i innstillingene på telefonen.
- **Ta vare på originalene.** Ha MIDI-filene liggende i Filer-appen, iCloud eller e-post, så kan du laste dem opp igjen ved behov.
- **Oppdatering av appen:** Last opp nye versjoner av filene på GitHub på samme måte. Webflow publiserer dem automatisk. Filene brukerne har lastet opp, blir liggende. Hvis du endrer filer i `vendor`, må `VERSION` øverst i `sw.js` økes (for eksempel til `choirmidi-v2`).

## Lisenser

- MIDI-leseren `vendor/Midi.js` (@tonejs/midi): MIT-lisens
- Besøkstelling `vendor/goatcounter/count.js` (GoatCounter): ISC-lisens. Teller besøk uten informasjonskapsler; sender bare adressen uten #, en fast tittel («ChoirMIDI»), henvisende side og skjermstørrelse. Filnavn og filer sendes aldri. Telling skjer ikke i forhåndsvisning (iframe) eller på localhost.
- Ikonene `vendor/phosphor` (Phosphor Icons): MIT-lisens
- Notetegnene i notevisningen (nøkler, fortegn, notehode) er omriss fra Bravura, Steinberg Media Technologies: SIL Open Font License 1.1
- Demosporet `demo/lotti-crucifixus-a-8.mid`: Antonio Lotti (1667–1740), Crucifixus a 8. Fri utgave fra Choral Public Domain Library (cpdl.org) under CPDL-lisensen.
- Demosporet `demo/syng-hjerte.bin`: Syng hjerte, syng en aftensang. Norsk folketone fra Hemne etter Magnhild Gravdal, arr. Håvard Gravdal (2022), tekst Hans Adolph Brorson. Gjengitt med tillatelse fra Håvard Gravdal. Vernet av opphavsrett, skal ikke gjenbrukes utenfor appen.
- Skriftene Inter, Gelasio og Arimo `vendor/fonts`: SIL Open Font License 1.1
- Logoen `icons/logo-light.svg`: ChoirMIDI
