import { FormSchema } from '../types'

const KEY = 'saved_forms_v1'

export const loadForms = (): FormSchema[] => {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as FormSchema[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const saveForms = (forms: FormSchema[]) => {
  localStorage.setItem(KEY, JSON.stringify(forms))
}
