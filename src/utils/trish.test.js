import { expect, test } from 'vitest'
import TrishNode from './trish'

test('初期状態は空', () => {
  const root = new TrishNode()
  const generator = root.get('い')

  // 必ず1つは Set が返る (ただし空かもしれない)
  const first = generator.next()
  expect(first.done).toBeFalsy()
  expect(first.value.size).toBe(0)

  expect(generator.next().done).toBeTruthy()
})

test('getはfor-ofループできる', () => {
  const root = new TrishNode()
  let i = 0
  for (const e of root.get('い')) {
    // 必ず1つは Set が返る (ただし空かもしれない)
    expect(e.size).toBe(0)
    ++i
  }
  expect(i).toBe(1)
})

test('空文字列はaddできない', () => {
  const root = new TrishNode()
  expect(root.add('', {})).toBeFalsy()
})

test('空文字列はgetできない', () => {
  const root = new TrishNode()
  expect(root.get('').next().done).toBeTruthy()
})

test('単純なadd/get', () => {
  const theObject = {}

  const root = new TrishNode()
  expect(root.add('い', theObject)).toBeTruthy()

  const generator = root.get('い')

  // 深さ優先で探索する
  const first = generator.next()
  expect(first.done).toBeFalsy()
  expect(first.value.size).toBe(1)
  expect(first.value.has(theObject)).toBeTruthy()

  const second = generator.next()
  expect(second.done).toBeFalsy()
  expect(second.value.size).toBe(0)

  expect(generator.next().done).toBeTruthy()
})

test('同じパスに同じ参照のオブジェクトを2つ以上は入れられない', () => {
  const theObject = {}

  const root = new TrishNode()
  expect(root.add('い', theObject)).toBeTruthy()
  expect(root.add('い', theObject)).toBeFalsy()

  const generator = root.get('い')

  const first = generator.next()
  expect(first.done).toBeFalsy()
  expect(first.value.size).toBe(1)
  expect(first.value.has(theObject)).toBeTruthy()

  const second = generator.next()
  expect(second.done).toBeFalsy()
  expect(second.value.size).toBe(0)

  expect(generator.next().done).toBeTruthy()
})

test('「を」の除外', () => {
  const root = new TrishNode()
  expect(root.add('を')).toBeFalsy()
})

test('順序の正規化', () => {
  const root = new TrishNode()
  expect(root.add('かい', '会')).toBeTruthy()
  expect(root.add('いか', '以下')).toBeTruthy()

  const resultsKai = new Set()
  for (const s of root.get('かい')) {
    s.forEach((e) => resultsKai.add(e))
  }
  expect(resultsKai.size).toBe(2)
  expect(resultsKai.has('会')).toBeTruthy()
  expect(resultsKai.has('以下')).toBeTruthy()

  const resultsIka = new Set()
  for (const s of root.get('いか')) {
    s.forEach((e) => resultsIka.add(e))
  }
  expect(resultsIka.size).toBe(2)
  expect(resultsIka.has('会')).toBeTruthy()
  expect(resultsIka.has('以下')).toBeTruthy()
})

test('小文字の正規化', () => {
  const root = new TrishNode()
  expect(root.add('きょう', '今日')).toBeTruthy()
  expect(root.add('きよう', '器用')).toBeTruthy()

  const resultsKyou = new Set()
  for (const s of root.get('きょう')) {
    s.forEach((e) => resultsKyou.add(e))
  }
  expect(resultsKyou.size).toBe(2)
  expect(resultsKyou.has('今日')).toBeTruthy()
  expect(resultsKyou.has('器用')).toBeTruthy()

  const resultsKiyou = new Set()
  for (const s of root.get('きよう')) {
    s.forEach((e) => resultsKiyou.add(e))
  }
  expect(resultsKiyou.size).toBe(2)
  expect(resultsKiyou.has('今日')).toBeTruthy()
  expect(resultsKiyou.has('器用')).toBeTruthy()
})

test('濁音の正規化', () => {
  const root = new TrishNode()
  expect(root.add('かい', '会')).toBeTruthy()
  expect(root.add('がい', '害')).toBeTruthy()

  const resultsKai = new Set()
  for (const s of root.get('かい')) {
    s.forEach((e) => resultsKai.add(e))
  }
  expect(resultsKai.size).toBe(2)
  expect(resultsKai.has('会')).toBeTruthy()
  expect(resultsKai.has('害')).toBeTruthy()

  const resultsGai = new Set()
  for (const s of root.get('がい')) {
    s.forEach((e) => resultsGai.add(e))
  }
  expect(resultsGai.size).toBe(2)
  expect(resultsGai.has('会')).toBeTruthy()
  expect(resultsGai.has('害')).toBeTruthy()
})

test('半濁音の正規化', () => {
  const root = new TrishNode()
  expect(root.add('はん', '半')).toBeTruthy()
  expect(root.add('ぱん', 'パン')).toBeTruthy()

  const resultsHan = new Set()
  for (const s of root.get('はん')) {
    s.forEach((e) => resultsHan.add(e))
  }
  expect(resultsHan.size).toBe(2)
  expect(resultsHan.has('半')).toBeTruthy()
  expect(resultsHan.has('パン')).toBeTruthy()

  const resultsPan = new Set()
  for (const s of root.get('ぱん')) {
    s.forEach((e) => resultsPan.add(e))
  }
  expect(resultsPan.size).toBe(2)
  expect(resultsPan.has('半')).toBeTruthy()
  expect(resultsPan.has('パン')).toBeTruthy()
})
