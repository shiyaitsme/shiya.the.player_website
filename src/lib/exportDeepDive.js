// One-click export for a work's deep-dive (ProjectModal).
//   exportMarkdown(project) downloads a .md file (handy for pasting into Notion)
//   exportPdf()             opens the browser print dialog on the deep-dive only;
//                           pick "Save as PDF". Print styles live in index.css
//                           (html.print-deepdive).
import { workNumber } from '../data/projects'

// ==keyword== -> **keyword** so highlights survive as bold
const md = (t) => (typeof t === 'string' ? t.replace(/==(.+?)==/g, '**$1**') : '')
const abs = (src) => (src && src.startsWith('/') ? window.location.origin + src : src)
const img = (src, alt) => `![${alt}](${abs(src)})`

export function deepDiveToMarkdown(project) {
  const cs = project.caseStudy || {}
  const num = String(workNumber(project.id)).padStart(2, '0')
  const out = [`# ${project.title}${project.emoji ? ' ' + project.emoji : ''}`, `*case study · ${num}*`]
  if (cs.goal) out.push(`**Research goal —** ${md(cs.goal)}`)

  if (Array.isArray(cs.tools)) {
    out.push('## Made with', cs.tools.map((t) => `- ${t}`).join('\n'))
    const imgs = cs.image ? (Array.isArray(cs.image) ? cs.image : [cs.image]) : []
    imgs.forEach((src, i) => out.push(img(src, `${project.title} process ${i + 1}`)))
    ;(cs.body || []).forEach((b) => {
      if (typeof b === 'string') return out.push(md(b))
      if (b.heading) out.push(`## ${b.heading}`)
      if (b.quote) {
        b.quote.forEach((l) => out.push(`> ${md(l)}`))
        if (b.note) out.push(`*${md(b.note)}*`)
      } else if (b.list) {
        if (b.text) out.push(md(b.text))
        out.push(b.list.map((x) => `- ${md(x)}`).join('\n'))
      } else if (b.architecture) {
        out.push('`' + b.architecture.nodes.join('` → `') + '`')
        if (b.architecture.caption) out.push(md(b.architecture.caption))
      } else if (b.timeline) {
        b.timeline.forEach((s) => {
          const lines = [`### ${s.v} · ${s.date} — ${s.title}`, md(s.chose)]
          if (s.dropped) lines.push(`*Dropped —* ${md(s.dropped)}`)
          if (s.learned) lines.push(`**Learned —** ${md(s.learned)}`)
          out.push(lines.join('\n\n'))
        })
      } else if (b.images) {
        out.push(b.images.map((src, j) => img(src, `${project.title} ${j + 1}`)).join('\n'))
      } else {
        if (b.text) out.push(md(b.text))
        if (b.image) out.push(img(b.image, `${project.title} — ${b.heading || ''}`))
      }
    })
  } else {
    if (cs.architecture?.nodes) {
      out.push('## 01 · Technical architecture', '`' + cs.architecture.nodes.map((n) => (typeof n === 'string' ? n : n.label || n.title || JSON.stringify(n))).join('` → `') + '`')
      if (cs.architecture.caption) out.push(md(cs.architecture.caption))
    }
    if (cs.code?.snippet) out.push('## 02 · Core code', '```' + (cs.code.language || '') + '\n' + cs.code.snippet.trim() + '\n```')
    if (cs.analysis?.length) out.push('## 03 · Critical analysis', ...cs.analysis.map(md))
  }
  if (project.links?.length) out.push('## Links', project.links.map((l) => `- [${l.label}](${l.href})`).join('\n'))
  return out.join('\n\n') + '\n'
}

export function exportMarkdown(project) {
  const blob = new Blob([deepDiveToMarkdown(project)], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = Object.assign(document.createElement('a'), {
    href: url,
    download: `deep-dive-${String(workNumber(project.id)).padStart(2, '0')}-${project.id}.md`,
  })
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// The modal sits inside the site's transformed/clipped page wrappers, so
// printing it in place cuts off everything outside the document height
// (header and images went missing). Print a clone placed directly on <body>.
export function exportPdf(project) {
  const panel = document.querySelector('[data-dd-panel]')
  if (!panel) return
  const root = document.documentElement
  const prevTitle = document.title
  const host = document.createElement('div')
  host.id = 'dd-print-root'
  const clone = panel.cloneNode(true)
  clone.querySelectorAll('[data-dd-noprint]').forEach((n) => n.remove())
  clone.removeAttribute('style')
  host.appendChild(clone)
  document.body.appendChild(host)
  document.title = `deep-dive-${String(workNumber(project.id)).padStart(2, '0')}-${project.id}` // default PDF filename
  root.classList.add('print-deepdive')
  const done = () => {
    root.classList.remove('print-deepdive')
    document.title = prevTitle
    host.remove()
    window.removeEventListener('afterprint', done)
  }
  window.addEventListener('afterprint', done)
  // let the cloned images decode before the print snapshot
  Promise.all([...host.querySelectorAll('img')].map((im) => im.decode().catch(() => {}))).then(() => window.print())
}
