// Entry point. No hash is the cover, #prologue starts the story, #ch1 is Chapter 1, and so on.
// Each part runs on a fresh page so an iPad only ever holds one set of rooms in memory.
const menu = await import('./menu.js?v=1');   // first: it sets up sound-effect volume before any page makes a sound
if (location.hash === '#prologue') await import('./prologue.js?v=1');
else await import('./cover.js?v=1');
menu.ready();
addEventListener('hashchange', () => location.reload());
