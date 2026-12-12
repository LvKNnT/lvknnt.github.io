// Turns paragraphs that start with a list marker into real ordered lists (like
// LaTeX's enumerate), so nested bullets, math blocks and code blocks stay
// attached to their item. Recognised markers:
//   (a) (b) ...   (A) (B) ...   A. B. ...   (i) (ii) (iii) ...   I. II. III. ...
// Styling is done in site.css via the `list-<kind>` classes.

const MARKER = /^(?:\(([a-zA-Z]+)\)|([A-Z]+)\.)[ \t]+/;
const ROMAN = /^(?:x{0,3})(?:ix|iv|v?i{0,3})$/i;
const ROMAN_VALUES = { i: 1, v: 5, x: 10 };

function romanValue(token) {
  if (!ROMAN.test(token)) return null;
  const v = [...token.toLowerCase()].map((c) => ROMAN_VALUES[c]);
  return v.reduce((sum, n, k) => sum + (v[k + 1] > n ? -n : n), 0);
}

const alphaValue = (token) =>
  token.length === 1 ? token.toLowerCase().charCodeAt(0) - 96 : null;

function parseMarker(text) {
  const m = MARKER.exec(text);
  if (!m) return null;
  const token = m[1] || m[2];
  const dot = !m[1];
  const upper = token === token.toUpperCase();
  const alpha = alphaValue(token);
  const roman = romanValue(token);
  if (alpha === null && roman === null) return null;
  return { token, dot, upper, alpha, roman, length: m[0].length };
}

function markerOf(node) {
  if (!node || node.type !== 'paragraph') return null;
  const first = node.children[0];
  return first && first.type === 'text' ? parseMarker(first.value) : null;
}

// Items written on consecutive lines (no blank line between them) arrive as one
// paragraph with soft line breaks: split it so every marker starts a paragraph.
function splitParagraph(p) {
  const result = [];
  let cur = [];
  const flush = () => {
    if (cur.length) result.push({ ...p, children: cur });
    cur = [];
  };
  for (const child of p.children) {
    if (child.type !== 'text' || !child.value.includes('\n')) {
      cur.push(child);
      continue;
    }
    const [head, ...lines] = child.value.split('\n');
    let text = head;
    for (const line of lines) {
      if (parseMarker(line)) {
        if (text) cur.push({ ...child, value: text });
        flush();
        text = line;
      } else text += '\n' + line;
    }
    if (text) cur.push({ ...child, value: text });
  }
  flush();
  return result;
}

// Decide how a marker that opens a list is interpreted.
function open(mk) {
  // "i"/"I" (and longer numerals like "ii") start a roman list
  const family = mk.roman !== null && (mk.roman === 1 || mk.token.length > 1) ? 'roman' : 'alpha';
  return { family, value: mk[family], upper: mk.upper, dot: mk.dot };
}

const kindOf = (s) =>
  (s.dot ? 'upper-' : s.upper ? 'paren-upper-' : 'paren-') + s.family;

// Is `mk` the next item of the list described by `s`?
const continues = (s, mk) =>
  mk && mk.dot === s.dot && mk.upper === s.upper && mk[s.family] === s.value + 1;

const STOP = new Set(['heading', 'thematicBreak']);
const BLOCKS = new Set(['list', 'code', 'math']);

function transform(parent) {
  if (!parent.children) return;
  const kids = parent.children.flatMap((k) => (k.type === 'paragraph' ? splitParagraph(k) : [k]));
  const out = [];
  let i = 0;
  while (i < kids.length) {
    const mk = markerOf(kids[i]);
    if (!mk) {
      transform(kids[i]);
      out.push(kids[i]);
      i++;
      continue;
    }
    let s = open(mk);
    const list = {
      type: 'list',
      ordered: true,
      start: s.value,
      spread: false,
      children: [],
      data: { hProperties: { className: ['list-' + kindOf(s)] } },
    };
    let cur = mk;
    while (true) {
      const p = kids[i];
      const first = p.children[0];
      first.value = first.value.slice(cur.length);
      if (!first.value) p.children.shift();
      const item = { type: 'listItem', spread: false, children: [p] };
      i++;
      // Everything up to the next item of this list belongs to this item
      // (that is how (i), (ii) nest under (b)). Without a next item, only
      // attached lists / code / math blocks do.
      let j = i;
      while (j < kids.length && !STOP.has(kids[j].type) && !continues(s, markerOf(kids[j]))) j++;
      const nm = j < kids.length ? markerOf(kids[j]) : null;
      const more = continues(s, nm);
      let end = i;
      if (more) end = j;
      else while (end < kids.length && BLOCKS.has(kids[end].type)) end++;
      for (; i < end; i++) item.children.push(kids[i]);
      transform(item);
      list.children.push(item);
      if (!more) break;
      cur = nm;
      s = { ...s, value: s.value + 1 };
    }
    out.push(list);
  }
  parent.children = out;
}

export default function remarkLetteredLists() {
  return (tree) => transform(tree);
}
