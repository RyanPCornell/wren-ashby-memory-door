// Entry point. No hash is the cover, #prologue starts the story, #ch1 is Chapter 1, and so on.
// Each part runs on a fresh page so an iPad only ever holds one set of rooms in memory.
const menu = await import('./menu.js?v=1');   // first: it sets up sound-effect volume before any page makes a sound
const part = /^#(prologue|ch([1-9]|1[0-2])|ending)$/.exec(location.hash);
if (part) await import(`./${part[1]}.js?v=1`);
else await import('./cover.js?v=1');
menu.ready();
addEventListener('hashchange', () => location.reload());
