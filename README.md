# Shaktipeeth · शक्तिपीठ

**An e-library of Indian scriptures, open to every seeker.**

Shaktipeeth digitises, organises and interprets the Vedas, Upanishads, Smritis, Darshanas, and Buddh, Jain and Sikh texts, with translations, audio and an expert-reviewed research community.

**Live site:** https://mathurarushi5-maker.github.io/shaktipeeth/

> This is a working prototype. The source texts are in the public domain, and the translations are short renderings for demo purposes.

## Features

- **Library**: texts across six traditions (Shruti, Smriti, Darshan, Buddh, Jain and Guru Granth Sahib), filterable by category.
- **Reader**: each shlok in its original script, with a translation, its meaning, related topics, and audio read aloud by the browser.
- **Search**: by keyword, shlok, granth, reference (e.g. *Gita 2.47*) or topic tag.
- **Shlok of the Day** on the home page.
- **Contribute**: researchers submit work for review.
- **Expert Panel**: reviewers approve or reject submissions. Demo data is kept in the browser and can be reset.

## Indian design layer

- **Ornament:** a toran of leaves and marigolds, mandalas, kolam line drawings, paisley (buta), cusped arches, and a Warli folk-art footer.
- **Motion:** sections bloom in as you scroll, a rangoli is drawn between pages, the reader turns pages, and petals fall.
- **Interaction:** a diya (oil-lamp) cursor and an optional temple-bell sound.
- **Themes:** *Prabhat* (dawn, light) and *Sandhya* (dusk, dark).
- **Numerals:** counts on the home page are shown in Devanagari digits.
- **Reduced motion:** animations switch off when the device's reduced-motion setting is on.

## Tech

A static, dependency-free site: plain HTML, CSS and JavaScript, with hash-based routing and Google Fonts.

```
index.html          App shell: header, toran, footer
assets/app.js       Views, router, search, reader, text-to-speech
assets/data.js      Prototype content: categories, books, shloks, submissions
assets/india.js     Ornaments (SVG generators), motion, sound, themes
assets/styles.css   All styles
```

## Run locally

```sh
python3 -m http.server 5180
```

Then open http://localhost:5180.

## Deployment

The site is served by GitHub Pages from the `main` branch, so merging into `main` publishes it.

## Credits

- **Conceptualised by:** Yuvraj Mathur, B.Sc. (IT) Artificial Intelligence
- **Designed by:** P R Aushi, Product Designer, Adobe Inc.
