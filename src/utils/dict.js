import words from '@kotodaman-unofficial/dictionary/dist/words.json'
import TrishNode from './trish'

const trishRoot = new TrishNode()

for (const entry of words) {
  trishRoot.add(entry[0], entry)
}

function countWords() {
  return words.length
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
