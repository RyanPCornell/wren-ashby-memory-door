"""Every B('word') must be in this book's block; no em dashes; never the word "forget" in the story. Run from anywhere."""
import os, re, json, glob
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
s = open('js/block.js').read(); d, _ = json.JSONDecoder().raw_decode(s[s.index('{"one"'):]); W = {w.lower() for v in d.values() for w in v}
tot = set()
for f in sorted(glob.glob('js/prologue.js') + glob.glob('js/ch[0-9]*.js') + glob.glob('js/ending.js')):
    t = open(f).read(); ws = re.findall(r"B\('([^']+)'", t); tot |= {w.lower() for w in ws}
    print(f, len(ws), 'bad:', [w for w in ws if w.lower() not in W], 'dashes:', t.count('—'), 'forget:', len(re.findall(r'forg[eo]t', t, re.I)))
print('bee words in dialogue:', len(tot))
