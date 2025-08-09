import { FormControlLabel, Checkbox } from '@mui/material'
import { FieldSchema } from '../../types'

type Props = {
  field: FieldSchema
  value: any
  onChange: (v: any) => void
  error?: string | null
}

export default function CheckboxControl({ field, value, onChange }: Props) {
  return (
    <FormControlLabel
      control={<Checkbox checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />}
      label={field.label}
    />
  )
}
