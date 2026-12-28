// Keep links to the original article's sections working.
if (['#article', '#what-i-want-quartz-to-promise', '#how-the-system-fits-together',
     '#what-works-today', '#where-i-need-help'].includes(location.hash)) {
  location.replace('contribute/' + location.hash)
}
