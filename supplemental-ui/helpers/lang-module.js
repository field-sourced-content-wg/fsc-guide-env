'use strict'

// URL から言語モジュール名を返す（ROOT = 日本語 / en = 英語）。
// 前提: コンポーネントはバージョンなし（version: ~）、ページはサブディレクトリなし。
//   /modules/index.html    -> ROOT
//   /modules/en/index.html -> en
module.exports = (url) => {
  if (typeof url !== 'string') return undefined
  const parts = url.split('#')[0].split('/').filter(Boolean)
  return parts.length > 2 ? parts[1] : 'ROOT'
}
