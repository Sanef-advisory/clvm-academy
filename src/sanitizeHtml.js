import DOMPurify from 'dompurify'

const RICH_TEXT_CONFIG = {
  ALLOWED_TAGS: [
    'p', 'br', 'b', 'strong', 'i', 'em', 'u',
    'ul', 'ol', 'li',
    'h2', 'h3', 'h4',
    'hr', 'div', 'span', 'blockquote',
    'table', 'thead', 'tbody', 'tr', 'th', 'td',
    'a', 'img',
  ],
  ALLOWED_ATTR: ['class', 'href', 'target', 'rel', 'colspan', 'rowspan', 'src', 'alt', 'width', 'height'],
  FORCE_BODY: true,
}

export function sanitizeRichText(html) {
  return DOMPurify.sanitize(String(html || ''), RICH_TEXT_CONFIG)
}
