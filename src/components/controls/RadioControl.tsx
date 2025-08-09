import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material'
import { FieldSchema } from '../../types'

type Props = {
  field: FieldSchema
  value: any
  onChange: (v: any) => void
  error?: string | null
}

export default function RadioControl({ field, value, onChange, error }: Props) {
  return (
    <FormControl>
      <FormLabel error={Boolean(error)}>{field.label}</FormLabel>
      <RadioGroup value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
        {(field.options ?? []).map(opt => (
          <FormControlLabel key={opt.id} value={opt.value} control={<Radio />} label={opt.label} />
        ))}
      </RadioGroup>
    </FormControl>
  )
}
