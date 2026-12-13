# Dan Crane: massivecranes.com

The source of **https://massivecranes.com**: the homepage, `/links/`, `/discography/` and the press kit (`/epk/`). Plain HTML, CSS and a little JS, served by GitHub Pages from `main` (the `CNAME` file holds the domain).

The free music tools and **crumbs.** are not here: they live at **https://dancrane78.github.io** (`/crumbs/`, `/drums/`, … and dep. at `/stage/`), built from the `dancrane78/dancrane78.github.io` repo. Every link to a tool on this site goes there (`toolsHome` in the data file).

## One place for facts: `data/releases.js`

Release dates, the albums (dates, catalogue numbers, credits, lyrics links, tracklists), the singles, shows, past venues, profile links and the tools list all live in **`data/releases.js`**. After changing it, run:

```bash
node tools/build.js
```

It writes the lists into the pages between `<!--#name-->` and `<!--/name-->` markers, fills `data-fact` elements, shows or hides the `data-when` slots, writes the short-link pages and `sitemap.xml`, then checks every page and stops on: stay home. called an album on 2 february, the unconfirmed monuments date, placeholder text, dead in-page anchors, the wrong youtube handle, or share tags pointing at github.io. The press kit reads the same file in the browser (end of `epk/content.js`). `.github/workflows/check.yml` runs the same check on every push.

**Slots that stay hidden until filled in** (marked `PLACEHOLDER` in the data file):

- `next.presaveUrl`: the pre-save buttons for stay home.
- `startHere`: the three "start here." songs (dan's picks: girl and clown., walk., elephants.). If any slot is emptied, the section and its nav link hide again.
- `shop`: a shop link on the homepage and links page.
- `liveSetup`: a live set-up / tech line for promoters.
- `liveVideo`: a live clip in the live section.
- the monuments release date: shown as the year until confirmed.

`next.privateStream` (from the old press kit) shows the private-stream button; empty it to hide it. The mailing list is the Kit form that was already live on both old sites (`kitForm`).

**Short links** (`/press`, `/presskit`, `/tools`, `/crumbs`, `/dep`, `/free-song`, `/signup`, `/hear-it-first`, `/listen`, `/vinyl`, `/youtube`, `/instagram`, `/spotify`) are forwarding pages written by the build from its `SHORT` list.

## Preview locally

```bash
python3 -m http.server 8000   # open http://localhost:8000
```
