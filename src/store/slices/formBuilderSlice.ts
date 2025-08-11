import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'
import { FormField, FormBuilderState } from '../../types'

const initialState: FormBuilderState = {
  fields: [],
  formName: '',
  isDirty: false,
  validationErrors: {}
}

const formBuilderSlice = createSlice({
  name: 'formBuilder',
  initialState,
  reducers: {
    addField: (state, action: PayloadAction<{ type: FormField['type']; label?: string }>) => {
      const newField: FormField = {
        id: uuidv4(),
        type: action.payload.type,
        label: action.payload.label || `${action.payload.type} Field`,
        required: false,
        defaultValue: '',
        validations: [],
        isDerived: false,
        derivedFrom: [],
        derivedFormula: '',
        options: action.payload.type === 'select' || action.payload.type === 'radio' ? ['Option 1'] : undefined
      }
      state.fields.push(newField)
      state.isDirty = true
    },
    
    updateField: (state, action: PayloadAction<{ id: string; updates: Partial<FormField> }>) => {
      const { id, updates } = action.payload
      const fieldIndex = state.fields.findIndex(field => field.id === id)
      if (fieldIndex !== -1) {
        state.fields[fieldIndex] = { ...state.fields[fieldIndex], ...updates }
        state.isDirty = true
      }
    },
    
    deleteField: (state, action: PayloadAction<string>) => {
      state.fields = state.fields.filter(field => field.id !== action.payload)
      state.isDirty = true
    },
    
    reorderFields: (state, action: PayloadAction<{ dragIndex: number; hoverIndex: number }>) => {
      const { dragIndex, hoverIndex } = action.payload
      const draggedField = state.fields[dragIndex]
      state.fields.splice(dragIndex, 1)
      state.fields.splice(hoverIndex, 0, draggedField)
      state.isDirty = true
    },
    
    setFormName: (state, action: PayloadAction<string>) => {
      state.formName = action.payload
    },
    
    resetForm: () => {
      return initialState
    },
    
    loadForm: (state, action: PayloadAction<{ formName: string; fields: FormField[] }>) => {
      const { formName, fields } = action.payload
      state.formName = formName
      state.fields = fields
      state.isDirty = false
    },
    
    setValidationError: (state, action: PayloadAction<{ fieldId: string; error: string | null }>) => {
      const { fieldId, error } = action.payload
      if (error) {
        state.validationErrors[fieldId] = error
      } else {
        delete state.validationErrors[fieldId]
      }
    },
    
    clearValidationErrors: (state) => {
      state.validationErrors = {}
    }
  }
})

export const {
  addField,
  updateField,
  deleteField,
  reorderFields,
  setFormName,
  resetForm,
  loadForm,
  setValidationError,
  clearValidationErrors
} = formBuilderSlice.actions

export default formBuilderSlice.reducer
