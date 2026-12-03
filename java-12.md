# RideShare · Java 12 · Pranim i sigurt

## Çfarë u zbatua

- Rruga `POST /api/kerkesat/[id]/prano` merr vetëm ID-në e kërkesës nga URL-ja. Kontrollon sesionin në server dhe refuzon ID jo numerike ose më të vogël se 1 para shkrimit.
- Identiteti i shoferit merret vetëm nga sesioni. Funksioni në PostgreSQL krahason identitetin me `udhetimet.shofer_id`; roli, pronari dhe numri i vendeve nga klienti nuk përdoren.
- `prano_kerkese` bllokon rreshtin e udhëtimit me `FOR UPDATE`, kontrollon statusin dhe kapacitetin, pastaj ndryshon vendet, statusin dhe njoftimin brenda së njëjtës thirrje/transaksion.
- Bllokimi serializon pranimin e dy kërkesave të ndryshme për udhëtimin e fundit. Statusi i pranuar është idempotent: riprovimi kthen sukses të shënuar `alreadyAccepted`, pa ulur sërish vendet.
- Përgjigjet dallojnë hyrjen e kërkuar (401), ID-në e pavlefshme (400), shoferin e palejuar (403), kërkesën që mungon (404), konfliktet e statusit/vendeve (409) dhe dështimin e ruajtjes (503).
- `schema.sql` ka `CHECK (vende >= 0)` si mbrojtje shtesë.

## Skedarët dhe instalimi

- `app/api/kerkesat/[id]/prano/route.ts` — validimi, identiteti i sesionit dhe përgjigjet HTTP.
- `schema-java12.sql` — funksioni atomik i pranimit.
- Ekzekuto `schema-java12.sql` në të njëjtën databazë/branch Neon ku përdor `DATABASE_URL`. Kërkon tabelat nga `schema.sql`, `schema-java10.sql` dhe tabelën `njoftimet` nga `schema-java11.sql`.

## Raporti i provave reale

Provat e mëposhtme kërkojnë Neon-in dhe llogaritë testuese të projektit. Nuk janë pretenduar si të kryera nga ky ndryshim kodi.

| Rasti | Përgatitja dhe veprimi | Rezultati që duhet regjistruar |
|---|---|---|
| 1 · Pranim dhe përsëritje | Udhëtim fiktiv me 2 vende, një kërkesë në pritje; pranoje si shofer pronar, rilexo nga të dy sesionet dhe përsërit të njëjtën ID. | Shëno ID-në, vendet para/pas, përgjigjet dhe rreshtat e DB-së. Pritet 1 vend pas pranimit dhe pas përsëritjes. |
| 2 · Refuzim | Provo ID të pavlefshme si pronar; pastaj provo kërkesën me sesion udhëtari, shoferi tjetër dhe pa sesion. | Shëno statusin/mesazhin HTTP dhe vlerat para/pas në DB. Priten përkatësisht 400, 403 dhe 401 pa ndryshim të DB-së. |
| 3 · Gara e vendit të fundit | Udhëtim fiktiv me 1 vend dhe dy kërkesa të ndryshme në pritje; dërgo dy POST-e njëkohësisht (p.sh. `Promise.all`) me sesion shoferi pronar. | Shëno ID-të, dy përgjigjet, mbivendosjen e kërkesave dhe leximin përfundimtar nga DB. Pritet një pranim, një konflikt 409, 0 vende dhe asnjë status/kapacitet i pjesshëm. Rivendos të dhënat fiktive dhe provo rendin tjetër. |

Përdor vetëm të dhëna fiktive; mos vendos sekrete ose `.env` në raport. Plotëso vlerat reale dhe bashkëngjit provat para dorëzimit. Push-i në GitHub dhe feedback-u i Issue kërkojnë llogarinë e përdoruesit.
