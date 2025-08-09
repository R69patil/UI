import { FieldSchema, ValidationRule } from '../types'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const hasNumber = /\d/

export function validateValue(value: any, field: FieldSchema): string | null {
  const v: ValidationRule | undefined = field.validations
  if (!v) return null

  if (v.notEmpty) {
    if (value === null || value === undefined || value === '') {
      return 'This field is required.'
    }
  }

  if (typeof value === 'string') {
    if (v.minLength !== undefined && value.length < v.minLength) {
      return `Minimum length is ${v.minLength}.`
    }
    if (v.maxLength !== undefined && value.length > v.maxLength) {
      return `Maximum length is ${v.maxLength}.`
    }
    if (v.isEmail && !emailRegex.test(value)) {
      return 'Please enter a valid email address.'
    }
    if (v.isPassword) {
      if (value.length < 8 || !hasNumber.test(value)) {
        return 'Password must be at least 8 characters and include a number.'
      }
    }
  }

  return null
}
