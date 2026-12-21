# Build

## Format

- Pure HTML, CSS and JavaScript.
- Each lesson is one slide and its own HTML page. Lessons are grouped into chapters.
- A single script maintains the chapter and lesson sequence.

## Files

| Path | Holds |
|---|---|
| `index.html` | Landing page |
| `about.html` | About Ameya, the second page |
| `lessons/` | One HTML page per lesson |
| `js/deck.js` | Chapter and lesson order, menu, reading time, Read out loud button, external links in a new tab, arrow keys, swipes, Previous and Next links |
| `css/style.css` | All styling |
| `fonts/` | Source Serif 4 (headings) and Source Sans 3 (body), with their open licences |

To add a lesson, create its page and add one line to `CHAPTERS` in `js/deck.js`.

The deck opens straight from disk, with no server, build step or internet connection.

## Navigation

- Left and right arrow keys move between lessons.
- Left and right swipes do the same on mobile.
- Every page ends with Previous and Next links that name the page they lead to. The first page has no Previous, and the last has no Next.
- A left-hand menu lists chapters and lessons, and lets the reader jump to any of them.
- The menu stays visible on desktop and collapses on mobile.
- Chapters in the menu expand and collapse. All are collapsed by default. Chapters a reader opens stay open from page to page until the tab is closed. When the current page is inside a collapsed chapter, the chapter itself is coloured.
- All menu items are the same size and weight. Lessons are indented under their chapter. The current page is shown by colour.
- No progress bar and no "resume where you left off".
- Links to other websites open in a new browser tab, so the deck stays open. `js/deck.js` does this for every page, so new pages need no extra markup.

## Reading time

- Every page shows its reading time under the title. `js/deck.js` counts the words on the page, at 200 words a minute.
- The landing page shows the time for the whole deck. This is plain text in `index.html`. Update it when lessons are added or become much longer.

## Read out loud

- Every page has one button beside the reading time. It says "Read out loud", and "Mute" while the page is being read.
- Pressing it again after muting carries on from the sentence where it stopped. At the end of the page it goes back to the start.
- It uses the browser's own speech (the Web Speech API), so it works in Safari, Chrome, Brave and Firefox, and the voice depends on the reader's device. The button is hidden in browsers without it.
- It reads the headings, text, lists and graph numbers. It skips the menu, the reading time and the "Read" and "Watch" links.
- It stops when the reader leaves the page. It does not start by itself on the next page, because browsers only allow speech after a press.

## Responsiveness

Every page and all content must work from phone to projector.

## Visual style

Inspired by Claude's look, using openly available fonts and styling guidelines. It must not look like an official Anthropic publication: no Claude or Anthropic logo. Ease of reading comes first.

- Palette: warm cream background, near-black warm text, terracotta accent.
- Graphs are HTML tables with bars, so they work on phones and every number can be read.
- Long lessons scroll vertically; horizontal swipes change lesson.
