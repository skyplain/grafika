# Fontovi pomoći

**Latin Modern** 2.005 (21. III 2021), B. Jackowski i J. M. Nowacki, u ime TeX korisničkih grupa: proširenje Knuth-ovog
Computer Modern fonta, onog koji TeX/LaTeX podrazumevano koristi. Ima sva slova srpske latinice.

- Izvor: CTAN, `fonts/lm/fonts/opentype/public/lm/` (`https://mirrors.ctan.org/fonts/lm/`).
- Licenca: GUST Font License (LPPL 1.3c), u `GUST-FONT-LICENSE.txt`. Dozvoljeno je deliti i menjati; izmenjene
  verzije se mole da dobiju novo ime fonta i fajlova. Zato su ovde **nepromenjeni** OTF fajlovi (bez podskupa i bez
  konverzije u WOFF2).

| Fajl | Upotreba |
|---|---|
| `lmroman10-regular.otf` | tekst pomoći |
| `lmroman10-bold.otf` | naslovi, **podebljano** |
| `lmroman10-italic.otf` | *kurziv* |
| `lmmono10-regular.otf` | `kod` i blokovi koda |

Web: Trunk ih kopira u `dist/fontovi/`, a pomoć ih traži pored `grafika-web.js` (učitavaju se tek kad se pomoć otvori).
Desktop: ugrađeni u program (`grafika-help`, feature `fontovi`) i upisuju se pored HTML-a pomoći. Spisak je
`grafika_help::FONTS`.
