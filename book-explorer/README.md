# 📚 Book Explorer - Raamatuotsingu rakendus

Reactil põhinev mitmeleheküljeline veebirakendus, mis võimaldab otsida raamatuid OpenLibrary API-st, vaadata detailset teavet ja salvestada lemmikuid brauseri localStorage'i.

![Rakenduse versioon](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18.x-61dafb)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📋 Sisukord

- [Projekti kirjeldus](#projekti-kirjeldus)
- [Funktsioonid](#funktsioonid)
- [Kasutatud API](#kasutatud-api)
- [Tehnoloogiad](#tehnoloogiad)
- [Projekti struktuur](#projekti-struktuur)
- [Installimine ja käivitamine](#installimine-ja-käivitamine)
- [Kuidas kasutada](#kuidas-kasutada)
- [Tõrkeotsing](#tõrkeotsing)
- [Autor](#autor)

---

## 📖 Projekti kirjeldus

**Book Explorer** on veebirakendus, mis võimaldab kasutajatel:

- Otsida raamatuid üle 40 miljoni raamatu kogust
- Vaadata iga raamatu kohta detailset teavet (autor, kirjastus, ilmumisaasta, lehekülgede arv)
- Filtreerida ja sorteerida otsingutulemusi
- Salvestada lemmikraamatuid (andmed säilivad brauseri localStorage'is)

Rakendus on loodud **React** raamistikus ja kasutab **OpenLibrary API**-d, mis on täiesti tasuta ega vaja API võtit.

---

## ✨ Funktsioonid

| Funktsioon | Kirjeldus |
|------------|-----------|
| 🔍 **Otsing** | Otsi raamatuid pealkirja või autori nime järgi |
| 📊 **Filtreerimine** | Filtreeri tulemusi nime järgi reaalajas |
| 📈 **Sorteerimine** | Sorteeri pealkirja (A-Z) või ilmumisaasta järgi |
| 📄 **Detailvaade** | Vaata iga raamatu kohta põhjalikku informatsiooni |
| ❤️ **Lemmikud** | Lisa raamatuid lemmikutesse (salvestub automaatselt) |
| 💾 **LocalStorage** | Lemmikud säilivad pärast brauseri sulgemist |
| ⏳ **Laadimisolek** | Spinner API päringute ajal |
| ⚠️ **Veahaldus** | Kasutajasõbralikud veateated |
| 📱 **Responsiivne** | Töötab suurepäraselt kõigil seadmetel |

---

## 🌐 Kasutatud API

### **OpenLibrary API**

OpenLibrary on avatud raamatukogu projekt, mis pakub tasuta API-d raamatute andmete pärimiseks.

#### API dokumentatsioon
- **Pealeht:** https://openlibrary.org/developers/api
- **Otsingu API:** https://openlibrary.org/dev/docs/api/search
- **Raamatu detailid:** https://openlibrary.org/dev/docs/api/works
- **Pildid:** https://openlibrary.org/dev/docs/api/covers

#### Endpoint'id

| Endpoint | Meetod | Kirjeldus | Näide |
|----------|--------|-----------|-------|
| `/search.json` | GET | Raamatute otsing | `?q=harry+potter&limit=20` |
| `/works/{id}.json` | GET | Raamatu detailandmed | `/works/OL82563W.json` |
| `/b/id/{id}-{size}.jpg` | GET | Raamatu kaas | `/b/id/123456-M.jpg` |

#### Päringu näide

```javascript
// Otsing
fetch('https://openlibrary.org/search.json?q=harry+potter&limit=20')
  .then(res => res.json())
  .then(data => console.log(data.docs))

// Detailvaade
fetch('https://openlibrary.org/works/OL82563W.json')
  .then(res => res.json())
  .then(data => console.log(data.title))

  
  🎮 Kuidas kasutada
1. 🏠 Avaleht
Rakenduse avamisel näed:

Rakenduse tutvustust

Kõigi funktsioonide loetelu

"Alusta otsimist" nuppu, mis suunab sind otsingulehele

2. 🔍 Raamatute otsimine
Samm	Tegevus
1	Kliki menüüst "Raamatud"
2	Sisesta otsingusõna (nt Harry Potter, Lord of the Rings)
3	Vajuta "Otsi" nuppu
4	Oota, kuni tulemused laadivad
💡 Näpunäide: Otsing töötab nii eesti- kui ka ingliskeelsete sõnadega.

3. 📊 Tulemuste filtreerimine ja sorteerimine
Filtreerimine:

Kirjuta "Filtreeri nime järgi" välja tekst

Tulemused filtreeruvad automaatselt reaalajas

Sorteerimine:

Valik	Kirjeldus
Pealkiri (A-Z)	Sorteerib raamatud tähestikulises järjekorras
Ilmumisaasta	Sorteerib uuemad raamatud esimeseks
4. 📄 Detailvaade
Iga raamatu kaardil on nupp "Vaata detailsemalt".

Detailvaates näed:

Raamatu pealkiri ja autor(id)

Ilmumisaasta ja kirjastus

Lehekülgede arv ja ISBN

Raamatu kaas ja kirjeldus

5. ❤️ Lemmikud
Tegevus	Kuidas
Lemmiku lisamine	Kliki 🤍 (valge süda) raamatu kaardil
Lemmiku eemaldamine	Kliki ❤️ (punane süda) uuesti
Lemmikute vaatamine	Kliki menüüst "Lemmikud"
💾 Lemmikud salvestatakse automaatselt localStorage'i ja säilivad ka pärast brauseri sulgemist.

6. ⚠️ Veateated
Olukord	Teade
Otsing ei leia tulemusi	"Tulemusi ei leitud. Proovi teistsugust otsingusõna."
API päring ebaõnnestub	"Raamatute laadimine ebaõnnestus. Palun proovi uuesti."
Laadimise ajal	Spinner + "Laadin raamatuid..."