// Everything that is particular to THIS book, in one place.
// The people, animations and Book One's music are shared: on the web they load from Book One's site (same address, so
// an iPad that has read Book One already has them), and on this computer from the `shared` link next to this folder.
export const ART = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'shared/' : '../wren-ashby-silent-door/assets/';
export const NEW_MUSIC = [];   // pieces that live in this book's own assets/music
export const BOOK = { n: 2, series: 'THE WREN ASHBY BOOKS · TWO', sub: 'and the Memory Door' };

// Every spelling round in story order, by its label. share() in spell.js spreads the 400 words over the whole book.
// Add each chapter's labels here as it is written. PLANNED is how many rounds the finished book will have (STORY.md);
// until the book is done it keeps the early rounds the right length.
export const PLANNED = 48;
export const ROUNDS = [
  'Morning practice', 'Bring back the labels', 'Hold the photograph!', 'Write on the Blank!',   // Prologue
];

// The parts of the book for the menu: hash, label, title, save key, number of scenes
export const PARTS = [
  ['#prologue', 'Prologue', 'The Summer of Small Forgettings', 'wren2-prologue', 5],
];
export const COVER = ['', 'Cover', 'Wren Ashby and the Memory Door', null, 0];
