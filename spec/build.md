# Build

## Format

- Pure HTML, CSS and JavaScript.
- Each lesson is one slide and its own HTML page. Lessons are grouped into chapters.
- A single script maintains the chapter and lesson sequence.

## Files

| Path | Holds |
|---|---|
| `index.html` | Landing page |
| `lessons/` | One HTML page per lesson (created with the first lesson) |
| `js/deck.js` | Chapter and lesson order, menu, arrow keys, swipes |
| `css/style.css` | All styling |
| `fonts/` | Source Serif 4 (headings) and Source Sans 3 (body), with their open licences |

To add a lesson, create its page and add one line to `CHAPTERS` in `js/deck.js`.

The deck opens straight from disk, with no server, build step or internet connection.

## Navigation

- Left and right arrow keys move between lessons.
- Left and right swipes do the same on mobile.
- A left-hand menu lists chapters and lessons, and lets the reader jump to any of them.
- The menu stays visible on desktop and collapses on mobile.
- No progress bar and no "resume where you left off".

## Responsiveness

Every page and all content must work from phone to projector.

## Visual style

Inspired by Claude's look, using openly available fonts and styling guidelines. It must not look like an official Anthropic publication: no Claude or Anthropic logo. Ease of reading comes first.

- Palette: warm cream background, near-black warm text, terracotta accent.
- Long lessons scroll vertically; horizontal swipes change lesson.
