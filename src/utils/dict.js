import kotodamanFinder from '@kotodaman-unofficial/dictionary'
import TrishNode from './trish'

const trishRoot = new TrishNode()

for (const entry of kotodamanFinder.words) {
  trishRoot.add(entry[0], entry)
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

export default findWords
