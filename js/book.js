// Everything that is particular to THIS book, in one place.
// The people, animations and Book One's music are shared: on the web they load from Book One's site (same address, so
// an iPad that has read Book One already has them), and on this computer from the `shared` link next to this folder.
export const ART = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'shared/' : '../wren-ashby-silent-door/assets/';
export const NEW_MUSIC = [];   // pieces that live in this book's own assets/music
export const BOOK = { n: 2, series: 'THE WREN ASHBY BOOKS · TWO', sub: 'and the Memory Door' };

// Every spelling round in story order, by its label. share() in spell.js spreads the 400 words over the whole book.
// Add each chapter's labels here as it is written. PLANNED is how many rounds the finished book will have (STORY.md);
// until the book is done it keeps the early rounds the right length.
export const PLANNED = 0;
export const ROUNDS = [
  'Morning practice', 'Bring back the labels', 'Hold the photograph!', 'Write on the Blank!',   // Prologue
  'Stoke the engine', 'Hold the roof!', 'Spell the way home',   // 1
  'Light the feast', 'Pillow fight!', 'Name the beds',   // 2
  'Water the words', 'Wake the great root', 'Root and branch',   // 3
  'Tame the lions', 'Soothe the wind-eye', 'Wake the daisies', 'Sing them back to sleep',   // 4
  'Counterspelling', 'Run!', 'Strike out the bars',   // 5
  'Guard the shelves', 'Feed the dragon', 'The last wolf', 'Read to Ada',   // 6
  'Light the lanterns', 'Write it on your hand', 'Find the way out',   // 7
  'Kick off!', 'Find the Inkling', 'Through the fog',   // 8
  'Unwind the thread', 'Hold up the ceiling', 'The last turning',   // 9
  'Gather it up again', 'Stay until morning', 'Open the register',   // 10
  'Defend Maple Street', 'Wake the neighbors', 'Open the maple',   // 11
  'Light the rings', 'Hold the light!', 'Write her back',   // 12
  'Founders’ Day', 'One last feast',   // Ending
];

// The parts of the book for the menu: hash, label, title, save key, number of scenes
export const PARTS = [
  ['#prologue', 'Prologue', 'The Summer of Stolen Words', 'wren2-prologue', 5],
  ['#ch1', 'Chapter 1', 'The Stolen Stop', 'wren2-ch1', 4],
  ['#ch2', 'Chapter 2', 'Five Beds', 'wren2-ch2', 3],
  ['#ch3', 'Chapter 3', 'The Root Cellar', 'wren2-ch3', 3],
  ['#ch4', 'Chapter 4', 'The Lion’s Tooth', 'wren2-ch4', 3],
  ['#ch5', 'Chapter 5', 'The Redactor', 'wren2-ch5', 3],
  ['#ch6', 'Chapter 6', 'The Night of Blank Pages', 'wren2-ch6', 4],
  ['#ch7', 'Chapter 7', 'The Room of Stolen Things', 'wren2-ch7', 3],
  ['#ch8', 'Chapter 8', 'Quillball, More or Less', 'wren2-ch8', 3],
  ['#ch9', 'Chapter 9', 'Following the Clue', 'wren2-ch9', 3],
  ['#ch10', 'Chapter 10', 'The Ghost Who Remembered', 'wren2-ch10', 3],
  ['#ch11', 'Chapter 11', 'Under Maple Street', 'wren2-ch11', 3],
  ['#ch12', 'Chapter 12', 'The Memory Door', 'wren2-ch12', 4],
  ['#ending', 'Ending', 'Founders’ Day', 'wren2-ending', 3],
];
export const COVER = ['', 'Cover', 'Wren Ashby and the Memory Door', null, 0];
