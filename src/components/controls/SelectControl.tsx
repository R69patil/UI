import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'
import { FieldSchema } from '../../types'

type Props = {
  field: FieldSchema
  value: any
  onChange: (v: any) => void
  error?: string | null
}

export default function SelectControl({ field, value, onChange, error }: Props) {
  return (
    <FormControl fullWidth error={Boolean(error)}>
      <InputLabel>{field.label}</InputLabel>
      <Select
        label={field.label}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
      >
        {(field.options ?? []).map(opt => (
          <MenuItem key={opt.id} value={opt.value}>{opt.label}</MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
