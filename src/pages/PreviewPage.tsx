import { Alert } from '@mui/material'
import { useAppSelector } from '../hooks'
import PreviewForm from '../components/PreviewForm'

export default function PreviewPage() {
  const form = useAppSelector(s => s.formBuilder.current)
  return (
    <>
      {form.fields.length === 0 ? <Alert severity="info">Builder is empty. Add fields in /create or open a saved form from /myforms.</Alert> : <PreviewForm schema={form} />}
    </>
  )
}
