/**
 * Renders copy from the data files, turning ==keyword== into a highlighted
 * span (black text on a low blue highlighter stroke; see .theme-key in
 * index.css). Anything else is plain text, so existing copy is unaffected.
 */
export default function RichText({ text }) {
  if (typeof text !== 'string' || !text.includes('==')) return text ?? null
  return text.split(/==(.+?)==/g).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="theme-key">
        {part}
      </span>
    ) : (
      part
    ),
  )
}
