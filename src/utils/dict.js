import words from '@kotodaman-unofficial/dictionary/dist/words.json'
import { normalizeKana } from './kana'
import TrishNode from './trish'

const trishRoot = new TrishNode()
let trishSize = 0

for (const entry of words) {
  const path = normalizeKana(entry[0])
  // カードゲームコトダマンの標準的なデッキでは作れないことばを除外する
  // 1. 「を」が含まれている (例：てにをは)
  if (path === null) {
    continue
  }
  // 2. 「い」でも「う」でもない、特定のひらがなが3つ以上含まれている
  // (例：しんかんせん (新幹線))
  if (path.some((e) => e[0] !== 'い' && e[0] !== 'う' && e[1] >= 3)) {
    continue
  }
  trishRoot.add(entry[0], entry)
  ++trishSize
}

function countWords() {
  return trishSize
}

function findWords(kanaStr) {
  const results = new Set()
  for (const s of trishRoot.get(kanaStr)) {
    for (const e of s.values()) {
      results.add(e)
    }
  }
  return results
}

export { countWords, findWords }
