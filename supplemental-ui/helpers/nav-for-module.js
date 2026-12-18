'use strict'

// lang-module.js と同じ判定（helper 同士は require できないためインライン）
function langModule (url) {
  if (typeof url !== 'string') return undefined
  const parts = url.split('#')[0].split('/').filter(Boolean)
  return parts.length > 2 ? parts[1] : 'ROOT'
}

// page.navigation（全 nav.adoc を連結したもの）から、指定モジュールの nav だけを返す。
// 各 nav リストの所属は、配下で最初に見つかる internal URL で判定する。
function firstInternalUrl (item) {
  if (item.urlType === 'internal' && item.url) return item.url
  for (const child of item.items || []) {
    const url = firstInternalUrl(child)
    if (url) return url
  }
}

module.exports = (navigation, module) =>
  (navigation || []).filter((list) => langModule(firstInternalUrl(list)) === module)
