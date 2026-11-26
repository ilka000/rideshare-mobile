# RideShare · Java 11 · Përgjigjja bëhet njoftim

## Çfarë u zbatua

- Pranimi i kërkesës krijon njoftim të ruajtur për udhëtarin e asaj kërkese. Krijimi është pjesë e të njëjtës query të serverit me pranimin dhe uljen atomike të vendeve; kufizimi unik kërkesë/lloj e bën njoftimin idempotent.
- Lista e njoftimeve, numri i palexuar dhe polling-u 5 sekonda janë të dukshëm në aplikacion. Historia lexohet nga serveri; Toast-i shfaqet vetëm kur shfaqet një ID e re pas ngarkimit fillestar.
- Hapja shënon si të lexuar vetëm njoftimin e përdoruesit të kyçur. Serveri verifikon marrësin dhe kërkesën; pas suksesit faqja hap kërkesën/udhëtimin përkatës. Dështimi shfaqet pa pretenduar sukses. Leximi i përsëritur nuk prek kërkesën ose vendet.

## Skedarët

- `schema-java11.sql` — tabela, fusha historike dhe kufizimi unik.
- `app/api/kerkesat/[id]/prano/route.ts` — njoftimi krijohet gjatë pranimit.
- `app/api/njoftimet/route.ts` — listimi personal dhe shënimi si i lexuar me autorizim.
- `components/NjoftimetLive.tsx`, `app/layout.tsx`, `app/globals.css` — lista, numri, polling-u dhe Toast-i.

## Përgatitja dhe provat

`schema-java11.sql` u ekzekutua në Neon, në të njëjtën databazë/branch që përdor `DATABASE_URL`. Verifikimi konfirmoi tabelën `njoftimet` dhe kolonat `id`, `kerkesa_id`, `udhetar_id`, `lloji`, `krijuar_me`, `lexuar_me`.

Provat me dy llogari dhe databazë të konfiguruar mbeten për t'u bërë: shoferi pranon kërkesë dhe udhëtari sheh një njoftim; hapja e shënon të lexuar dhe ruan historinë pas rifreskimit; udhëtari offline merr njoftimin pas rilidhjes pa ID të dytë ose Toast të përsëritur. Këto rezultate nuk raportohen si të verifikuara.

Web Push/VAPID nuk u shtua; është zgjerim opsional sipas detyrës. Raporti dhe `package.json` janë të pranishëm; dorëzimi GitHub dhe feedback-u i profesorit kërkojnë veprimin në llogarinë e përdoruesit.
