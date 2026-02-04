const ALLOWED_TAGS = [
  'p','br','strong','em','u',
  'ul','ol','li',
  'blockquote',
  'h1','h2','h3','h4',
  'a'
];

export function sanitizeRichHtml(html: string): string {
  const div = document.createElement('div');
  div.innerHTML = html;

  const walk = (el: Element) => {
    [...el.children].forEach(child => {
      const tag = child.tagName.toLowerCase();

      if (!ALLOWED_TAGS.includes(tag)) {
        child.replaceWith(...child.childNodes);
        return;
      }

      [...child.attributes].forEach(attr => {
        if (tag === 'a' && attr.name === 'href') {
          if (attr.value.startsWith('javascript:')) {
            child.removeAttribute('href');
          }
        } else {
          child.removeAttribute(attr.name);
        }
      });

      walk(child as Element);
    });
  };

  walk(div);
  return div.innerHTML;
}
