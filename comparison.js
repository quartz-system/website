const marks = {
  y: ['✓', 'Yes'],
  n: ['×', 'No'],
  v: ['◐', 'Varies'],
  p: ['◇', 'Planned'],
  a: ['–', 'Outside scope']
}
// Strings use the legend above. Arrays give the actual names in column order.
const comparisons = [
  {
    title: 'The framework on Linux',
    platforms: ['quartz framework', 'Distro packages', 'Flatpak', 'AppImage', 'Docker'],
    rows: [
      ['Run a downloaded file without installing the app', 'ynnyn'],
      ['Install from a repository', 'pyyvy'],
      ['Use the same binary across Linux distributions', 'yvyvy'],
      ['Keep app updates separate from the base OS', 'yvyyy'],
      ['Carry private versions of libraries', 'yvyyy'],
      ['Run without a separately installed runtime branch', 'yvnyy'],
      ['Run without a container', 'yynyn'],
      ['Target a shared desktop runtime or system ABI across distributions', 'yvyva'],
      ['Avoid shipping a Linux base image with the app', 'yyyyn'],
      ['Keep old binaries running without a new app build', 'pvvvv'],
      ['Sandbox apps by default', 'pnyny'],
      ['Set access rules independently of the app package', 'pvyvy'],
      ['Let desktops swap system service providers', 'pvaaa'],
      ['Use the same binary on Linux and native quartz', 'ynnnn'],
    ],
    note: 'Assumes a compatible CPU and host. The Linux preview runs trusted local gems without a sandbox. Long-term binary compatibility is a goal.'
  },
  {
    title: 'The Fedora-based desktop',
    platforms: ['quartz on Fedora', 'Bluefin', 'Fedora Silverblue'],
    rows: [
      ['Update the base OS as an image', 'pyy'],
      ['Return to a previous deployment', 'pyy'],
      ['Update graphical apps separately', 'pyy'],
      ['Include the quartz framework and gem manager', 'pnn'],
      ['Default graphical app format', ['Gems (planned)', 'Flatpak', 'Flatpak']]
    ],
    note: 'Our flagship desktop is in development. You can try the framework on an existing Linux installation today.'
  },
  {
    title: 'Native quartz OS',
    platforms: ['quartz', 'NixOS', 'Guix System'],
    rows: [
      ['Declare the system in code', 'yyy'],
      ['System declaration language', ['mica', 'Nix', 'Guile Scheme']],
      ['Roll back to an earlier system generation', 'yyy'],
      ['Build a headless system or a desktop', 'yyy'],
      ['Use a general-purpose Lisp for system declarations and programs', 'yny'],
      ['Mix Bash-like commands and Lisp in the default shell', 'ynn'],
      ['Run Bash scripts with Bash out of the box', 'nyy'],
      ['Kernel', ['lattice', 'Linux', 'Linux-libre by default']]
    ],
    note: 'Native quartz is a prototype. Its mica declaration selects services and grants. The shell translates familiar command syntax into mica. Existing Bash scripts may need rewriting.'
  }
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

const header = (row, label, scope) => {
  const cell = document.createElement('th')
  cell.scope = scope
  cell.textContent = label
  row.append(cell)
}
const link = section.querySelector('a')
for (const { title, platforms, rows, note } of comparisons) {
  const heading = document.createElement('h3')
  heading.textContent = title
  const panel = document.createElement('div')
  panel.className = platforms.length === 3 ? 'panel matrix compact' : 'panel matrix'
  panel.tabIndex = 0
  panel.setAttribute('role', 'region')
  panel.setAttribute('aria-label', title)
  const table = document.createElement('table')
  table.setAttribute('aria-label', title)
  const head = table.createTHead().insertRow()
  for (const name of ['Feature', ...platforms]) header(head, name, 'col')

  const body = table.createTBody()
  for (const [feature, values] of rows) {
    const row = body.insertRow()
    header(row, feature, 'row')
    for (const value of values) row.insertCell().append(Array.isArray(values) ? value : symbol(value))
  }
  panel.append(table)
  const scope = document.createElement('p')
  scope.className = 'scope'
  scope.textContent = note
  link.before(heading, key.cloneNode(true), panel, scope)
}
