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
- SHA i ndryshimeve të Java 14: `82fe73e` (`Add Java 14 acceptance tests and report`), i shtyrë në `main`.
- Gabimi i gjetur nga prova me ndryshim të qëllimshëm: nuk është kryer.

## Demoja publike

- URL e verifikuar: https://rideshare-mobile-kzib7ruf9-ilka01.vercel.app
- API-ja `GET /api/udhetimet` u hap dhe ktheu listën e udhëtimeve.
- Vercel e shënoi deployment-in e commit-it `82fe73e` si `Ready` në Production.
- Pajisja, ora, dy sesionet dhe rezultatet pas rifreskimit: nuk janë provuar.

## Nisja lokale

Udhëzimet e instalimit, konfigurimit dhe nisjes janë te [README.md](README.md). Skriptet e disponueshme: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm test`. Emrat e variablave private: `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `GITHUB_ID`, `GITHUB_SECRET`. Vlerat vendosen lokalisht në `.env.local` ose në mjedisin e Vercel; mos i shto në Git.

## Kufizimet

Testet ushtrojnë funksionin e databazës, jo hyrjen përmes GitHub, API-n përmes HTTP apo përvojën në telefon. Ato kërkojnë databazë të veçuar me migrimet përkatëse. Deployment-i në Vercel dhe përgjigjja e API-së u verifikuan; CI dhe testimi me dy llogari reale në telefon mbeten për t'u kryer e regjistruar.
