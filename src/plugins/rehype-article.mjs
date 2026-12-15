// Article-level tweaks applied to rendered Markdown (hast tree):
//  - Posts use "# Heading" for their top-level sections, but the page template
//    already renders the post title as the <h1>. Demote every heading one level
//    so each page has a single <h1>; the original depth is kept as a `lvl-N`
//    class so the visual hierarchy in site.css does not change.
//  - Lazy-load images below the fold.

const HEADING = /^h([1-6])$/;

function walk(node, visit) {
  visit(node);
  if (node.children) for (const child of node.children) walk(child, visit);
}

export default function rehypeArticle() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element') return;

      const heading = HEADING.exec(node.tagName);
      if (heading) {
        const depth = Number(heading[1]);
        const classes = [].concat(node.properties?.className ?? []);
        node.properties = { ...node.properties, className: [...classes, `lvl-${depth}`] };
        node.tagName = `h${Math.min(depth + 1, 6)}`;
      } else if (node.tagName === 'img') {
        node.properties = { ...node.properties, loading: 'lazy', decoding: 'async' };
      }
    });
  };
}
