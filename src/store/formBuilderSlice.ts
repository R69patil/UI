import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { FieldSchema, FormSchema } from '../types'
import { newId } from '../utils/ids'

type FormBuilderState = {
  current: FormSchema
  selectedFieldId: string | null
}

const emptyForm: FormSchema = {
  id: newId(),
  name: 'Untitled Form',
  createdAt: new Date().toISOString(),
  fields: []
}

const initialState: FormBuilderState = {
  current: emptyForm,
  selectedFieldId: null
}

const slice = createSlice({
  name: 'formBuilder',
  initialState,
  reducers: {
    resetForm(state) {
      state.current = { ...emptyForm, id: newId(), createdAt: new Date().toISOString(), fields: [] }
      state.selectedFieldId = null
    },
    setFormName(state, action: PayloadAction<string>) {
      state.current.name = action.payload
    },
    addField(state, action: PayloadAction<{ type: FieldSchema['type'] }>) {
      const field: FieldSchema = {
        id: newId(),
        type: action.payload.type,
        label: `${action.payload.type[0].toUpperCase()}${action.payload.type.slice(1)} Field`,
        required: false,
        defaultValue: action.payload.type === 'checkbox' ? false : ''
      }
      state.current.fields.push(field)
      state.selectedFieldId = field.id
    },
    selectField(state, action: PayloadAction<string | null>) {
      state.selectedFieldId = action.payload
    },
    updateField(state, action: PayloadAction<{ id: string; patch: Partial<FieldSchema> }>) {
      const idx = state.current.fields.findIndex(f => f.id === action.payload.id)
      if (idx >= 0) {
        state.current.fields[idx] = { ...state.current.fields[idx], ...action.payload.patch }
      }
    },
    updateFieldOptions(state, action: PayloadAction<{ id: string; options: NonNullable<FieldSchema['options']> }>) {
      const idx = state.current.fields.findIndex(f => f.id === action.payload.id)
      if (idx >= 0) {
        state.current.fields[idx].options = action.payload.options
      }
    },
    removeField(state, action: PayloadAction<string>) {
      state.current.fields = state.current.fields.filter(f => f.id != action.payload)
      if (state.selectedFieldId === action.payload) state.selectedFieldId = null
      // also remove references in derived configs
      state.current.fields = state.current.fields.map(f => {
        if (f.derived) {
          const newParents = f.derived.parentFieldIds.filter(id => id !== action.payload)
          return { ...f, derived: { ...f.derived, parentFieldIds: newParents } }
        }
        return f
      })
    },
    reorderField(state, action: PayloadAction<{ from: number; to: number }>) {
      const { from, to } = action.payload
      if (from === to) return
      const arr = state.current.fields
      if (from < 0 || from >= arr.length || to < 0 || to >= arr.length) return
      const [moved] = arr.splice(from, 1)
      arr.splice(to, 0, moved)
    },
    loadExistingForm(state, action: PayloadAction<FormSchema>) {
      state.current = action.payload
      state.selectedFieldId = null
    }
  }
})

export const {
  resetForm, setFormName, addField, selectField, updateField, updateFieldOptions,
  removeField, reorderField, loadExistingForm
} = slice.actions
export default slice.reducer
