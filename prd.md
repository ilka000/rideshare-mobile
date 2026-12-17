# RideShare AAB — Product Requirements Document

## Përmbledhje

RideShare AAB ndihmon studentët të gjejnë ose të ofrojnë udhëtim për në kolegj. Shoferi publikon udhëtimin dhe vendet e lira; udhëtari kërkon një vend; shoferi vendos nëse e pranon kërkesën.

## Problemi

Studentët mund ta kenë të vështirë të arrijnë në AAB në kohë dhe të gjejnë transport të përshtatshëm. Shoferët që udhëtojnë drejt AAB mund të kenë vende të lira, por u mungon një mënyrë e përbashkët për t’i njoftuar udhëtarët dhe për të menaxhuar kërkesat.

## Përdoruesit

- **Shoferi/studenti:** publikon udhëtimin, cakton orën, destinacionin, vendtakimin dhe numrin e vendeve, pastaj pranon ose refuzon kërkesat.
- **Udhëtari/studenti:** shfleton udhëtimet, kontrollon hollësitë dhe kërkon një vend.

## Qëllimi dhe suksesi

Të mundësohet koordinimi i udhëtimeve studentore për në AAB. Rrjedha bazë është e suksesshme kur udhëtari mund të gjejë një udhëtim me vende të lira, të dërgojë kërkesë dhe të shohë përgjigjen, ndërsa shoferi mund ta menaxhojë kërkesën dhe numri i vendeve pasqyron gjendjen e fundit.

## Kërkesat funksionale

1. Aplikacioni paraqet listën e udhëtimeve me nisjen, destinacionin, orën dhe vendet e lira.
2. Udhëtari mund të hapë hollësitë e një udhëtimi dhe të dërgojë kërkesë për vend.
3. Kërkesa ruhet me status, në mënyrë që udhëtari dhe shoferi të mund ta shohin përgjigjen.
4. Vetëm shoferi pronar mund të ndryshojë udhëtimin ose të vendosë për kërkesat e tij.
5. Pranimi i kërkesës konsumon vetëm një vend dhe nuk lejohet kur nuk ka vende të lira.

## MVP — versioni minimal

- Shoferi publikon udhëtimin.
- Udhëtari kërkon një vend.
- Shoferi pranon ose refuzon kërkesën dhe statusi ruhet.

## Jashtë fushëveprimit fillestar

Pagesat brenda aplikacionit dhe veçoritë e avancuara të koordinimit nuk janë pjesë e MVP-së.

## Kërkesa jo-funksionale

- Ndërfaqja duhet të jetë e përdorshme në ekran të telefonit.
- Të dhënat dhe veprimet që ndryshojnë rezervimet duhet të ruhen në server.
- Informacioni privat i hyrjes dhe lidhjes me databazën nuk duhet të futet në Git.

## Rreziqe dhe supozime

- Përdoruesit janë studentë të AAB që udhëtojnë drejt kolegjit.
- Disponueshmëria e një vendi duhet kontrolluar sërish në server kur shoferi pranon kërkesën, sepse mund të ketë kërkesa të njëkohshme.
- Udhëtimet dhe llogaritë testuese përdoren për prova; përdoruesit duhet të koordinojnë veçmas detajet reale të udhëtimit.
