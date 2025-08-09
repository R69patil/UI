import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { FormSchema } from '../types'
import { loadForms, saveForms } from '../utils/storage'

type FormsState = {
  items: FormSchema[]
}

const initialState: FormsState = {
  items: loadForms()
}

const formsSlice = createSlice({
  name: 'forms',
  initialState,
  reducers: {
    addForm(state, action: PayloadAction<FormSchema>) {
      // Prevent duplicate names
      if (state.items.some(f => f.name.toLowerCase() === action.payload.name.toLowerCase())) {
        const suffix = ' ' + (state.items.filter(f => f.name.startsWith(action.payload.name)).length + 1)
        action.payload.name = action.payload.name + suffix
      }
      state.items.push(action.payload)
      saveForms(state.items)
    },
    replaceAll(state, action: PayloadAction<FormSchema[]>) {
      state.items = action.payload
      saveForms(state.items)
    }
  }
})

export const { addForm, replaceAll } = formsSlice.actions
export default formsSlice.reducer
