/* ============================================================
   Gemeinsame Plan-Daten für stromlaufplaene.html UND index.html
   (Schnellfinder auf der Startseite). Neue Pläne NUR hier eintragen.
   Nach Änderungen in beiden Seiten ?v= bei plaene-daten.js erhöhen.
   ============================================================ */
/* ============================================================
   PLÄNE – hier pflegen.
   Nur Pläne in dieser Liste erscheinen auf der Seite.
   digistore: Kauf-Link von Digistore24 (leer = "bald verfügbar")
   preis:     z. B. "19,90 €" (leer = "Preis folgt")
   ============================================================ */
let PLAENE = [
  {solar:100, booster:30, akku:100, inverter:0,    regler:"MPPT 75/10",  seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/770782"},
  {solar:100, booster:30, akku:100, inverter:1000, regler:"MPPT 75/10",  seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/770921"},
  {solar:100, booster:50, akku:100, inverter:0,    regler:"MPPT 75/10",  seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/771188"},
  {solar:100, booster:50, akku:100, inverter:1000, regler:"MPPT 75/10",  seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/770931"},
  {solar:200, booster:30, akku:100, inverter:0,    regler:"MPPT 75/15",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/770897"},
  {solar:200, booster:30, akku:100, inverter:1000, regler:"MPPT 75/15",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/770929"},
  {solar:200, booster:50, akku:100, inverter:0,    regler:"MPPT 75/15",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/771194"},
  {solar:200, booster:50, akku:100, inverter:1000, regler:"MPPT 75/15",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/770932"},
  {solar:300, booster:30, akku:100, inverter:0,    regler:"MPPT 100/20", seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/770911"},
  {solar:300, booster:30, akku:100, inverter:1000, regler:"MPPT 100/20", seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/770930"},
  {solar:300, booster:50, akku:100, inverter:0,    regler:"MPPT 100/20", seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/771195"},
  {solar:300, booster:50, akku:100, inverter:1000, regler:"MPPT 100/20", seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/770933"},
  {solar:100, booster:50, akku:200, inverter:0,    regler:"MPPT 75/10",  seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/771324"},
  {solar:200, booster:50, akku:200, inverter:0,    regler:"MPPT 75/15",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/771323"},
  {solar:300, booster:50, akku:200, inverter:0,    regler:"MPPT 100/20", seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/771322"},
  {solar:100, booster:50, akku:200, inverter:1500, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771326"},
  {solar:200, booster:50, akku:200, inverter:1500, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771325"},
  {solar:300, booster:50, akku:200, inverter:1500, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771197"},
  {solar:100, booster:50, akku:200, inverter:1000, regler:"MPPT 75/10",  seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/771740"},
  {solar:200, booster:50, akku:200, inverter:1000, regler:"MPPT 75/15",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/771741"},
  {solar:300, booster:50, akku:200, inverter:1000, regler:"MPPT 100/20", seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/771742"},
  {solar:100, booster:30, akku:200, inverter:0,    regler:"MPPT 75/10",  seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/771743"},
  {solar:100, booster:30, akku:200, inverter:1000, regler:"MPPT 75/10",  seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/771744"},
  {solar:100, booster:30, akku:200, inverter:1500, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771745"},
  {solar:200, booster:30, akku:200, inverter:0,    regler:"MPPT 75/15",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/771746"},
  {solar:200, booster:30, akku:200, inverter:1000, regler:"MPPT 75/15",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/771747"},
  {solar:200, booster:30, akku:200, inverter:1500, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771748"},
  {solar:300, booster:30, akku:200, inverter:0,    regler:"MPPT 100/20", seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/771749"},
  {solar:300, booster:30, akku:200, inverter:1000, regler:"MPPT 100/20", seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/771751"},
  {solar:300, booster:30, akku:200, inverter:1500, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771752"},
  {solar:100, booster:30, akku:200, inverter:2000, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771949"},
  {solar:100, booster:50, akku:200, inverter:2000, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771950"},
  {solar:200, booster:30, akku:200, inverter:2000, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771951"},
  {solar:200, booster:50, akku:200, inverter:2000, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771952"},
  {solar:300, booster:30, akku:200, inverter:2000, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771954"},
  {solar:300, booster:50, akku:200, inverter:2000, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/771948"},
  {solar:100, booster:30, akku:320, inverter:0,    regler:"MPPT 75/10",  seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/772057"},
  {solar:200, booster:30, akku:320, inverter:0,    regler:"MPPT 75/15",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/772060"},
  {solar:300, booster:30, akku:320, inverter:0,    regler:"MPPT 100/20", seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/772064"},
  {solar:100, booster:50, akku:320, inverter:0,    regler:"MPPT 75/10",  seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/772048"},
  {solar:200, booster:50, akku:320, inverter:0,    regler:"MPPT 75/15",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/772049"},
  {solar:300, booster:50, akku:320, inverter:0,    regler:"MPPT 100/20", seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/772050"},
  {solar:100, booster:30, akku:320, inverter:1000, regler:"MPPT 75/10",  seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/772058"},
  {solar:200, booster:30, akku:320, inverter:1000, regler:"MPPT 75/15",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/772061"},
  {solar:300, booster:30, akku:320, inverter:1000, regler:"MPPT 100/20", seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/772065"},
  {solar:100, booster:50, akku:320, inverter:1000, regler:"MPPT 75/10",  seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/772054"},
  {solar:200, booster:50, akku:320, inverter:1000, regler:"MPPT 75/15",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/772055"},
  {solar:300, booster:50, akku:320, inverter:1000, regler:"MPPT 100/20", seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/772056"},
  {solar:100, booster:30, akku:320, inverter:1500, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772059"},
  {solar:200, booster:30, akku:320, inverter:1500, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772063"},
  {solar:300, booster:30, akku:320, inverter:1500, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772066"},
  {solar:100, booster:50, akku:320, inverter:1500, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772051"},
  {solar:200, booster:50, akku:320, inverter:1500, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772052"},
  {solar:300, booster:50, akku:320, inverter:1500, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772053"},
  {solar:100, booster:30, akku:320, inverter:2000, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772067"},
  {solar:200, booster:30, akku:320, inverter:2000, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772070"},
  {solar:300, booster:30, akku:320, inverter:2000, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772075"},
  {solar:100, booster:50, akku:320, inverter:2000, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772068"},
  {solar:200, booster:50, akku:320, inverter:2000, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772074"},
  {solar:300, booster:50, akku:320, inverter:2000, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/772076"},
  {solar:100, booster:30, akku:640, inverter:0,    regler:"MPPT 75/10",  seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/773849"},
  {solar:100, booster:30, akku:640, inverter:1000, regler:"MPPT 75/10",  seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/773850"},
  {solar:100, booster:30, akku:640, inverter:1500, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773852"},
  {solar:100, booster:30, akku:640, inverter:2000, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773853"},
  {solar:100, booster:30, akku:640, inverter:3000, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773854"},
  {solar:100, booster:50, akku:640, inverter:0,    regler:"MPPT 75/10",  seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/773855"},
  {solar:100, booster:50, akku:640, inverter:1000, regler:"MPPT 75/10",  seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/773856"},
  {solar:100, booster:50, akku:640, inverter:1500, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773857"},
  {solar:100, booster:50, akku:640, inverter:2000, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773858"},
  {solar:100, booster:50, akku:640, inverter:3000, regler:"MPPT 75/10",  seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773859"},
  {solar:200, booster:30, akku:640, inverter:0,    regler:"MPPT 75/15",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/773860"},
  {solar:200, booster:30, akku:640, inverter:1000, regler:"MPPT 75/15",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/773861"},
  {solar:200, booster:30, akku:640, inverter:1500, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773862"},
  {solar:200, booster:30, akku:640, inverter:2000, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773863"},
  {solar:200, booster:30, akku:640, inverter:3000, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773864"},
  {solar:200, booster:50, akku:640, inverter:0,    regler:"MPPT 75/15",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/773865"},
  {solar:200, booster:50, akku:640, inverter:1000, regler:"MPPT 75/15",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/773866"},
  {solar:200, booster:50, akku:640, inverter:1500, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773867"},
  {solar:200, booster:50, akku:640, inverter:2000, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773868"},
  {solar:200, booster:50, akku:640, inverter:3000, regler:"MPPT 75/15",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773869"},
  {solar:300, booster:30, akku:640, inverter:0,    regler:"MPPT 100/20", seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/773870"},
  {solar:300, booster:30, akku:640, inverter:1000, regler:"MPPT 100/20", seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/773871"},
  {solar:300, booster:30, akku:640, inverter:1500, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773872"},
  {solar:300, booster:30, akku:640, inverter:2000, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773873"},
  {solar:300, booster:30, akku:640, inverter:3000, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773874"},
  {solar:300, booster:50, akku:640, inverter:0,    regler:"MPPT 100/20", seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/773875"},
  {solar:300, booster:50, akku:640, inverter:1000, regler:"MPPT 100/20", seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/773876"},
  {solar:300, booster:50, akku:640, inverter:1500, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773877"},
  {solar:300, booster:50, akku:640, inverter:2000, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773878"},
  {solar:300, booster:50, akku:640, inverter:3000, regler:"MPPT 100/20", seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/773848"},
  {solar:400, booster:30, akku:100, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/784259"},
  {solar:400, booster:30, akku:100, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/784260"},
  {solar:400, booster:30, akku:200, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/784261"},
  {solar:400, booster:30, akku:200, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/784262"},
  {solar:400, booster:30, akku:200, inverter:1500,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784263"},
  {solar:400, booster:30, akku:200, inverter:2000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784264"},
  {solar:400, booster:30, akku:320, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/784265"},
  {solar:400, booster:30, akku:320, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/784266"},
  {solar:400, booster:30, akku:320, inverter:1500,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784267"},
  {solar:400, booster:30, akku:320, inverter:2000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784268"},
  {solar:400, booster:30, akku:640, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/784269"},
  {solar:400, booster:30, akku:640, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/784270"},
  {solar:400, booster:30, akku:640, inverter:1500,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784271"},
  {solar:400, booster:30, akku:640, inverter:2000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784272"},
  {solar:400, booster:30, akku:640, inverter:3000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784273"},
  {solar:400, booster:50, akku:100, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/784274"},
  {solar:400, booster:50, akku:100, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/784275"},
  {solar:400, booster:50, akku:200, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/784276"},
  {solar:400, booster:50, akku:200, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/784277"},
  {solar:400, booster:50, akku:200, inverter:1500,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784278"},
  {solar:400, booster:50, akku:200, inverter:2000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784279"},
  {solar:400, booster:50, akku:320, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/784280"},
  {solar:400, booster:50, akku:320, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/784281"},
  {solar:400, booster:50, akku:320, inverter:1500,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784282"},
  {solar:400, booster:50, akku:320, inverter:2000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784283"},
  {solar:400, booster:50, akku:640, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/784284"},
  {solar:400, booster:50, akku:640, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/784285"},
  {solar:400, booster:50, akku:640, inverter:1500,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784286"},
  {solar:400, booster:50, akku:640, inverter:2000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784287"},
  {solar:400, booster:50, akku:640, inverter:3000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/784288"},
  {solar:100, booster:70, akku:200, inverter:0,      regler:"MPPT 75/10",   seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786422"},
  {solar:200, booster:70, akku:200, inverter:0,      regler:"MPPT 75/15",   seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786439"},
  {solar:300, booster:70, akku:200, inverter:0,      regler:"MPPT 100/20",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786454"},
  {solar:400, booster:70, akku:200, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786467"},
  {solar:100, booster:70, akku:200, inverter:1000,   regler:"MPPT 75/10",   seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786425"},
  {solar:200, booster:70, akku:200, inverter:1000,   regler:"MPPT 75/15",   seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786440"},
  {solar:300, booster:70, akku:200, inverter:1000,   regler:"MPPT 100/20",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786455"},
  {solar:400, booster:70, akku:200, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786468"},
  {solar:100, booster:70, akku:200, inverter:1500,   regler:"MPPT 75/10",   seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786427"},
  {solar:200, booster:70, akku:200, inverter:1500,   regler:"MPPT 75/15",   seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786441"},
  {solar:300, booster:70, akku:200, inverter:1500,   regler:"MPPT 100/20",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786456"},
  {solar:400, booster:70, akku:200, inverter:1500,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786469"},
  {solar:100, booster:70, akku:200, inverter:2000,   regler:"MPPT 75/10",   seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786428"},
  {solar:200, booster:70, akku:200, inverter:2000,   regler:"MPPT 75/15",   seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786442"},
  {solar:300, booster:70, akku:200, inverter:2000,   regler:"MPPT 100/20",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786457"},
  {solar:400, booster:70, akku:200, inverter:2000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786470"},
  {solar:100, booster:70, akku:320, inverter:0,      regler:"MPPT 75/10",   seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786429"},
  {solar:200, booster:70, akku:320, inverter:0,      regler:"MPPT 75/15",   seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786444"},
  {solar:300, booster:70, akku:320, inverter:0,      regler:"MPPT 100/20",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786458"},
  {solar:400, booster:70, akku:320, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786471"},
  {solar:100, booster:70, akku:320, inverter:1000,   regler:"MPPT 75/10",   seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786430"},
  {solar:200, booster:70, akku:320, inverter:1000,   regler:"MPPT 75/15",   seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786445"},
  {solar:300, booster:70, akku:320, inverter:1000,   regler:"MPPT 100/20",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786459"},
  {solar:400, booster:70, akku:320, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786472"},
  {solar:100, booster:70, akku:320, inverter:1500,   regler:"MPPT 75/10",   seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786431"},
  {solar:200, booster:70, akku:320, inverter:1500,   regler:"MPPT 75/15",   seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786446"},
  {solar:300, booster:70, akku:320, inverter:1500,   regler:"MPPT 100/20",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786460"},
  {solar:400, booster:70, akku:320, inverter:1500,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786473"},
  {solar:100, booster:70, akku:320, inverter:2000,   regler:"MPPT 75/10",   seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786432"},
  {solar:200, booster:70, akku:320, inverter:2000,   regler:"MPPT 75/15",   seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786447"},
  {solar:300, booster:70, akku:320, inverter:2000,   regler:"MPPT 100/20",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786461"},
  {solar:400, booster:70, akku:320, inverter:2000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786474"},
  {solar:100, booster:70, akku:640, inverter:0,      regler:"MPPT 75/10",   seiten:6, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786433"},
  {solar:200, booster:70, akku:640, inverter:0,      regler:"MPPT 75/15",   seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786448"},
  {solar:300, booster:70, akku:640, inverter:0,      regler:"MPPT 100/20",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786462"},
  {solar:400, booster:70, akku:640, inverter:0,      regler:"MPPT 100/30",  seiten:7, preis:"15 €", digistore:"https://www.checkout-ds24.com/product/786475"},
  {solar:100, booster:70, akku:640, inverter:1000,   regler:"MPPT 75/10",   seiten:7, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786435"},
  {solar:200, booster:70, akku:640, inverter:1000,   regler:"MPPT 75/15",   seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786449"},
  {solar:300, booster:70, akku:640, inverter:1000,   regler:"MPPT 100/20",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786463"},
  {solar:400, booster:70, akku:640, inverter:1000,   regler:"MPPT 100/30",  seiten:8, preis:"17 €", digistore:"https://www.checkout-ds24.com/product/786476"},
  {solar:100, booster:70, akku:640, inverter:1500,   regler:"MPPT 75/10",   seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786436"},
  {solar:200, booster:70, akku:640, inverter:1500,   regler:"MPPT 75/15",   seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786450"},
  {solar:300, booster:70, akku:640, inverter:1500,   regler:"MPPT 100/20",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786464"},
  {solar:400, booster:70, akku:640, inverter:1500,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786477"},
  {solar:100, booster:70, akku:640, inverter:2000,   regler:"MPPT 75/10",   seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786437"},
  {solar:200, booster:70, akku:640, inverter:2000,   regler:"MPPT 75/15",   seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786452"},
  {solar:300, booster:70, akku:640, inverter:2000,   regler:"MPPT 100/20",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786465"},
  {solar:400, booster:70, akku:640, inverter:2000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786478"},
  {solar:100, booster:70, akku:640, inverter:3000,   regler:"MPPT 75/10",   seiten:7, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786438"},
  {solar:200, booster:70, akku:640, inverter:3000,   regler:"MPPT 75/15",   seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786453"},
  {solar:300, booster:70, akku:640, inverter:3000,   regler:"MPPT 100/20",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786466"},
  {solar:400, booster:70, akku:640, inverter:3000,   regler:"MPPT 100/30",  seiten:8, preis:"18 €", digistore:"https://www.checkout-ds24.com/product/786479"},
];

// Rabatt-Aktion: Streichpreis + Aktionspreis bis zum Ende-Zeitpunkt, danach automatisch wieder Normalpreis.
// Rabatt über Digistore24-Rabattcode (code, gleiches Ablaufdatum wie bis); der Kauf-Link bekommt ?voucher=<code>.
// Mehrere Stufen möglich: Es gilt die erste Stufe, deren Zeitraum (von … bis) gerade läuft.
const AKTIONEN = [
  {name: "Black Friday", rabatt: 40, code: "BLACKFRIDAY", von: "2026-11-27T00:00:00+01:00", bis: "2026-11-27T23:59:59+01:00", bisText: "heute, Freitag 27.11., 23:59 Uhr"},
  {name: "Black Week", rabatt: 30, code: "BLACKWEEK", bis: "2026-11-29T23:59:59+01:00", bisText: "Sonntag, 29.11., 23:59 Uhr"},
];
const aktionLaeuft = a => Date.now() >= (a.von ? Date.parse(a.von) : 0) && Date.now() <= Date.parse(a.bis);
const AKTION = AKTIONEN.find(aktionLaeuft) || AKTIONEN[AKTIONEN.length - 1];
const aktionAn = () => aktionLaeuft(AKTION);
const kaufLink = p => aktionAn() ? `${p.digistore}?voucher=${AKTION.code}` : p.digistore;
const euro = n => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(".", ",")) + " €";
const aktionsPreis = p => euro(Math.round(parseFloat(p.preis.replace(",", ".")) * (100 - AKTION.rabatt)) / 100);
const preisHtml = p => !p.preis ? "Preis folgt"
  : aktionAn() ? `<s class="slp-alt">${p.preis}</s> <span class="slp-neu">${aktionsPreis(p)}</span>` : p.preis;

// Seiten im 3D-Karussell (Bild = PDF-Seite, Ordner assets/stromlaufplaene/<plan>/)
// 200–400 W haben auf Seite 6 eine Solar-Alternative (eigene Materialliste), 100 W nicht
const vorschauSeiten = p => {
  const v = [[2,"Gesamtplan"],[3,"Teilplan Batterie"],[4,"Teilplan Ladebooster"],[5,"Teilplan Solar"]];
  let n = 6;
  if (p.solar > 100) v.push([n++, "Solar-Alternative"]);
  if (p.inverter) v.push([n++, "Teilplan 230 V"]);
  return [...v, [n, "Materialliste"], [1, "Hinweise"]];
};
PLAENE.forEach(p => p.vorschau ||= vorschauSeiten(p));

// Ladestrom des Wechselrichters am Landstrom, in A (Ective 1000 W: 20 A, Ective CSI 15 PRO 1500 W: 30 A, Ective CSI 20 PRO Gen2 2000 W: 40 A, Ective CSI 30 PRO Gen2 3000 W: 40 A)
const LADER = {1000: 20, 1500: 30, 2000: 40, 3000: 40};
const KEYS = ["solar","booster","akku","inverter"];
const NAME = {solar:"Solarleistung", booster:"Ladebooster", akku:"Akku", inverter:"Spannungswandler"};
const LABEL = {
  solar: v => v + " W",
  booster: v => v + " A",
  akku: v => v + " Ah",
  inverter: v => v ? v + " W" : "ohne",
};
const SUB = {
  solar: () => "Modulleistung gesamt",
  booster: () => "Ladestrom während der Fahrt",
  akku: () => "12,8 V LiFePO4",
  inverter: v => v ? `Sinus 230 V · ${LADER[v]} A Ladegerät` : "nur 12 V",
};
const slug = p => `plan-solar${p.solar}-booster${p.booster}-akku${p.akku}${p.inverter ? "-" + p.inverter + "w" : ""}`;
// Bilder unter /assets/ sind ein Jahr im Browser gespeichert: nach neuen Vorschaubildern BILD_V erhöhen
const BILD_V = "3";
const bild = p => `assets/stromlaufplaene/${slug(p)}.webp?v=${BILD_V}`;
const titel = p => `Solar ${p.solar} W · Ladebooster ${p.booster} A · Akku ${p.akku} Ah` + (p.inverter ? ` · Wechselrichter ${p.inverter} W mit ${LADER[p.inverter]} A Ladegerät` : "");
