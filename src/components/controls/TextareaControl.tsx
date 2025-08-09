import { TextField } from '@mui/material'
import { FieldSchema } from '../../types'

type Props = {
  field: FieldSchema
  value: any
  onChange: (v: any) => void
  error?: string | null
}

export default function TextareaControl({ field, value, onChange, error }: Props) {
  return (
    <TextField
      label={field.label}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      fullWidth
      multiline
      minRows={3}
      error={Boolean(error)}
      helperText={error ?? ' '}
    />
  )
}
