const form = document.querySelector('#feedback')
const feed = document.querySelector('#comments')
const result = document.querySelector('#result')
const endpoint = '/reviews/' + form.dataset.app

async function loadReviews() {
  try {
    const response = await fetch(endpoint)
    if (!response.ok) throw Error()
    const rows = await response.json()
    feed.textContent = rows.length ? '' : 'No published comments yet.'
    for (const row of rows) {
      const item = document.createElement('div')
      const heading = document.createElement('strong')
      const comment = document.createElement('p')
      heading.textContent = [row.rating ? row.rating + ' / 5' : 'Comment', row.version, row.posted].join(' · ')
      comment.textContent = row.comment
      item.append(heading, comment)
      feed.append(item)
    }
  } catch {
    feed.textContent = 'Comments are temporarily unavailable.'
  }
}
form.addEventListener('submit', async event => {
  event.preventDefault()
  form.querySelector('button').disabled = true
  try {
    const data = new FormData(form)
    const response = await fetch(endpoint, {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({rating: Number(data.get('rating')), comment: data.get('comment').trim()})
    })
    if (response.status !== 202) throw Error()
    form.reset()
    result.textContent = 'Received. Your comment is awaiting moderation.'
  } catch {
    result.textContent = 'Could not submit. Check the text and try again later.'
  } finally {
    form.querySelector('button').disabled = false
  }
})
form.hidden = false
feed.textContent = "Loading comments…"
loadReviews()
