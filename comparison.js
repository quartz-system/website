// Each row follows the column order below. Bluefin uses Flatpak for GUI apps.
const platforms = ['quartz', 'Distro packages', 'Flatpak', 'AppImage', 'Docker', 'Bluefin']
const marks = {
  y: ['✓', 'Yes'],
  n: ['×', 'No'],
  v: ['◐', 'Varies'],
  p: ['◇', 'Planned'],
  a: ['–', 'Outside scope']
}
const rows = [
  ['Run a downloaded file without installing the app', 'ynnynn'],
  ['Install from a repository', 'vyyvyy'],
  ['Use the same binary across Linux distributions', 'yvyvyy'],
  ['Keep app updates separate from the base OS', 'yvyyyy'],
  ['Carry private versions of libraries', 'yvyyyy'],
  ['Run without a separately installed runtime branch', 'yvnyyn'],
  ['Run without a container', 'yynynn'],
  ['Target a shared desktop runtime or system ABI across distributions', 'yvyvay'],
  ['Avoid shipping a Linux base image with the app', 'yyyyny'],
  ['Keep old binaries working after maintainers leave', 'pvvvvv'],
  ['Sandbox apps by default', 'pnynyy'],
  ['Set access rules independently of the app package', 'pvyvyy'],
  ['Use the same binary on Linux and native quartz', 'ynnnnn'],
  ['Let desktops swap system service providers', 'pvaaav'],
  ['Update the whole base OS as an image', 'pvaaay']
]

const section = document.querySelector('#why')
const key = document.createElement('div')
key.className = 'key'
const symbol = code => {
  const [glyph, label] = marks[code]
  const mark = document.createElement('span')
  mark.dataset.mark = label.toLowerCase()
  mark.setAttribute('role', 'img')
  mark.setAttribute('aria-label', label)
  mark.title = label
  mark.textContent = glyph
  return mark
}
for (const [code, [, label]] of Object.entries(marks)) {
  const item = document.createElement('span')
  const icon = symbol(code)
  icon.setAttribute('aria-hidden', 'true')
  item.append(icon, ' ', label)
  key.append(item)
}

const panel = document.createElement('div')
panel.className = 'panel matrix'
panel.tabIndex = 0
panel.setAttribute('role', 'region')
panel.setAttribute('aria-label', 'Scrollable comparison of application platforms')
const table = document.createElement('table')
table.setAttribute('aria-label', 'Application portability and system integration')
const header = (row, label, scope) => {
  const cell = document.createElement('th')
  cell.scope = scope
  cell.textContent = label
  row.append(cell)
}
const head = table.createTHead().insertRow()
for (const name of ['Feature', ...platforms]) header(head, name, 'col')
const body = table.createTBody()
for (const [feature, values] of rows) {
  const row = body.insertRow()
  header(row, feature, 'row')
  for (const code of values) row.insertCell().append(symbol(code))
}
panel.append(table)
const note = document.createElement('p')
note.className = 'scope'
note.textContent = 'Assumes a compatible host and CPU. Bluefin shows its default graphical apps. Support varies by release or app. Repository installs work on native quartz. The Linux preview runs trusted files without a sandbox.'
section.querySelector('a').before(key, panel, note)
