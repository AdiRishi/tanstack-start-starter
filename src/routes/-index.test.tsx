import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { beforeAll, describe, expect, it } from 'vitest'

import { Route } from './index'

const People = Route.options.component!

// The router code splits route components, in tests too.
beforeAll(() => People.preload?.())

describe('people route', () => {
  it('renders an empty people list', () => {
    render(<People />)

    expect(screen.getByRole('heading', { name: 'People (0)' })).toBeInTheDocument()
    expect(screen.getByText('No people yet.')).toBeInTheDocument()
  })

  it('adds a trimmed person name to the list', async () => {
    const user = userEvent.setup()

    render(<People />)

    await user.type(screen.getByLabelText('Name'), '  Katherine Johnson  ')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByRole('heading', { name: 'People (1)' })).toBeInTheDocument()
    expect(screen.getByText('Katherine Johnson')).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveValue('')
  })

  it('disables the add button while the name is empty', () => {
    render(<People />)

    expect(screen.getByRole('button', { name: 'Add' })).toBeDisabled()
  })

  it('lets an agent name and add a person', async () => {
    const agent = createAgent()
    render(<People />)

    const components = agent.snapshot().filter((entry) => !entry.offPage)
    expect(components.filter((entry) => !entry.label)).toEqual([])
    expect(components.map((entry) => entry.label)).toEqual(expect.arrayContaining(['Name', 'Add']))

    const result = await agent.act({
      steps: [
        { ref: 'Name', action: 'setValue', args: ['Grace Hopper'] },
        { ref: 'Add', action: 'press' },
      ],
    })

    expect(result.error).toBeUndefined()
    expect(result.ok).toBe(true)
    expect(screen.getByRole('heading', { name: 'People (1)' })).toBeInTheDocument()
    expect(screen.getByText('Grace Hopper')).toBeInTheDocument()
  })
})
