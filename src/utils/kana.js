// See https://ja.wikipedia.org/wiki/%E5%B9%B3%E4%BB%AE%E5%90%8D_(Unicode%E3%81%AE%E3%83%96%E3%83%AD%E3%83%83%E3%82%AF)
const CODEPOINT_KANA_MIN = 'ぁ'.codePointAt(0) // 小文字の「ぁ」
const CODEPOINT_KANA_MAX = 'ん'.codePointAt(0)

const KANASET_KOMOJI = new Set([...'ぁぃぅぇぉっゃゅょ'])
const KANASET_DAKUON = new Set([...'がぎぐげござじずぜぞだぢづでどばびぶべぼ'])
const KANASET_HANDAKUON = new Set([...'ぱぴぷぺぽ'])
const KANASET_JOGAI = new Set([...'ゎゐゑを'])

// ひらがな1文字を正規化する
function normalizeKanaChar(c) {
  const codePoint = c.codePointAt(0)
  // 扱うひらがなの範囲外である
  if (codePoint < CODEPOINT_KANA_MIN || CODEPOINT_KANA_MAX < codePoint) {
    return null
  }
  // 範囲内だが個別に取り除くもの
  if (KANASET_JOGAI.has(c)) {
    return null
  }
  // 濁音から清音へはコードポイントを1減らす
  if (KANASET_DAKUON.has(c)) {
    return String.fromCodePoint(codePoint - 1)
  }
  // 半濁音から清音へはコードポイントを2減らす
  if (KANASET_HANDAKUON.has(c)) {
    return String.fromCodePoint(codePoint - 2)
  }
  // 小文字 (拗音・撥音) から清音へはコードポイントを1増やす
  if (KANASET_KOMOJI.has(c)) {
    return String.fromCodePoint(codePoint + 1)
  }
  // もともと清音のため変換不要
  return c
}

// ひらがな文字列を正規化する
function normalizeKana(s) {
  // 空文字列には空の配列を返す
  if (s === '') {
    return []
  }

  const normalizedKanaChars = [...s].map(normalizeKanaChar)
  // 正規化できない文字が1つでも含まれているならエラー
  if (normalizedKanaChars.some((e) => e === null)) {
    return null
  }

  // あいうえお順にして文字数を数える
  const sortedKanaChars = normalizedKanaChars.slice().sort()
  const result = []
  let prevChar = sortedKanaChars.shift()
  let count = 1
  for (const nextChar of sortedKanaChars) {
    if (nextChar !== prevChar) {
      result.push([prevChar, count])
      prevChar = nextChar
      count = 1
    } else {
      ++count
    }
  }
  result.push([prevChar, count])
  return result
}

// hand で word を作るために必要なピック数を得る
function countPicks(hand, word) {
  return [...subtractWords(word, hand).values()].reduce((a, e) => a + e, 0)
}

// hand で word をコール (field からのピックも含む) した後の [field, hand] を得る。
function callWord(field, hand, word) {
  const newField =
    mapToString(subtractWords(field, subtractWords(word, hand))) +
    [...word].map(normalizeKanaChar).join('')
  const newHand = mapToString(subtractWords(hand, word))
  return [newField, newHand]
}

function subtractWords(a, b) {
  const mapA = typeof a === 'string' ? new Map(normalizeKana(a)) : a
  const mapB = typeof b === 'string' ? new Map(normalizeKana(b)) : b
  const mapC = new Map([...mapA.entries()])
  // mapA の更新途中で不整合が起こらないように
  // キーをあらかじめ [...keys] ですべて取得しておく
  for (const key of [...mapC.keys()]) {
    const countC = mapC.get(key)
    const countB = mapB.has(key) ? mapB.get(key) : 0
    const diff = countC - countB
    if (diff > 0) {
      mapC.set(key, diff)
    } else {
      mapC.delete(key)
    }
  }
  return mapC
}

function mapToString(map) {
  return [...map.entries()].map(([k, v]) => k.repeat(v)).join('')
}

export { normalizeKana, countPicks, callWord }
