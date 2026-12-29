import { afterEach, expect, test } from 'vitest'
import { cleanup, render, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

function defaultRender() {
  const props = render(<App />)
  const getButton = (name) => props.getByRole('button', { name })
  const getTextbox = (name) => props.getByRole('textbox', { name })
  return { getButton, getTextbox, ...props }
}

afterEach(cleanup)

test('デフォルトのレンダリング', () => {
  const { getByRole, getAllByRole, getButton, getTextbox } = defaultRender()

  expect(getAllByRole('tab')).toHaveLength(2)
  expect(getAllByRole('tabpanel')).toHaveLength(2)

  expect(getByRole('tab', { selected: true })).toHaveTextContent('検索')

  const textboxField = getTextbox('場のひらがな (順序自由)')
  expect(textboxField).toBeVisible()
  expect(textboxField).toBeEnabled()
  expect(textboxField).toHaveValue('')

  const textboxHand = getTextbox('手札のひらがな (順序自由)')
  expect(textboxHand).toBeVisible()
  expect(textboxHand).toBeEnabled()
  expect(textboxHand).toHaveValue('')

  const buttonClear = getButton('場と手札をクリア')
  expect(buttonClear).toBeVisible()
  expect(buttonClear).toBeEnabled()

  const table = getByRole('table')
  expect(table).toBeVisible()
  const rowgroups = within(table).getAllByRole('rowgroup')
  expect(rowgroups).toHaveLength(2)
  const rowHead = within(rowgroups[0]).getByRole('row')
  const columnheaders = within(rowHead).getAllByRole('columnheader')
  expect(columnheaders).toHaveLength(5)
  expect(columnheaders[0]).toHaveTextContent('長さ')
  expect(columnheaders[1]).toHaveTextContent('ピック')
  expect(columnheaders[2]).toHaveTextContent('ことば')
  expect(columnheaders[3]).toHaveTextContent('言葉')
  expect(columnheaders[4]).toHaveTextContent('コール')
  expect(within(rowgroups[1]).queryByRole('row')).toBeNull()
})

test('手札を入力', async () => {
  const user = userEvent.setup()
  const { getByRole, getTextbox } = defaultRender()

  await user.type(getTextbox('手札のひらがな (順序自由)'), 'かいたい')
  let tbody
  await waitFor(() => {
    tbody = within(getByRole('table')).getAllByRole('rowgroup')[1]
    expect(within(tbody).getAllByRole('row').length).toBeGreaterThan(0)
  })

  // 適当にことばをチェック
  let row
  row = within(tbody).getByRole('row', { name: 'いかだい' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('4')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('0')
  row = within(tbody).getByRole('row', { name: 'かいたい' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('4')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('0')
  row = within(tbody).getByRole('row', { name: 'いかだ' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('3')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('0')
  row = within(tbody).getByRole('row', { name: 'かいい' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('3')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('0')
  row = within(tbody).getByRole('row', { name: 'いい' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('2')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('0')
  row = within(tbody).getByRole('row', { name: 'かた' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('2')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('0')

  const rowIkada = within(tbody).getByRole('row', { name: 'いかだ' })
  expect(within(rowIkada).getAllByRole('cell')[0]).toHaveTextContent('3')
  expect(within(rowIkada).getAllByRole('cell')[1]).toHaveTextContent('0')
  expect(within(rowIkada).getAllByRole('cell')[2]).toHaveTextContent('いかだ')

  await user.click(within(rowIkada).getByRole('button'))

  expect(getTextbox('場のひらがな (順序自由)')).toHaveValue('いかた')
  expect(getTextbox('手札のひらがな (順序自由)')).toHaveValue('い')

  // さっきと同じことばをチェック
  await waitFor(() => {
    tbody = within(getByRole('table')).getAllByRole('rowgroup')[1]
    row = within(tbody).getByRole('row', { name: 'いかだい' })
    expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('3')
  })
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('4')

  row = within(tbody).getByRole('row', { name: 'かいたい' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('4')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('3')
  row = within(tbody).getByRole('row', { name: 'いかだ' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('3')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('2')
  row = within(tbody).getByRole('row', { name: 'かいい' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('3')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('2')
  row = within(tbody).getByRole('row', { name: 'いい' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('2')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('1')
  row = within(tbody).getByRole('row', { name: 'かた' })
  expect(row).toBeVisible()
  expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('2')
  expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('2')
})
