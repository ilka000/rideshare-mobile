# RideShare · Java 13 · Gjashtë matje me Lighthouse

## Faqja dhe problemi

- Faqja: detajet e udhëtimit, `/udhetimi/[id]` (përdor të njëjtin ID fiktiv në të gjitha auditimet).
- Metrika: Cumulative Layout Shift (CLS).
- Problemi i vëzhguar në kod: paneli i njoftimeve ngarkohet nga shfletuesi pas hapjes së faqes dhe mund të rritet mbi përmbajtjen kryesore, duke e shtyrë atë poshtë.
- Ndryshimi i vetëm: paneli global i njoftimeve tani shfaqet pas faqes, që ngarkimi i tij të mos zhvendosë përmbajtjen e matur. Skedari: `app/layout.tsx`.

## Kushtet e matjes

- URL: **plotëso URL-në lokale ose të publikuar dhe ID-në fiktive**.
- Profili: Chrome Lighthouse · Navigation · Mobile · Performance.
- Nisja: `npm run build` dhe `npm run start` për të dy variantet.
- Cache, rrjeti, shfletuesi dhe gjendja e hyrjes: **plotëso kushtet e përdorura dhe mbaji të njëjta**.
- Commit para ndryshimit: `36fa636` (nisja e punës).
- Commit pas ndryshimit: **plotëso hash-in pas commit-it**.

## Matjet

Vlerat reale nuk janë matur ende në Lighthouse. Plotësoji para dorëzimit; mos përdor vlera shembull.

| Varianti | Matja 1 | Matja 2 | Matja 3 | Mediana |
|---|---:|---:|---:|---:|
| Para | — | — | — | — |
| Pas | — | — | — | — |

Ndryshimi i medianës: **plotëso pas gjashtë auditimeve**. Bashkëngjit ose ruaj një pamje/raport për secilin variant.

## Prova e rezervimit dhe regresioni

Nuk është kryer ende prova me databazën dhe llogaritë testuese. Me udhëtim fiktiv me një vend, regjistro nëse lista e filtruar, detajet dhe dërgimi i kërkesës funksionojnë; pranoje si shoferi pronar; rifresko të dy pamjet dhe riprovo pranimin. Shëno që vendet mbeten zero dhe që llogaria tjetër nuk sheh kërkesën private. Regjistro njoftimin nëse shfaqet.

## Provat e ruajtura

- Para: **shto raportin ose pamjen Lighthouse**.
- Pas: **shto raportin ose pamjen Lighthouse**.
- Rezervimi: **shëno rezultatet reale dhe çfarë mbeti pa provuar**.
