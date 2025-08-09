import { Alert, Box, Button, Stack, Typography } from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { FieldSchema, FormSchema } from '../types'
import TextControl from './controls/TextControl'
import NumberControl from './controls/NumberControl'
import TextareaControl from './controls/TextareaControl'
import SelectControl from './controls/SelectControl'
import RadioControl from './controls/RadioControl'
import CheckboxControl from './controls/CheckboxControl'
import DateControl from './controls/DateControl'
import { validateValue } from '../utils/validation'
import { evaluateDerived } from '../utils/derived'

type Props = {
  schema: FormSchema
}

export default function PreviewForm({ schema }: Props) {
  const [values, setValues] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {}
    for (const f of schema.fields) {
      initial[f.id] = f.defaultValue ?? (f.type === 'checkbox' ? false : '')
    }
    return initial
  })
  const [errors, setErrors] = useState<Record<string, string | null>>({})

  // Derived updater
  useEffect(() => {
    const next = { ...values }
    for (const f of schema.fields) {
      if (f.derived) {
        const val = evaluateDerived(f, values)
        if (val !== undefined) next[f.id] = val
      }
    }
    setValues(v => ({ ...v, ...next }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schema.fields.map(f => f.id).join(','), JSON.stringify(values)])

  const onChange = (id: string, v: any) => {
    setValues(prev => {
      const next = { ...prev, [id]: v }
      // update derived fields that depend on this id
      for (const f of schema.fields) {
        if (f.derived && f.derived.parentFieldIds.includes(id)) {
          const val = evaluateDerived(f, next)
          if (val !== undefined) next[f.id] = val
        }
      }
      return next
    })
  }

  const validateAll = () => {
    const es: Record<string, string | null> = {}
    for (const f of schema.fields) {
      es[f.id] = validateValue(values[f.id], f)
    }
    setErrors(es)
    return Object.values(es).every(e => !e)
  }

  const submit = () => {
    if (validateAll()) {
      alert('Form is valid! (Values are not persisted by design)')
    }
  }

  const Control = (f: FieldSchema) => {
    const common = { field: f, value: values[f.id], onChange: (v: any) => onChange(f.id, v), error: errors[f.id] }
    switch (f.type) {
      case 'text': return <TextControl {...common} />
      case 'number': return <NumberControl {...common} />
      case 'textarea': return <TextareaControl {...common} />
      case 'select': return <SelectControl {...common} />
      case 'radio': return <RadioControl {...common} />
      case 'checkbox': return <CheckboxControl {...common} />
      case 'date': return <DateControl {...common} />
      default: return null
    }
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>{schema.name}</Typography>
      {schema.fields.length === 0 && <Alert severity="info">No fields configured.</Alert>}
      <Stack spacing={2}>
        {schema.fields.map(f => (
          <Box key={f.id}>{Control(f)}</Box>
        ))}
      </Stack>
      <Box sx={{ mt: 2 }}>
        <Button variant="contained" onClick={submit}>Submit</Button>
      </Box>
    </Box>
  )
}
