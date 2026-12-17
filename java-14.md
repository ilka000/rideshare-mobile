# RideShare · Java 14 · Testimi dhe publikimi përfundimtar

## Testet e pranimit

Testet te `tests/pranim.test.mjs` thërrasin funksionin PostgreSQL `prano_kerkese` me udhëtime dhe profile fiktive. Ekzekutoji kundër një databaze të veçuar, ku janë aplikuar `schema.sql`, `schema-java10.sql`, `schema-java11.sql` dhe `schema-java12.sql`:

```sh
TEST_DATABASE_URL='URL-ja-e-databazes-se-vecuar' npm test
```

| Rasti | Pritshmëria |
|---|---|
| Pranimi i vlefshëm, 1 vend | `accepted`; kërkesa bëhet `pranuar` dhe vendet bëhen 0 |
| Kërkesa e dytë, pasi vendi i fundit u zu | `no_seats`; kërkesa mbetet `ne_pritje` dhe vendet mbeten 0 |
| Shoferi i një udhëtimi tjetër | `forbidden`; kërkesa mbetet `ne_pritje` dhe vendi mbetet i lirë |

Testet fshijnë udhëtimet fiktive pas ekzekutimit. Pa `TEST_DATABASE_URL`, Node.js i shënon tri testet si të kapërcyera; ky rezultat nuk provon sjelljen e databazës.

## Rezultatet lokale

- Testet: `npm test` — skripti u ekzekutua; të tria rastet u kapërcyen sepse `TEST_DATABASE_URL` nuk ishte vendosur. Sjellja e databazës nuk është verifikuar.
- Build: `npm run build` — kaloi më 17.12.2026.
- SHA i versionit bazë: `8558ab7`. Ndryshimet e kësaj jave nuk janë commit-uar; SHA-ja përfundimtare duhet regjistruar pas commit-it.
- Gabimi i gjetur nga prova me ndryshim të qëllimshëm: nuk është kryer.

## Demoja publike

- URL e Vercel: nuk është verifikuar.
- Commit i publikuar: nuk është verifikuar.
- Pajisja, ora, dy sesionet dhe rezultatet pas rifreskimit: nuk janë provuar.

## Nisja lokale

Udhëzimet e instalimit, konfigurimit dhe nisjes janë te [README.md](README.md). Skriptet e disponueshme: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm test`. Emrat e variablave private: `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `GITHUB_ID`, `GITHUB_SECRET`. Vlerat vendosen lokalisht në `.env.local` ose në mjedisin e Vercel; mos i shto në Git.

## Kufizimet

Testet ushtrojnë funksionin e databazës, jo hyrjen përmes GitHub, API-n përmes HTTP apo përvojën në telefon. Ato kërkojnë databazë të veçuar me migrimet përkatëse. Publikimi në Vercel, CI dhe testimi me dy llogari reale mbeten për t'u kryer e regjistruar.
