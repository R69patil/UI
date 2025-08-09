import { TextField } from '@mui/material'
import { FieldSchema } from '../../types'

type Props = {
  field: FieldSchema
  value: any
  onChange: (v: any) => void
  error?: string | null
}

export default function NumberControl({ field, value, onChange, error }: Props) {
  return (
    <TextField
      type="number"
      label={field.label}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
      fullWidth
      error={Boolean(error)}
      helperText={error ?? ' '}
    />
  )
}
