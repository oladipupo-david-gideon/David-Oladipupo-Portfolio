# David Oladipupo - Portfolio

My personal portfolio website, built with plain HTML, CSS, and JavaScript (no framework or build step).

**[View the live site](https://david-personal-portfolio.netlify.app/)**

> Built with AI assistance. I led the design and content decisions, then reviewed and tested the result.

## What's on the site

A single page with these sections: Home (hero), About, Skills, Projects, Certifications, and Contact. It includes links to my GitHub and LinkedIn, and a download link for my resume.

## Design

An editorial snowfield theme: a pale arctic sky, distant mountains, and a snowfield with a lone walker, under a large black headline. Sections below use numbered labels and thin rules, like a magazine. The palette is snow white, ink navy, and violet. The hero images were generated with AI (Gemini image model) and cut out into layers.

## Features

* **Scroll parallax hero:** the hero stays on screen while you scroll through it. JavaScript turns the scroll position into a number from 0 to 1, and CSS uses it to move the mountains slowly and grow the snowfield, while three lines of text fade in and out in turn
* **Still hero on phones and for reduced motion:** the same media query is used in CSS and JavaScript, so those visitors get a designed still version with no pinned scroll
* **Project write-ups:** each project shows its goal, my part, the result, and three numbers I can back up
* **Auto-hiding navigation bar** that hides when you scroll down and comes back when you scroll up
* **Scroll-triggered reveal animations** using the Intersection Observer API
* **Theme variables:** colors and fonts are CSS custom properties in one `:root` block
* **Responsive layout** down to phone widths

## Performance

Tested with Google PageSpeed Insights on October 20, 2026, before the December 2026 redesign (needs a re-test):

| | Mobile | Desktop |
|---|---|---|
| Performance | 91 | 99 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Scores vary a little from run to run.

## Tech

* HTML5, CSS3, and vanilla JavaScript
* [Inter Tight](https://fonts.google.com/specimen/Inter+Tight), [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif), and [DM Sans](https://fonts.google.com/specimen/DM+Sans) from Google Fonts
* Hosted on Netlify as a static site

## Project files

```
index.html     Page content and structure
style.css      Styling, theme variables, animations, and breakpoints
script.js      Hero scroll progress, nav behavior, and scroll reveals
img/           Hero image layers (ridge.webp, snowfield.webp)
Oladipupo_David.pdf   Resume (linked from the Resume buttons)
```

## Run locally

No install is needed. Open `index.html` in a browser. If you prefer a local server, run this in the project folder and open `http://localhost:8000`:

```bash
python -m http.server 8000
```

## Known limitations

* On screens 640px wide or narrower, the nav shows only the four section links (the logo and Resume button are hidden to keep it to one row). The Resume button is still in the Contact section.
* Fonts load from Google Fonts, so they won't appear offline.
* The live Streamlit apps go to sleep when unused; visitors may need to press the wake button.

## License

MIT. See the `LICENSE` file.
