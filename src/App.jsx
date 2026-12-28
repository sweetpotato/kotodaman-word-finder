import { useDeferredValue, useId, useState } from 'react'
import {
  Button,
  FloatingLabel,
  Form,
  FormControl,
  Tab,
  Table,
  Tabs,
} from 'react-bootstrap'
import kotodamanFinder from '@kotodaman-unofficial/dictionary'
import findWords from './utils/dict'
import { callWord, countPicks, normalizeKana } from './utils/kana'

function App() {
  const [field, setField] = useState('')
  const [hand, setHand] = useState('')
  const deferredField = useDeferredValue(field)
  const deferredHand = useDeferredValue(hand)

  const idField = useId()
  const idHand = useId()

  function handleChangeField(e) {
    setField(e.currentTarget.value)
  }

  function handleChangeHand(e) {
    setHand(e.currentTarget.value)
  }

  function handleClickClear() {
    setField('')
    setHand('')
  }

  function handleClickCall(word) {
    const [newField, newHand] = callWord(deferredField, deferredHand, word)
    setField(newField)
    setHand(newHand)
  }

  // 空配列は true になることに注意
  const isValidField = !!normalizeKana(field)
  const isValidHand = !!normalizeKana(hand)

  return (
    <>
      <h1 className="m-2">CGコトダマン ことば検索</h1>
      <Tabs defaultActiveKey="search">
        <Tab eventKey="search" title="検索">
          <Form className="m-2">
            <div className="mb-2">
              <FloatingLabel
                controlId={idField}
                label="場のひらがな (順序自由)"
              >
                <FormControl
                  isValid={field !== '' && isValidField}
                  isInvalid={field !== '' && !isValidField}
                  value={field}
                  onChange={handleChangeField}
                />
              </FloatingLabel>
            </div>
            <div className="mt-2 mb-2">
              <FloatingLabel
                controlId={idHand}
                label="手札のひらがな (順序自由)"
              >
                <FormControl
                  isValid={hand !== '' && isValidHand}
                  isInvalid={hand !== '' && !isValidHand}
                  value={hand}
                  onChange={handleChangeHand}
                />
              </FloatingLabel>
            </div>
            <div className="mt-2">
              <Button variant="outline-danger" onClick={handleClickClear}>
                場と手札をクリア
              </Button>
            </div>
          </Form>
          <Table bordered striped hover>
            <thead>
              <tr>
                <th>長さ</th>
                <th>ピック</th>
                <th>ことば</th>
                <th>言葉</th>
                <th>コール</th>
              </tr>
            </thead>
            <tbody>
              {normalizeKana(deferredField + deferredHand) &&
                [...findWords(deferredField + deferredHand).values()]
                  .sort((a, b) => {
                    // 手札を多く消費できる言葉ほど上へ。
                    // 手札の消費数は 長さ - ピック で計算できる。
                    const picksA = countPicks(deferredHand, a[0])
                    const picksB = countPicks(deferredHand, b[0])
                    const consumeA = a[0].length - picksA
                    const consumeB = b[0].length - picksB
                    const diffConsume = consumeB - consumeA
                    if (diffConsume !== 0) {
                      return diffConsume
                    }

                    // 手札の消費数が同じなら、長いことばほど上へ。
                    const diffLength = b[0].length - a[0].length
                    if (diffLength !== 0) {
                      return diffLength
                    }

                    // 同じ長さなら、あいうえお順。
                    if (a[0] < b[0]) {
                      return -1
                    }
                    if (a[0] > b[0]) {
                      return 1
                    }
                    return 0
                  })
                  .map((e) => (
                    <tr key={e[0]}>
                      <td>{e[0].length}</td>
                      <td>{countPicks(deferredHand, e[0])}</td>
                      <td>{e[0]}</td>
                      <td>{e[3].join(', ')}</td>
                      <td>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleClickCall(e[0])}
                        >
                          ▶️
                        </Button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </Table>
        </Tab>
        <Tab eventKey="help" title="ヘルプ" className="m-2">
          <h2>これは何？</h2>
          <p>
            <a href="https://www.daiso-syuppan.com/kotodaman/">
              カードゲームコトダマン
            </a>
            向けのウェブアプリです。場と手札のひらがなを入力すると、それらで作れることばを探します。
          </p>
          <p>
            辞書は「
            <a href="https://kotononomicon.vercel.app/">ことののみこん</a>
            」さんと
            <a href="https://github.com/kotodaman-unofficial/dictionary">
              同じもの
            </a>
            を使っています。
          </p>
          <p>ことばの数: {kotodamanFinder.words.length}</p>
          <h2>連絡先</h2>
          <h3>リポジトリ</h3>
          <p>
            <a href="https://github.com/sweetpotato/kotodaman-word-finder">
              https://github.com/sweetpotato/kotodaman-word-finder
            </a>
          </p>
          <h3>メールアドレス</h3>
          <p>
            すいーとポテト &lt;sweetpotato DOT quarter PLUS github AT gmail DOT
            com&gt;
          </p>
        </Tab>
      </Tabs>
    </>
  )
}

export default App
