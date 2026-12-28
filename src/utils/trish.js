import { normalizeKana } from './kana'

class TrishNode {
  constructor() {
    this.set = new Set()
    this.map = new Map()
  }
}

TrishNode.prototype.addInternal = function (path, value) {
  // path の最後までたどり着いた
  if (path.length === 0) {
    if (this.set.has(value)) {
      // 既に value が存在する
      return false
    }
    // 新たに value を加える
    this.set.add(value)
    return true
  }

  const head = path.shift()
  // edge は 'い2' 形式
  const edge = head[0] + String(head[1])
  if (!this.map.has(edge)) {
    this.map.set(edge, new TrishNode())
  }
  return this.map.get(edge).addInternal(path, value)
}

TrishNode.prototype.add = function (key, value) {
  // 空文字列は add できない
  if (key === '') {
    return false
  }
  const path = normalizeKana(key)
  return path === null ? false : this.addInternal(path, value)
}

// ジェネレータ関数 (アスタリスクに注意)
TrishNode.prototype.getInternal = function* (path) {
  // path の最後までたどり着いた
  if (path.length === 0) {
    yield new Set(this.set.values())
  } else {
    const head = path.shift()
    // 現在の文字 (head) を使うパターン
    for (let i = head[1]; i >= 1; --i) {
      // edge は 'い2' 形式
      const edge = head[0] + String(i)
      if (this.map.has(edge)) {
        yield* this.map.get(edge).getInternal(path.slice())
      }
    }
    // 現在の文字 (head) を使わないパターン
    yield* this.getInternal(path.slice())
  }
}

// ジェネレータ関数 (アスタリスクに注意)
TrishNode.prototype.get = function* (key) {
  if (key === '') {
    return
  }
  const path = normalizeKana(key)
  if (path === null) {
    return
  }
  yield* this.getInternal(path, key)
  return
}

export default TrishNode
