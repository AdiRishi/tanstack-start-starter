import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@ui-sdk/react/button'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { type SubmitEvent, useState } from 'react'

export const Route = createFileRoute('/')({ component: App })

export function App() {
  const [persons, setPersons] = useState<Array<{ id: string; name: string }>>([])
  const [name, setName] = useState('')

  const submitPerson = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextName = name.trim()
    if (!nextName) {
      return
    }

    setPersons((current) => [...current, { id: crypto.randomUUID(), name: nextName }])
    setName('')
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col gap-6 px-6 py-8">
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold">People</h1>
        <p className="text-sm text-muted-foreground">
          Tiny TanStack Start demo: a form and a list, wired with ui-sdk components.
        </p>
      </section>

      <form onSubmit={submitPerson} className="flex items-end gap-2 border p-4">
        <Field className="flex-1">
          <FieldLabel>Name</FieldLabel>
          <Input value={name} onValueChange={setName} placeholder="Ada Lovelace" />
        </Field>
        <Button type="submit" data-variant="solid" disabled={!name.trim()}>
          Add
        </Button>
      </form>

      <section className="border p-4">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">
          People ({persons.length})
        </h2>
        {persons.length === 0 ? (
          <p className="text-sm text-muted-foreground">No people yet.</p>
        ) : (
          <ul className="space-y-2">
            {persons.map((person) => (
              <li key={person.id} className="border px-3 py-2 text-sm">
                {person.name}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
