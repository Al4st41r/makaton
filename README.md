# Makaton Sign Translator

An interactive, responsive web application for translating everyday words and phrases (such as "feeling better") into corresponding Makaton symbols and animated hand signs.

The application is deployed and accessible at:
`https://architools.drawingtable.net/makaton/`

---

## Technical Specifications

- **Frontend Foundation:** HTML5 structure integrated with the [AO Boilerplate (v2.0)](file:///home/pi/WebApps/makaton/ao-styles.css) design system.
- **Styling Architecture:** Plain CSS overrides in [style.css](file:///home/pi/WebApps/makaton/style.css) containing responsive viewport scales and keyframe animations for the hand gesture SVGs.
- **Logic Module:** ES6 JavaScript module [app.js](file:///home/pi/WebApps/makaton/app.js) controlling translation card injections, sequential playback loops, and category tabs.
- **Database Module:** Local database [dictionary.js](file:///home/pi/WebApps/makaton/dictionary.js) storing symbols, animated gestures, category tags, textual descriptions, and compound phrase tokenisation maps.

---

## Core Features

1. **Natural Language Parser:** Tokenises input sentences, automatically mapping synonyms (e.g. "hungry" to "food", "bed" to "sleep") and extracting compound concepts.
2. **Double-Panel Representation:** Displays both the official conceptual symbol outline and the active, animated hand gesture illustration side-by-side.
3. **Sequential Playback Player:** For multi-word translations (e.g. "go play", "good friend"), the sequence console plays through each sign step-by-step with custom timing adjustments.
4. **Vocabulary Directory Browser:** A searchable catalog grouped by categories (Greetings, Everyday, Feelings, People, Actions) for manual exploration.

---

## Guide: How to Expand the Vocabulary

To increase the vocabulary catalog, append new entries to the `dictionary` object in [dictionary.js](file:///home/pi/WebApps/makaton/dictionary.js):

```javascript
  "word-key": {
    word: "Word Name",
    category: "Category Name",
    description: "Written description of the sign gesture.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <!-- SVG paths representing the concept symbol -->
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-class-name">
          <!-- SVG paths representing the hand/gestures -->
        </g>
      </svg>
    `
  }
```

Optional steps:
- **Compound Mappings:** Add multi-word translations to the `phraseMap` object (e.g. `"go school": ["go", "school"]`).
- **Synonyms:** Append matching rules inside the `translatePhrase` function (e.g. `singleWord === "lesson"` mapping to `"school"`).

---

## Local Development & Deployment

The application is served directly via Nginx. Deployment on this server uses a symbolic link:

```bash
ln -s /home/pi/WebApps/makaton /home/pi/WebApps/html/makaton
```

Verify service registration details in [services.md](file:///home/pi/WebApps/services.md).
