import { useDeferredValue, useState } from 'react'
import { callWord } from '../../utils/kana'
import FormKana from './FormKana'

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

export default useFormKana
