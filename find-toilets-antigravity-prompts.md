# FindToilet: steg-för-steg-prompts för Antigravity

Flutter-app (iOS + Android) + egen Python-API (FastAPI) + MongoDB.

**Så använder du filen**
- Kör stegen i ordning. Klistra in **en prompt i taget** i Antigravity.
- Testa att allt fungerar innan du går vidare till nästa steg.
- Bifoga **alla 4 designbilder** i STEG 1 och i alla steg som bygger skärmar (STEG 9–14).
- Be Antigravity göra en git-commit efter varje steg som blev bra.

---

## STEG 0: Förberedelser (gör själv, ingen prompt)

1. Installera:
   - **Flutter** (flutter.dev) och kör `flutter doctor` tills allt är grönt
   - **Android Studio** (för Android-emulator)
   - **Xcode** (endast på Mac, krävs för att bygga iOS-appen)
   - **Python 3.11+**
   - **Node.js** (behövs för `npx`)
2. Skapa ett gratis konto på **MongoDB Atlas** (mongodb.com/atlas):
   - Skapa ett gratis kluster (M0)
   - Skapa en databasanvändare
   - Under Network Access: lägg till din IP (eller `0.0.0.0/0` under utvecklingen)
   - Kopiera din connection string: `mongodb+srv://...`
3. Skapa en tom mapp `findtoilet/` och öppna den i Antigravity.
4. Kör det här i Antigravitys terminal:

```bash
npx skills add https://github.com/emilkowalski/skills --skill apple-design
```

5. Lägg dina 4 designbilder i `findtoilet/design/` (t.ex. `design-1.webp` … `design-4.webp`).

---

## STEG 1: Projektbeskrivning och regler (viktigast, bifoga bilderna)

```
Vi ska bygga en komplett app som heter "FindToilet". Den hjälper användaren att hitta
närmaste toalett, t.ex. hos McDonald's, Burger King, MAX, Espresso House, Nordic Wellness
och SATS. Det är ett skolprojekt i min programmeringskurs.

Använd skillen "apple-design" som jag har installerat, genom hela projektet.

DESIGNEN ÄR HELIG
Jag har bifogat 4 designbilder, och de ligger också i mappen /design.
Designen kommer från en paketspårningsapp. Vi följer den EXAKT: layout, avstånd,
hörnradier, typsnitt, färger, ikonstil, kort, statusbrickor, bottenmeny och karta.
Det enda vi byter är innehållet: "paket" blir "toaletter".
Hitta inte på egna designidéer. Är något oklart: kolla bilderna eller fråga mig.

TEKNIK
- App: Flutter (iOS + Android), state management: Riverpod, navigation: go_router
- Karta: flutter_map + OpenStreetMap-data, plats: geolocator
- Backend: Python + FastAPI + MongoDB (pymongo/motor)
- Databas: MongoDB Atlas med geo-index (2dsphere) för latitude/longitude
- Språk: svenska och engelska (följer telefonens språk, kan ändras i inställningar)
- Tema: ljust som standard (som designen), mörkt läge finns i inställningar
  (Ljust / Mörkt / Följ systemet)

MAPPSTRUKTUR
findtoilet/
  design/        (designbilderna)
  backend/       (Python-API)
  app/           (Flutter-appen)
  PROJECT.md     (den här beskrivningen + designsystemet)

UPPGIFT NU
1. Skapa mappstrukturen ovan.
2. Skapa PROJECT.md och skriv in hela den här beskrivningen samt designsystemet
   som jag skickar i nästa meddelande.
3. Läs igenom designbilderna och skriv i PROJECT.md en lista över varje skärm
   och varje komponent du ser, med mått och färger.
Bygg ingen kod än. Visa mig listan när du är klar.
```

---

## STEG 2: Designsystemet (bifoga bilderna igen)

```
Lägg in det här designsystemet i PROJECT.md. Det gäller ALLTID i hela appen.

TYPSNITT
- DM Sans (paketet google_fonts), i hela appen. Inga andra typsnitt.
- Storlekar: stor titel 28 SemiBold | skärmtitel 24 SemiBold | korttitel 18 Medium |
  brödtext 15 Regular | etikett 13 Regular | statusbricka 12 Medium VERSALER

FÄRGER (exakt från designbild 4)
- Mörk: #292928 (text, mörka kortet, aktiv ikon)
- Ljusgrå: #F2F3F4 (sökfält, listkort, runda snabbknappar)
- Lime: #C3F832 (accent: ÖPPET-brickor, progressbar, markerad ikon)
- Vit: #FFFFFF (bakgrund)
- Extra från designen:
  - Grå text: #8E8E93
  - Tunn ram: #E5E5EA
  - Lavendel (som "PACKED"-brickan): bakgrund #E9C9FF, text #292928
    Används för "ENDAST KUNDER"/"MEDLEMMAR".
  - Stängd: bakgrund #E5E5EA, text #8E8E93

MÖRKT LÄGE
- Bakgrund #121212, ytor/listkort #1E1E1E, text #F2F3F4, grå text #8E8E93
- Det mörka hero-kortet blir #2A2A29 med 1px ram #3A3A3A
- Lime #C3F832 är densamma i båda lägena
- Kartan: ljus stil i ljust läge, mörk stil i mörkt läge

FORMER OCH AVSTÅND
- Skärmens sidomarginal: 20
- Hero-kortet (mörkt): radie 24, padding 24
- Listkort: radie 20, padding 20, bakgrund #F2F3F4, INGA skuggor
- Sökfält: höjd 52, radie 16, bakgrund #F2F3F4, sökikon till vänster,
  skanna-ikon till höger
- Statusbricka: radie 6, padding 6x10, VERSALER
- Snabbknappar: runda cirklar 64x64, bakgrund #F2F3F4, ikon 24 i mitten,
  etikett under (15 Regular)
- Progressbar: höjd 6, rundad, lime på ljus bana (på mörkt kort: mörkgrå bana)
- Info-ruta (som "Payment info"): 1.2px ram i #292928, radie 16, rader med grå
  etikett till vänster och värde till höger, tunn avdelare, sista raden i fetstil
- Konturknapp (som "Expected delivery"): full bredd, 1px ram #E5E5EA,
  radie 999, grå text, centrerad

IKONER
- Endast tunna konturikoner (linjebredd ~1.5), samma stil som i bilderna.
  Använd paketet lucide_icons_flutter (eller phosphor_flutter, light-varianten).
- Inga emojis, inga fyllda ikoner (förutom kartnålen).

BOTTENMENY (4 flikar, exakt som designen)
- Hem | Karta | Sök | Inställningar
- Aktiv: ikon och text i #292928. Inaktiv: #8E8E93. Vit bakgrund, ingen skugga.

ANIMATIONER
- Mjuka och korta (200–300 ms), iOS-känsla enligt apple-design-skillen.
- Tryck på kort/knappar ger en liten skalning (0.97).
- Haptisk feedback vid tryck på viktiga knappar.

Svara med "Designsystem sparat" och en kort sammanfattning.
```

---

## STEG 3: Backend, grunden

```
Bygg grunden till backend i /backend med Python och FastAPI.

- Struktur:
  backend/
    app/
      main.py
      config.py        (läser .env)
      database.py      (MongoDB-anslutning)
      models.py        (Pydantic-modeller)
      routers/
        toilets.py
        chains.py
        reviews.py
    scripts/
    requirements.txt
    .env.example
    .gitignore         (.env, __pycache__, venv)
    README.md          (hur man startar)
- .env innehåller: MONGODB_URI, DB_NAME=findtoilet, ADMIN_API_KEY
- Lägg ALDRIG riktiga lösenord i koden. .env får aldrig committas.
- Aktivera CORS så att appen kan anropa API:et.
- Lägg till GET /health som returnerar {"status": "ok"}.

Skapa en virtuell miljö, installera paketen och starta servern med uvicorn.
Visa att /health och /docs fungerar.
Säg till när jag ska klistra in min MongoDB connection string i .env.
```

---

## STEG 4: Datamodell och API-endpoints

```
Bygg datamodellen och alla endpoints.

COLLECTION "toilets", ett dokument per toalett:
{
  "_id": ObjectId,
  "name": "McDonald's Kungsgatan",
  "chain": "mcdonalds",              // slug, kopplad till chains
  "address": "Kungsgatan 4",
  "city": "Stockholm",
  "location": { "type": "Point", "coordinates": [longitude, latitude] },
  "access": "customers",             // "public" | "customers" | "members"
  "price_sek": 0,
  "requires_code": true,             // t.ex. kod på kvittot
  "wheelchair": true,
  "baby_changing": true,
  "gender_neutral": true,
  "opening_hours": "Mo-Su 07:00-23:00", // OSM-format
  "rating_avg": 4.2,
  "rating_count": 12,
  "source": "osm" | "manual",
  "osm_id": "node/123456",           // om källan är OSM
  "updated_at": datetime
}

VIKTIGT: GeoJSON har ordningen [longitude, latitude], INTE [lat, lng].
API:et ska ändå ta emot och returnera "latitude" och "longitude" som separata,
tydliga fält, så att appen aldrig blandar ihop dem.

Skapa ett 2dsphere-index på "location" och ett textindex på name, address och city.

COLLECTION "chains":
{ "slug": "mcdonalds", "name": "McDonald's", "logo": "mcdonalds.png",
  "default_access": "customers", "note": "Koden står på kvittot" }
Kedjor: mcdonalds, burgerking, max, espressohouse, nordicwellness, sats
(plus "public" för kommunala/offentliga toaletter).

COLLECTION "reviews":
{ toilet_id, rating (1-5), comment, cleanliness (1-5), created_at }

ENDPOINTS
- GET  /toilets/nearby?lat=&lng=&radius_m=2000&limit=50
       &chain=&open_now=&free=&wheelchair=
  → sorterat på avstånd. Varje svar har distance_m och is_open_now.
- GET  /toilets/search?q=&lat=&lng=   → fritext (namn, adress, stad, kedja)
- GET  /toilets/{id}                  → en toalett med all info
- GET  /chains                        → alla kedjor
- GET  /toilets/{id}/reviews
- POST /toilets/{id}/reviews          → skapar recension och uppdaterar rating_avg
- POST /toilets                       → lägg till toalett (kräver header X-API-Key = ADMIN_API_KEY)
- PUT  /toilets/{id}                  → ändra (kräver X-API-Key)
- DELETE /toilets/{id}                → ta bort (kräver X-API-Key)

ÖPPETTIDER
Räkna ut is_open_now på servern utifrån opening_hours (svensk tid, Europe/Stockholm).
Klarar du inte att tolka formatet ska is_open_now vara null ("Okänt").
Returnera också opening_hours_by_day: en lista med 7 dagar och tider, för detaljskärmen.

Validera all input med Pydantic: lat mellan -90 och 90, lng mellan -180 och 180.
Skriv tester med pytest för nearby, search och öppettider. Kör testerna och visa resultatet.
```

---

## STEG 5: Fyll databasen med riktiga platser

```
Skapa scripts/import_osm.py som hämtar RIKTIGA toalettplatser med exakta koordinater
från OpenStreetMap via Overpass API (https://overpass-api.de/api/interpreter).
Hitta inte på några koordinater.

Hämta i Sverige:
1. Kedjor (via taggen brand eller name):
   McDonald's, Burger King, Max, Espresso House, Nordic Wellness, SATS
   - Restauranger och caféer: access = "customers"
   - Gym (Nordic Wellness, SATS): access = "members"
2. Offentliga toaletter: amenity=toilets → chain = "public", access = "public".
   Läs fee, wheelchair, changing_table och opening_hours från taggarna.

Regler:
- För byggnader (way) används mittpunkten ("out center").
- Spara osm_id och uppdatera befintliga dokument i stället för att skapa dubbletter (upsert).
- Var snäll mot Overpass: en kedja i taget, paus mellan anropen, timeout 120 s.
- Skriv ut hur många som importerades per kedja.

Skapa också scripts/import_csv.py så att jag själv kan lägga till platser
från data/toilets.csv med kolumnerna:
name,chain,address,city,latitude,longitude,access,price_sek,requires_code,wheelchair,baby_changing,opening_hours
Lägg en exempel-CSV med 2 rader och förklara hur jag hittar latitude/longitude
(högerklick i Google Maps → klicka på koordinaterna så kopieras de).

Skapa till sist scripts/seed_chains.py som fyller collectionen chains.
Kör alla tre scripten och visa resultatet.

Lägg till i README: "Kartdata © OpenStreetMap contributors (ODbL)".
```

---

## STEG 6: Testa API:et

```
Testa hela API:et med riktiga anrop och visa svaren:
1. GET /toilets/nearby med Sergels torg i Stockholm (lat 59.3326, lng 18.0649), radie 1000 m
2. GET /toilets/nearby med chain=mcdonalds och open_now=true
3. GET /toilets/search?q=espresso
4. POST /toilets med och utan API-nyckel (utan ska ge 401)
5. POST en recension och kolla att rating_avg uppdateras

Kontrollera att avstånden är rimliga och att latitude och longitude inte har bytt plats.
Fixa alla fel du hittar.
```

---

## STEG 7: Flutter-projektet, tema och språk

```
Skapa Flutter-appen i /app (iOS och Android). Följ PROJECT.md och designsystemet exakt.

1. Paket: flutter_riverpod, go_router, dio, google_fonts, flutter_map, latlong2,
   geolocator, url_launcher, shared_preferences, lucide_icons_flutter,
   flutter_localizations, intl, cached_network_image, shimmer
2. Struktur:
   lib/
     main.dart
     core/theme/       (app_colors.dart, app_text.dart, app_theme.dart: ljust + mörkt)
     core/l10n/        (app_sv.arb, app_en.arb)
     core/api/         (api_client.dart, baseUrl från --dart-define)
     models/           (toilet.dart, chain.dart, review.dart)
     features/home/ map/ search/ toilet_detail/ settings/ favorites/
     widgets/          (återanvändbara komponenter)
3. Alla färger, typsnitt och radier från designsystemet som konstanter. Inga hårdkodade
   färger i skärmarna.
4. Tema: Ljust (standard) / Mörkt / Följ systemet, sparas med shared_preferences.
5. Språk: svenska + engelska, följer telefonen och kan ändras i inställningar.
   ALL text ska ligga i .arb-filerna.
6. API-adress:
   - Android-emulator: http://10.0.2.2:8000
   - iOS-simulator: http://127.0.0.1:8000
   - Riktig telefon: datorns lokala IP
   Gör så att den sätts med --dart-define=API_URL=...
7. Platsbehörighet:
   - iOS Info.plist: NSLocationWhenInUseUsageDescription
     "FindToilet använder din plats för att visa toaletter nära dig."
   - Android: ACCESS_FINE_LOCATION och ACCESS_COARSE_LOCATION
8. Appnamn: "FindToilet". Lägg en enkel app-ikon (lime bakgrund, mörk nål-ikon)
   med flutter_launcher_icons.

Kör appen på en emulator och visa en tom skärm med rätt typsnitt och bottenmeny.
```

---

## STEG 8: Komponenterna (bifoga bilderna)

```
Bygg alla återanvändbara komponenter i lib/widgets/. De ska se EXAKT ut som i
designbilderna. Bygg en tillfällig "komponentsida" där alla visas, så att jag kan jämföra.

1. StatusPill: varianter ÖPPET (lime), STÄNGT (grå), ENDAST KUNDER (lavendel),
   MEDLEMMAR (lavendel), GRATIS (lime), OKÄNT (grå)
2. SearchField: "Sök toalett..." + skanna-ikon (som "Track package...")
3. HeroCard: det mörka kortet (se steg 9)
4. QuickAction: rund ljusgrå cirkel med ikon + etikett under
5. ToiletListCard: ljusgrått kort, "Du → McDonald's Kungsgatan" eller namn + adress,
   avstånd under i grått och StatusPill till höger (exakt som Florence → Stockholm-korten)
6. ProgressBar: lime, rundad
7. InfoBox: rutan med ram (som "Payment info")
8. TimelineItem: tidslinje med lime cirkel för "idag" och små prickar för övriga
9. OutlinePillButton: (som "Expected delivery on Dec 15")
10. AppBottomNav: Hem | Karta | Sök | Inställningar
11. MapMarker: rund vit bubbla med kedjans logga (assets/logos/), lime ram när vald.
    Användarens position: mörk prick med lime ring som pulserar mjukt.
12. Skeleton-laddning (shimmer) för listkort och hero-kort.

Loggor: lägg bilder i assets/logos/ (mcdonalds.png, burgerking.png, max.png,
espressohouse.png, nordicwellness.png, sats.png, public.png). Saknas en logga ska en
cirkel med kedjans initialer visas i stället.

Visa komponentsidan i både ljust och mörkt läge.
```

---

## STEG 9: Hemskärmen (bifoga bild 2, mittentelefonen)

```
Bygg hemskärmen. Den ska vara en EXAKT kopia av mittentelefonen i bild 2, med detta innehåll:

1. Header: liten rund profilbild + "Hej!" (eller användarnamn) till vänster.
   Till höger två ikoner: favoriter (dokumentikonen) och notiser (klockan).
2. Sökfält: "Sök toalett..." → öppnar sökskärmen.
3. HeroCard (mörkt kort) = NÄRMASTE TOALETT just nu:
   - StatusPill: ÖPPET / STÄNGT / ENDAST KUNDER
   - Rad: "Du → McDonald's Kungsgatan" (pilen exakt som i designen)
   - Under i grått: adressen
   - Progressbar: visar hur nära du är (full = framme, tom = 1 km eller längre)
   - Längst ner: grå etikett "Gångavstånd" och värdet "350 m · 4 min"
   - Tryck → detaljskärmen
4. Fyra snabbknappar (som Price/Point/Activity/Support):
   - "Gratis" → filtrerar gratis toaletter
   - "Karta" → öppnar kartan
   - "Öppet nu" → filtrerar öppna
   - "Tillgänglig" → filtrerar rullstolsanpassade
   Aktivt filter: cirkeln blir lime.
5. "Nära dig" + "Visa alla >" (som "Packages / See all")
6. Lista med ToiletListCard för de 10 närmaste.
7. Dra ner för att uppdatera.

Tillstånd som måste finnas:
- Laddar: skeletons
- Ingen platsbehörighet: vänligt kort med knapp "Tillåt plats"
- Inget hittat: "Inga toaletter inom 2 km" + knapp "Öka avståndet"
- Fel/offline: "Kunde inte hämta toaletter" + "Försök igen"

Hämta data från GET /toilets/nearby med användarens riktiga position.
Jämför med bild 2 och fixa alla skillnader i avstånd, storlekar och färger.
```

---

## STEG 10: Kartskärmen (bifoga bild 1 och 2, vänstra telefonen)

```
Bygg kartskärmen. Den ska vara EXAKT som den vänstra telefonen i bild 2.

KARTA
- flutter_map med ljusgrå kartstil: CARTO Positron
  (https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png).
  Mörkt läge: CARTO Dark Matter (dark_all).
- Visa attribution: "© OpenStreetMap contributors © CARTO" (litet, i ett hörn).
- Användarens position som pulserande prick. Knapp för att centrera på mig.
- Alla toaletter i närheten som MapMarker med kedjans logga.
  Hämta nya när kartan flyttas (debounce 500 ms). Kluster när man zoomar ut.

TOPPEN (som i designen)
- Tillbaka-pil, titel i mitten (t.ex. "Toaletter nära dig"), tre prickar till höger
  (meny: filtrera på kedja).

VALD TOALETT
- Tryck på en markör → stor titel med nål-ikon på kartan (som "📍 Stockholm" i designen,
  men med en riktig ikon och utan emoji) och ett vitt kort längst ner, EXAKT som kortet i designen:
  - StatusPill
  - "Du → McDonald's Kungsgatan" + progressbar
  - Grå rad: adress
  - Rutnät 2x2 (som Sender/Departured/Distance/Weight):
    Kedja | Öppettider idag
    Avstånd | Gångtid
  - Nedersta raden (som Courier): kedjans logga + namn,
    ikoner till höger: "Visa info" och "Navigera"
- Rutten från mig till toaletten ritas som en PRICKAD mörk linje (#292928),
  exakt som i designen.
  Gångväg: https://routing.openstreetmap.de/routed-foot/route/v1/foot/{lng},{lat};{lng},{lat}?overview=full&geometries=geojson
  Fungerar inte routingen: rita en rak prickad linje.
```

---

## STEG 11: Detaljskärmen (bifoga bild 2, högra telefonen)

```
Bygg detaljskärmen för en toalett. Den ska vara EXAKT som den högra telefonen i bild 2.

- Topp: tillbaka-pil, "McDonald's Kungsgatan" i mitten, dela-ikon till höger
  (delar namn + Google Maps-länk).
- StatusPill (ÖPPET / STÄNGT / ENDAST KUNDER)
- Stor titel: toalettens namn. Till höger: hjärtikon för favorit
  (på samma plats som pennikonen i designen).
- ÖPPETTIDER som tidslinjen i designen:
  - Översta raden: lime cirkel med klockikon + "Öppet idag" + "07:00–23:00"
  - Under: de kommande dagarna med prickar och grå text
  - "Visa alla dagar ⌄" (som "Show early events") fäller ut hela veckan
- OutlinePillButton: "Stänger om 2 h 15 min" eller "Öppnar kl. 07:00"
- "Information" (som "Payment info") i en InfoBox:
  Pris | Gratis / 10 kr
  Kod krävs | Ja, på kvittot
  Rullstolsanpassad | Ja
  Skötbord | Ja
  ──────────
  BETYG | ★ 4,2 (12)
- Recensioner: de 3 senaste, plus knappen "Skriv recension" (betyg 1–5, renlighet 1–5, kommentar)
- Stor svart knapp längst ner, fast: "Navigera hit" (se steg 13)
- Liten textlänk: "Rapportera fel" (öppnar ett formulär)
```

---

## STEG 12: Sökskärmen

```
Bygg sökskärmen i samma stil som resten av appen.

- Sökfält överst, fokuserat direkt, sökning medan man skriver (debounce 300 ms)
  mot GET /toilets/search.
- Under sökfältet: rad med kedjeval som runda logga-knappar (McDonald's, Burger King,
  MAX, Espresso House, Nordic Wellness, SATS, Offentliga). Vald kedja får lime ram.
- Filterchips: Öppet nu | Gratis | Rullstolsanpassad | Skötbord
- Resultat som ToiletListCard sorterat på avstånd.
- Senaste sökningar sparas lokalt (max 5) och visas när fältet är tomt.
- Tomt resultat: "Inga träffar för 'xxx'".
```

---

## STEG 13: Navigering

```
Gör så att "Navigera hit" fungerar:

1. Visa ett bottenblad (iOS-stil) med alternativen:
   - Apple Kartor (bara på iOS): http://maps.apple.com/?daddr=LAT,LNG&dirflg=w
   - Google Maps: https://www.google.com/maps/dir/?api=1&destination=LAT,LNG&travelmode=walking
   - Visa rutt i appen → kartskärmen med prickad gånglinje
2. Använd url_launcher. Lägg in LSApplicationQueriesSchemes i iOS och
   <queries> i AndroidManifest så att länkarna kan öppnas.
3. Testa på både iOS-simulatorn och Android-emulatorn.
```

---

## STEG 14: Favoriter, inställningar och onboarding

```
1. Favoriter: spara toalett-id lokalt (shared_preferences). Favoritikonen i headern
   öppnar listan med ToiletListCard.
2. Inställningar (bottenmenyn), i samma stil som InfoBox-rutorna:
   - Utseende: Ljust / Mörkt / Följ systemet
   - Språk: Svenska / English / Följ systemet
   - Sökradie: 500 m / 1 km / 2 km / 5 km
   - Platsbehörighet: status + knapp till telefonens inställningar
   - Om appen: version, "Kartdata © OpenStreetMap contributors"
3. Onboarding första gången appen öppnas (3 enkla sidor i samma stil):
   "Hitta närmaste toalett" → "Se öppettider och info" → "Tillåt plats"
   (lime knapp). Visas bara en gång.
4. Splash screen: vit bakgrund med app-ikonen.
```

---

## STEG 15: Finputs och kvalitetskoll (bifoga alla bilderna)

```
Gå igenom HELA appen skärm för skärm och jämför med designbilderna.
1. Lista varje skillnad (avstånd, storlek, färg, radie, ikon, typsnitt) och fixa den.
2. Kontrollera att mörkt läge ser bra ut på alla skärmar.
3. Kontrollera att all text finns på både svenska och engelska (ingen hårdkodad text).
4. Testa på en liten telefon (iPhone SE) och en stor (iPhone Pro Max / Pixel 8 Pro).
5. Tillgänglighet: knappar minst 44x44, Semantics-etiketter, och appen ska klara
   större textstorlek.
6. Kör "flutter analyze" och fixa alla varningar.
7. Skriv widgettester för HeroCard, ToiletListCard och StatusPill.
Visa skärmdumpar av alla skärmar i ljust och mörkt läge.
```

---

## STEG 16: Lägg ut API:et på nätet

```
Hjälp mig lägga ut backend gratis på Render.com (eller Railway), så att appen
fungerar utan att min dator är igång.
- Skapa en Dockerfile eller render.yaml
- Miljövariabler (MONGODB_URI, ADMIN_API_KEY) läggs in på Render, INTE i koden
- I MongoDB Atlas: tillåt anslutning från Render
- Testa /health på den publika adressen
- Bygg appen med --dart-define=API_URL=https://min-adress.onrender.com
Förklara varje steg enkelt, som om jag aldrig gjort det förut.
```

---

## STEG 17: Bygg apparna

```
Hjälp mig bygga appen för båda plattformarna:

ANDROID
- Skapa en signeringsnyckel (keystore) och lägg den utanför git
- flutter build apk --release (för att testa på telefonen)
- flutter build appbundle --release (för Google Play)

IOS (kräver Mac + Xcode)
- Ställ in Bundle ID (t.ex. se.blakesportfolio.findtoilet) och mitt Apple-ID under Signing
- Kör appen på min egen iPhone via Xcode
- flutter build ipa (för TestFlight/App Store; kräver Apple Developer-konto)

Förklara steg för steg och säg till var jag behöver klicka själv.
```

---

## Rättningsprompts (när något inte blir rätt)

- `Jämför [skärm] med designbilden. Lista 5 skillnader och fixa dem.`
- `Det här följer inte designsystemet i PROJECT.md. Läs det igen och gör om [komponent].`
- `Det mörka kortet ska se EXAKT ut som "Norra Nynäshamn → Stockholm"-kortet i bild 2.`
- `Latitude och longitude har bytt plats. GeoJSON är [lng, lat]. Kolla backend och appen.`
- `Ångra senaste ändringen och gör bara X.`

## Bra att veta

- **Kedjornas toaletter är oftast bara för kunder** (kod på kvittot) eller medlemmar (gym).
  Därför har appen fältet `access`, så att användaren ser det direkt.
- **OpenStreetMap-data** kan sakna vissa restauranger. Lägg till dem själv via CSV-scriptet (steg 5).
- **iOS-appen kan bara byggas på en Mac.** Android fungerar på både Windows och Mac.
- **Kedjornas loggor** är varumärken. Det går bra i ett skolprojekt, men publicerar ni appen
  i App Store bör ni använda initialer i stället.
