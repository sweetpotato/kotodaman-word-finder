import { useDeferredValue, useId, useState } from 'react'
import { Button, FloatingLabel, FormControl, Table } from 'react-bootstrap'
import { findWords } from '../utils/dict'
import { callWord, countPicks, normalizeKana } from '../utils/kana'

function TabPaneSearch() {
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
      <div className="m-2">
        <div className="mb-2">
          <FloatingLabel controlId={idField} label="場のひらがな (順序自由)">
            <FormControl
              isValid={field !== '' && isValidField}
              isInvalid={field !== '' && !isValidField}
              value={field}
              onChange={handleChangeField}
            />
          </FloatingLabel>
        </div>
        <div className="mt-2 mb-2">
          <FloatingLabel controlId={idHand} label="手札のひらがな (順序自由)">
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
      </div>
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
                <tr key={e[0]} aria-label={e[0]}>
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
    </>
  )
}

export default TabPaneSearch
