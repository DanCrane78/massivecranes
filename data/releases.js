/*
  ───────────────────────────────────────────────────────────────
  DAN CRANE: THE ONE PLACE FOR FACTS
  Release dates, the discography, singles, shows, the tools list and links.

  Every page on massivecranes.com reads from this file:
  • the homepage, /discography/, /links/ and /crumbs/ have their lists written
    from it by `node tools/build.js` (so they work without JavaScript and
    search engines see them). Run it after any change here.
  • the press kit (/epk/) reads it in the browser.
  `node tools/build.js` also checks every page for dates that disagree with
  this file (e.g. "spring 2027", or Monuments with the wrong date) and stops if
  it finds one.

  Rules of thumb: keep the quotes and commas. An empty "" hides that item.
  Dates are written yyyy-mm-dd.
  ───────────────────────────────────────────────────────────────
*/
(function (root) {
var DC = {

  name: "dan crane of massive cranes",
  // one line that explains the two names, used on the links page and in the story
  nameLine: "dan crane is the person. massive cranes is the name the first four albums came out under, and it's still the name on spotify, apple music and bandcamp. same songs, same man.",

  site: "https://massivecranes.com",
  email: "dan@massivecranes.com",
  bookings: "dan@massivecranes.com",   // there is no bookings@ mailbox: bookings go to dan@

  // ── NEXT ─────────────────────────────────────────────────────
  next: {
    // stay home. is a SINGLE. the album is not finished and follows in spring 2027.
    title: "stay home.",
    kind: "single",
    date: "2027-02-02",
    long: "2 february 2027",
    short: "2.2.27",
    line: "stay home. the single. out 2 february. the album follows in spring.",
    album: "spring 2027",
    // PLACEHOLDER: no pre-save link yet. while this is empty every pre-save button is left out of the pages.
    presaveUrl: "",
    // the private stream link came from the press kit (epk repo). empty it to hide the button.
    privateStream: "https://on.soundcloud.com/HRJBfDT22X4lh7DVgM",
  },

  // ── MAILING LIST ─────────────────────────────────────────────
  // CHECK: this Kit form was already live on both old sites (the free-song sign-up on github.io and
  // "stay in." on massivecranes.com), so it is kept, not newly wired. empty it to show a placeholder slot instead.
  kitForm: "10227105",

  // ── START HERE: three songs for someone new ──────────────────
  // play: "mp3" plays in the site's own player; "spotify" or "youtube" plays an embed in the page
  startHere: [
    // dan's three picks, in this order. the "why" lines are his words.
    // play: "mp3" plays in the site's own player (src); "apple" opens an apple music player in the page (id: album id:track id);
    // "spotify" (id: track id) and "youtube" (id: video id) work the same way.
    { title: "girl and clown.", from: "music to sit down to · 2026", why: "the one about the girl, the clown, and sitting down at the end of it.", play: "apple", id: "1894801800:1894801801", cover: "/img/releases/girl-and-clown-single.jpg" },
    { title: "walk.", from: "music to sit down to · 2026", why: "the one strangers find first.", play: "mp3", src: "/assets/we-walk.mp3", cover: "/img/releases/walk-single.jpg" },
    { title: "elephants.", from: "monuments · 2024", why: "where massive cranes started.", play: "apple", id: "1710729273:1710729274", cover: "/img/releases/elephants-single.jpg" },
  ],

  // ── ALBUMS AND EPS (newest first) ────────────────────────────
  // cat: catalogue number (e.g. MCLP003). lyrics: a link to the words. Both hidden while empty.
  albums: [
    {
      id: "music-to-sit-down-to", title: "music to sit down to.", kind: "album", date: "2026-07-24", mins: 32,
      cat: "MCLP003", lyrics: "",  // printed on the cover
      cover: "/img/releases/music-to-sit-down-to-album.jpg",
      credits: ["written, rapped and produced by dan crane.", "bindweeds feat. lady paradox (rebekah watson), who co-wrote it."],
      tracks: [["black dog (intro)","1:57"],["girl and clown","3:01"],["walk","2:51"],["grenades","3:24"],["john's head","2:48"],["statues","3:51"],["empty chairs","3:35"],["bindweeds (feat. lady paradox)","3:45"],["the wait","3:37"],["in the middle","3:39"]],
      links: { spotify: "https://open.spotify.com/album/5yabsI251rLdfxGSslpkOB", apple: "https://music.apple.com/gb/album/music-to-sit-down-to/6792583985", deezer: "https://www.deezer.com/album/1033189362" },
    },
    {
      id: "fallen", title: "fallen.", kind: "album", date: "2025-09-05", mins: 26, with: "with observer",
      cat: "", lyrics: "",
      cover: "/img/releases/fallen-album.jpg",
      credits: ["massive cranes and observer (mr j of lost souls).", "gordons alive co-written with observer."],
      tracks: [["spilled coffee","2:48"],["gordons alive","3:28"],["arc of darkness","2:58"],["porcelain faces","3:06"],["daylight saving","2:29"],["fallen","3:26"],["everything was gone","4:12"],["brothers keeper","3:35"]],
      links: { apple: "https://music.apple.com/gb/album/fallen/1831524539", spotify: "https://open.spotify.com/search/Massive%20Cranes%20Fallen", deezer: "https://www.deezer.com/album/799883621" },
    },
    {
      id: "kensal-green-ep", title: "kensal green ep.", kind: "ep", date: "2025-07-04", mins: 9,
      cat: "", lyrics: "",
      cover: "/img/releases/kensal-green-ep-ep.jpg",
      credits: ["massive cranes. on bandcamp from 7 march 2025, streaming from 4 july 2025."],
      tracks: [["kensal green","4:00"],["sit back","2:24"],["that summer","3:00"]],
      links: { bandcamp: "https://massive-cranes.bandcamp.com/album/kensal-green-ep", apple: "https://music.apple.com/gb/album/kensal-green-ep-single/1819213369", deezer: "https://www.deezer.com/album/768606251" },
    },
    {
      id: "carnival", title: "carnival.", kind: "album", date: "2025-03-08", mins: 30, with: "with o.s.t.r.",
      cat: "", lyrics: "",
      cover: "/img/releases/carnival-album.jpg",
      credits: ["massive cranes x o.s.t.r. words by dan crane, music by o.s.t.r."],
      tracks: [["somethings missing","2:25"],["carnival","3:48"],["my mate mark","3:19"],["birthday","2:30"],["grounding out","2:26"],["this house","3:14"],["the cut","3:23"],["sins","3:51"],["asterisks","3:05"],["all left unsaid","2:08"]],
      links: { apple: "https://music.apple.com/gb/album/carnival/1795334088", spotify: "https://open.spotify.com/search/Massive%20Cranes%20Carnival", deezer: "https://www.deezer.com/album/708937271", vinyl: "https://elasticstage.com/carnival" },
    },
    {
      // PLACEHOLDER: the old sites disagree (1 march 2024 vs 19 september 2024). until dan confirms, pages show the year only.
      // when confirmed, write the full date here, e.g. "2024-03-01".
      id: "monuments", title: "monuments.", kind: "album", date: "2024", mins: 36, with: "with o.s.t.r. and helen fisher", debut: true,
      cat: "", lyrics: "",
      cover: "/img/releases/monuments-album.jpg",
      credits: ["words by dan crane, with helen fisher on five. music by o.s.t.r. and helen fisher.", "recorded at 123 in peckham."],
      tracks: [["the beginning","4:22"],["monsters","3:10"],["the heartbeats","3:13"],["ulcerated wounds","3:54"],["monuments","3:20"],["elephants","3:18"],["joker","2:24"],["little bits","3:06"],["robert frost","2:49"],["shut your mouth","2:44"],["at sea","3:40"]],
      links: { spotify: "https://open.spotify.com/album/7i7ypYHH3qDJDB49tuRwId", apple: "https://music.apple.com/gb/album/monuments/1730396096", deezer: "https://www.deezer.com/album/545135802" },
    },
  ],

  // ── SINGLES (newest first) ───────────────────────────────────
  // one entry per song. radio edits and alternate versions go in "also", not as extra singles.
  singles: [
    { title: "bindweeds.", date: "2026-07-10", note: "feat. lady paradox · from music to sit down to", cover: "/img/releases/bindweeds-single.jpg", url: "https://music.apple.com/gb/album/bindweeds-single/6785922633" },
    { title: "statues.", date: "2026-05-13", note: "prod. dan crane · from music to sit down to", cover: "/img/releases/statues-single.jpg", url: "https://open.spotify.com/track/6LSA9DPHTQ8o2WfyZJLGtr" },
    { title: "girl and clown.", date: "2026-05-01", note: "lead single from music to sit down to", cover: "/img/releases/girl-and-clown-single.jpg", url: "https://music.apple.com/gb/album/girl-and-clown-single/1894801800" },
    { title: "walk.", date: "2026-02-20", note: "prod. dan crane · from music to sit down to", cover: "/img/releases/walk-single.jpg", url: "https://music.apple.com/gb/album/walk-single/6771704503" },
    { title: "gordons alive.", date: "2025-08-22", note: "with observer · from fallen", cover: "/img/releases/gordons-alive-single.jpg", url: "https://www.youtube.com/watch?v=J4LxiQNJ1tk" },
    { title: "fallen.", date: "2025-06-20", note: "with observer · title track", cover: "/img/releases/fallen-single.jpg", url: "https://music.apple.com/gb/album/fallen-single/1817734273" },
    { title: "moving in circles.", date: "2025-04-25", note: "x o.s.t.r.", also: "big bird version, 23 may 2025", cover: "/img/releases/moving-in-circles-single.jpg", url: "https://music.apple.com/gb/album/moving-in-circles-single/1807957095" },
    { title: "kensal green.", date: "2025-03-28", note: "title track of the kensal green ep", cover: "/img/releases/kensal-green-ep-ep.jpg", url: "https://music.apple.com/gb/album/kensal-green-single/1777459153" },
    { title: "the cut.", date: "2025-02-14", note: "x o.s.t.r. · from carnival", cover: "/img/releases/the-cut-single.jpg", url: "https://music.apple.com/gb/album/the-cut-single/1788680720" },
    { title: "asterisks.", date: "2025-01-24", note: "x o.s.t.r. · b-side carnival", cover: "/img/releases/asterisks-single.jpg", url: "https://music.apple.com/gb/album/asterisks-single/1788318718" },
    { title: "carnival.", date: "2024-12-30", note: "x o.s.t.r. · title track", cover: "/img/releases/carnival-single.jpg", url: "https://music.apple.com/gb/album/carnival-single/1786477880" },
    { title: "little bits.", date: "2024-01-04", note: "from monuments", cover: "/img/releases/little-bits-single.jpg", url: "https://music.apple.com/gb/album/little-bits-single/1710757106" },
    { title: "robert frost.", date: "2023-12-16", note: "from monuments", cover: "/img/releases/robert-frost-single.jpg", url: "https://www.youtube.com/watch?v=Uzf-C0JoiO0" },
    { title: "the beginning.", date: "2023-11-24", note: "from monuments · released as a radio edit", cover: "/img/releases/the-beginning-radio-edit-single.jpg", url: "https://music.apple.com/gb/album/the-beginning-radio-edit-single/1711943546" },
    { title: "elephants.", date: "2023-11-01", note: "from monuments", also: "radio edit, same day", cover: "/img/releases/elephants-single.jpg", url: "https://music.apple.com/gb/album/elephants-single/1710729273" },
    { title: "monsters.", date: "2023-10-11", note: "the first massive cranes single · from monuments", also: "radio edit, same day", cover: "/img/releases/monsters-single.jpg", url: "https://music.apple.com/gb/album/monsters-single/1710318104" },
  ],

  // ── LIVE ─────────────────────────────────────────────────────
  // upcoming: { date: "2027-02-..", venue: "", town: "", tickets: "https://..." }. Past dates drop off by themselves.
  shows: [],
  bookingLine: "booking spring 2027.",
  pastVenues: [
    "ram jam records · kingston",
    "bbc introducing at the engine shed · lincoln",
    "120 rap fest",
  ],
  // PLACEHOLDER: a short live set-up / tech line for promoters. hidden while empty.
  liveSetup: "",
  liveVideo: "",             // a youtube link to a live clip; the live section shows it once it's here

  // ── WHERE TO LISTEN, WATCH AND BUY ───────────────────────────
  profiles: {
    spotify: "https://open.spotify.com/artist/31H2LvdE3eArkCFj9dWu1Y",
    apple: "https://music.apple.com/gb/artist/massive-cranes/1708582738",
    bandcamp: "https://massive-cranes.bandcamp.com",
    soundcloud: "https://soundcloud.com/massive_cranes",
    youtube: "https://www.youtube.com/@massive_cranes",
    instagram: "https://www.instagram.com/massive_cranes/",
    vinyl: "https://elasticstage.com/carnival",   // existing vinyl/cd link from the old sites
  },
  // PLACEHOLDER: a shop. unknown whether one exists. the shop slot stays out of the pages while this is empty.
  shop: "",

  // the tools stay hosted on dancrane78.github.io (people's saved work lives at that address)
  toolsHome: "https://dancrane78.github.io",

  // ── CRUMBS: THE FREE TOOLS ───────────────────────────────────
  tools: [
    { slug: "drums", name: "drum machine", line: "build a beat in seconds and send it as a link." },
    { slug: "sampler", name: "sampler", line: "chop any sound onto sixteen pads and play it." },
    { slug: "songmaker", name: "song maker", line: "arrange your parts into a song and share the mix." },
    { slug: "bass", name: "bass maker", line: "tap a grid, get a bass line. no wrong notes." },
    { slug: "chords", name: "chord maker", line: "pick a mood, get four chords that fit." },
    { slug: "pads", name: "pad maker", line: "shape a big, soft sound and play it on the keys." },
    { slug: "voice", name: "voice maker", line: "record your voice, or the dog, and play it as an instrument." },
    { slug: "doodle", name: "melody doodle", line: "draw a line and it turns into a tune." },
    { slug: "jam", name: "jam room", line: "a band that plays along with what you made." },
    { slug: "tape", name: "tape machine", line: "any song through cassette, vinyl or a 78." },
    { slug: "fx", name: "effects pad", line: "slide a finger and a song echoes and spins, in time." },
    { slug: "chop", name: "chop", line: "cut a loop on the beat and flip the slices." },
    { slug: "greysunday", name: "the grey sunday beat machine", line: "a drum kit made of a skip lid, the kettle and the rain." },
    { slug: "stage", name: "dep.", line: "play your backing tracks live, words on screen." },
    { slug: "ident", name: "ident.", line: "turn a song with timed words into a lyric video." },
  ],
};

/* small helpers shared by the build script and the press kit */
var MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];
DC.fmt = function (iso, short) {
  if (iso.length === 4) return iso;   // year only (date not confirmed)
  var p = iso.split("-"), m = MONTHS[+p[1] - 1];
  return +p[2] + " " + (short ? m.slice(0, 3) : m) + " " + p[0];
};
DC.year = function (iso) { return iso.slice(0, 4); };

if (typeof module !== "undefined" && module.exports) module.exports = DC;
root.DC = DC;
})(typeof window !== "undefined" ? window : globalThis);
