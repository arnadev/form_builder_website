import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { SavedForm, SavedFormsState, FormField } from '../../types'

const loadSavedForms = (): SavedForm[] => {
  try {
    const saved = localStorage.getItem('savedForms')
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    console.error('Error loading saved forms:', error)
    return []
  }
}

const saveForms = (forms: SavedForm[]): void => {
  try {
    localStorage.setItem('savedForms', JSON.stringify(forms))
  } catch (error) {
    console.error('Error saving forms:', error)
  }
}

const initialState: SavedFormsState = {
  forms: loadSavedForms(),
  loading: false,
  error: null
}

const savedFormsSlice = createSlice({
  name: 'savedForms',
  initialState,
  reducers: {
    saveForm: (state, action: PayloadAction<{ formName: string; fields: FormField[] }>) => {
      const { formName, fields } = action.payload
      const newForm: SavedForm = {
        id: Date.now().toString(),
        name: formName,
        fields,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      const existingIndex = state.forms.findIndex(form => form.name === formName)
      if (existingIndex !== -1) {
        state.forms[existingIndex] = { ...newForm, id: state.forms[existingIndex].id }
      } else {
        state.forms.push(newForm)
      }
      
      saveForms(state.forms)
    },
    
    deleteForm: (state, action: PayloadAction<string>) => {
      state.forms = state.forms.filter(form => form.id !== action.payload)
      saveForms(state.forms)
    },
    
    loadForms: (state) => {
      state.forms = loadSavedForms()
    }
  }
})

export const { saveForm, deleteForm, loadForms } = savedFormsSlice.actions
export default savedFormsSlice.reducer
