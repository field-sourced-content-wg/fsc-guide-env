'use strict'

// lang-module.js と同じ判定（helper 同士は require できないためインライン）
function langModule (url) {
  if (typeof url !== 'string') return undefined
  const parts = url.split('#')[0].split('/').filter(Boolean)
  return parts.length > 2 ? parts[1] : 'ROOT'
}

// 同じページの別言語版 URL を返す。target は 'ROOT' または 'en'。
//   lang-url '/modules/03-architecture.html' 'en'   -> '/modules/en/03-architecture.html'
//   lang-url '/modules/en/03-architecture.html' 'ROOT' -> '/modules/03-architecture.html'
module.exports = (url, target) => {
  if (typeof url !== 'string') return url
  const current = langModule(url)
  if (current === target) return url
  const parts = url.split('/')
  // parts: ['', '<component>', ('<module>',) 'page.html']
  if (current === 'ROOT') parts.splice(2, 0, target)
  else if (target === 'ROOT') parts.splice(2, 1)
  else parts[2] = target
  return parts.join('/')
}
