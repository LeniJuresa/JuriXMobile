# Quasar App (JurixApp)

---

# Upute za pokretanje quasar projekta na računalu.

- git init
- git remote add origin https://github.com/LeniJuresa/JuriXMobile.git
- git fetch origin
- git checkout -b main
- git branch --set-upstream-to=origin/main main
- git pull origin main --allow-unrelated-histories
  (Opcionalni)
- git branch -M main (Promjena naziva brancha u "main")

Quasar datoteke

- npm install (Za node_modules, ponekad instalira i .quasar)
- npx quasar prepare (ako "npm install" ne kreira .quasar)

---

## Članovi tima

```bash
Leni Jureša
Gabriel Ban
Patrik Redžaj
```

# Tema

JuriX je AutoCentar za rad na automobilima, automehaniku, prodaju i edukaciju.
Ova aplikacije je glavna spojnica između klijenta i JuriX AutoCentra.
Aplikacija služi za kreiranje termina, nabavu dodatnih proizvoda, komunikacija s AutoCentrom, Kontaktiranje pomoći, prijava na evente i druge stvari.

## Funkcionalnosti

### Kreiranje korisničkog računa

- Ispuna osobnih podataka (ime, prezime, telefon, email...)
- Spajanje vozačke dozvole za profil slikanjem ili skeniranjem
- Spajanje registracije vozila za profil slikanjem/skeniranjem prometne

### Rezervacije

- Izrada rezervacije.
- Odabir vremenskog perioda
- Odabir dodataka za rezervaciju (specijalizirani alat, dijagnostika, mentor...)

### Upravljanje rezervacijama

- Uređivanje termina
- Promjena vremenskog perioda

### Podsjetnici

- Obavijesti o nadolazećem terminu
- Obavijest pri kraju termina

### Termin

Aplikacija služi kao ključ za pristup autoCentru, 5 minuta prije početka termina kreira se QR/BAR kod pomoću kojega se ulazi u prostor skeniranjem na čitač na ulazu.

---
