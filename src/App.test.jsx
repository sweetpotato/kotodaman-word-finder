import { afterEach, expect, test } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import App from './App'

function defaultRender() {
  const props = render(<App />)
  const getButton = (name) => props.getByRole('button', { name })
  const getTextbox = (name) => props.getByRole('textbox', { name })
  return { getButton, getTextbox, ...props }
}

afterEach(cleanup)

test('デフォルトのレンダリング', () => {
  const { getByRole, getAllByRole } = defaultRender()

  expect(getAllByRole('tab')).toHaveLength(3)
  expect(getAllByRole('tabpanel')).toHaveLength(3)

  expect(getByRole('tab', { selected: true })).toHaveTextContent('検索')
})
