import { useDeferredValue, useState } from 'react'
import { Button, FloatingLabel, FormControl } from 'react-bootstrap'
import { callWord, normalizeKana } from '../../utils/kana'

function useFormKana() {
  const [field, setField] = useState('')
  const [hand, setHand] = useState('')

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

  const call = (word) => {
    const [newField, newHand] = callWord(field, hand, word)
    setField(newField)
    setHand(newHand)
  }

  const render = () => (
    <FormKana
      field={field}
      hand={hand}
      handleChangeField={handleChangeField}
      handleChangeHand={handleChangeHand}
      handleClickClear={handleClickClear}
    />
  )

  return [useDeferredValue(field), useDeferredValue(hand), call, render]
}

function FormKana({
  field,
  hand,
  handleChangeField,
  handleChangeHand,
  handleClickClear,
}) {
  // 空配列は true になることに注意
  const isValidField = !!normalizeKana(field)
  const isValidHand = !!normalizeKana(hand)

  return (
    <div className="m-2">
      <div className="mb-2">
        <FloatingLabel controlId="field" label="場のひらがな (順序自由)">
          <FormControl
            isValid={field !== '' && isValidField}
            isInvalid={field !== '' && !isValidField}
            value={field}
            onChange={handleChangeField}
          />
        </FloatingLabel>
      </div>
      <div className="mt-2 mb-2">
        <FloatingLabel controlId="hand" label="手札のひらがな (順序自由)">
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
  )
}

export default useFormKana
