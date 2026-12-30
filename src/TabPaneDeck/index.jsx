import {
  Button,
  FloatingLabel,
  FormControl,
  OverlayTrigger,
  Table,
  Tooltip,
} from 'react-bootstrap'
import { normalizeKana } from '../utils/kana'
import { useDeferredValue, useState } from 'react'
import { findWords } from '../utils/dict'

function TabPaneDeck() {
  const [deck, setDeck] = useState('')
  const deferredDeck = useDeferredValue(deck)
  const deckResult = findWords(deck)
  const deferredDeckResult = useDeferredValue(deckResult)

  function handleChangeDeck(e) {
    setDeck(e.currentTarget.value)
  }

  function handleAddKana(c) {
    setDeck(deck.concat(c))
  }

  const isValidDeck = !!normalizeKana(deck)

  return (
    <>
      <div className="m-2">
        <div className="mb-2">
          <FloatingLabel
            controlId="deck"
            label="デッキのひらがな (順序自由・3文字以上)"
          >
            <FormControl
              isValid={deck !== '' && isValidDeck}
              isInvalid={deck !== '' && !isValidDeck}
              value={deck}
              onChange={handleChangeDeck}
            />
          </FloatingLabel>
        </div>
        <div className="mt-2">
          <Button
            variant="outline-primary"
            onClick={() => setDeck('いいいいいいい')}
          >
            🔄い軸
          </Button>
          <Button
            variant="outline-primary"
            className="ms-2"
            onClick={() => setDeck('ううううううう')}
          >
            🔄う軸
          </Button>
          <Button
            variant="outline-danger"
            className="ms-2"
            onClick={() => setDeck('')}
          >
            クリア
          </Button>
        </div>
      </div>
      <h2 className="mt-3 mb-2 ms-2 me-2">デッキ統計</h2>
      <Table bordered className="mt-2 mb-2">
        <thead>
          <tr>
            <th rowSpan="2">枚数</th>
            <th colSpan="4">
              文字数ごとのことばの数
              <OverlayTrigger
                overlay={(props) => (
                  <Tooltip {...props}>
                    ひらがなの順序や種類を区別します。例えば、解体
                    (かいたい)、改題 (かいだい)、大会 (たいかい)
                    は区別して数えます。追加候補も同様です。
                  </Tooltip>
                )}
              >
                <span>ℹ️</span>
              </OverlayTrigger>
            </th>
          </tr>
          <tr>
            <th>7</th>
            <th>6</th>
            <th>5</th>
            <th>4</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{deferredDeck.length}</td>
            <td>
              {
                [...deferredDeckResult.values()].filter(
                  (e) => e[0].length === 7,
                ).length
              }
            </td>
            <td>
              {
                [...deferredDeckResult.values()].filter(
                  (e) => e[0].length === 6,
                ).length
              }
            </td>
            <td>
              {
                [...deferredDeckResult.values()].filter(
                  (e) => e[0].length === 5,
                ).length
              }
            </td>
            <td>
              {
                [...deferredDeckResult.values()].filter(
                  (e) => e[0].length === 4,
                ).length
              }
            </td>
          </tr>
        </tbody>
      </Table>
      <h2 className="mt-3 mb-2 ms-2 me-2">追加候補</h2>
      <Table bordered hover striped className="mt-2 mb-2">
        <thead>
          <tr>
            <th>かな</th>
            <th>7</th>
            <th>6</th>
            <th>5</th>
            <th>4</th>
            <th>追加</th>
          </tr>
        </thead>
        <tbody>
          {deferredDeck.length >= 3 &&
            normalizeKana(deferredDeck) &&
            [
              ...'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわん',
            ]
              .map((e) => [
                e,
                findWords(deferredDeck.concat(e)).difference(
                  deferredDeckResult,
                ),
              ])
              .map(([kana, words]) => [
                kana,
                [...words.values()].filter((e) => e[0].length === 7).length,
                [...words.values()].filter((e) => e[0].length === 6).length,
                [...words.values()].filter((e) => e[0].length === 5).length,
                [...words.values()].filter((e) => e[0].length === 4).length,
              ])
              .sort((a, b) => {
                if (b[4] - a[4] !== 0) {
                  return b[4] - a[4]
                }
                if (b[3] - a[3] !== 0) {
                  return b[3] - a[3]
                }
                if (b[2] - a[2] !== 0) {
                  return b[2] - a[2]
                }
                if (b[1] - a[1] !== 0) {
                  return b[1] - a[1]
                }
                return a[0].localeCompare(b[0])
              })
              .map((e) => {
                return (
                  <tr key={e[0]}>
                    <td>{e[0]}</td>
                    <td>{e[1] > 0 ? '+'.concat(e[1]) : e[1]}</td>
                    <td>{e[2] > 0 ? '+'.concat(e[2]) : e[2]}</td>
                    <td>{e[3] > 0 ? '+'.concat(e[3]) : e[3]}</td>
                    <td>{e[4] > 0 ? '+'.concat(e[4]) : e[4]}</td>
                    <td>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleAddKana(e[0])}
                      >
                        ⏩
                      </Button>
                    </td>
                  </tr>
                )
              })}
        </tbody>
      </Table>
    </>
  )
}

export default TabPaneDeck
