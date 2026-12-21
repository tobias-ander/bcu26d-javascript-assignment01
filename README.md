# West Coast Education

En fiktiv kursportal byggd för kursen BCU26D JavaScript på Medieinstitutet.
Sidan hanterar en fejkad inloggning för användare och administratör med localstorage och tillåter användare att boka kurser. Administratörer kan skapa och ta bort kurser. Sidan visar de populäraste kurserna överst, med en se mer knapp för att visa resterande kurser.

**Live-sida:** https://tobias-ander.github.io/bcu26d-javascript-assignment01/

## Beskrivning

- **Startsida:** Populära kurser visas först, visa mer knappen visar flera kurser.
- **Inloggning:** Fejkad inloggning med e-post och lösenord. Kund och admin får olika menyval.
- **Bokning:** Förifyllt formulär där kunden väljer klassrum- eller distansformat.
- **Mina sidor:** Visar kundens uppgifter och inbokade kurser.
- **Adminsida:** För att lägga till eller ta bort kurser och se kundbokningar.

Konton att testa med nedan.

| Konto | E-post                        | Lösenord   |
| ----- | ----------------------------- | ---------- |
| Kund  | `karl.johansson@mail.se`      | `apa123`   |
| Admin | `admin@westcoasteducation.se` | `admin123` |
| Kund  | `eva.svensson@mail.se`        | `katt123`  |

## Teknik

JavaScript handskriven med kursmaterial, forum, MDN och W3Schools som inspiration och hjälp.
HTML, CSS/SCSS, bilder, text-baserat content - delvis gjort med AI (Claude och Google Flow).

## Tester

| Verktyg                     | Resultat                                                      |
| --------------------------- | ------------------------------------------------------------- |
| W3C HTML Validator          |                                                               |
| Chrome Lighthouse, Mobile   | Performance 99, Accessibility 100, Best Practices 96, SEO 100 |
| Chrome Lighthouse, Desktop  | Performance 99, Accessibility 100, Best Practices 96, SEO 100 |
| Firefox Accessibility Tools | Inga problem                                                  |
| `node --check` (syntax)     | Inga fel hittade i JS-filerna                                 |

Skärmdumparna från testerna ligger i mappen `audits/`.

| Skärmdump                                                                 | Innehåll               |
| ------------------------------------------------------------------------- | ---------------------- |
| [lighthouse-mobile.png](audits/lighthouse-mobile.png)                     | Resultat, Mobile       |
| [lighthouse-mobile-settings.png](audits/lighthouse-mobile-settings.png)   | Inställningar, Mobile  |
| [lighthouse-desktop.png](audits/lighthouse-desktop.png)                   | Resultat, Desktop      |
| [lighthouse-desktop-settings.png](audits/lighthouse-desktop-settings.png) | Inställningar, Desktop |
| [firefox-accessibility.png](audits/firefox-accessibility.png)             | Firefox                |

## Vidare utveckling och förbättringar

Några saker jag inte hann med men som jag skulle vilja förbättra:

- **Klasser:** För att ersätta flera funktioner som jag repeterar genom några filer.
- **Import:** Att använda import istället för att ladda in js filerna för respektive sida.
- **Städa kod:** Förtydliga vissa namngivningar på variabler och städa upp lite mer bland min kod. Det blev lite av spaghetti-kod efter ett tag.
- **Avbokningsknapp:** En knapp för att avboka både för användaren och för administratören.
