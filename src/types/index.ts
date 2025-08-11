export interface FormField {
  id: string
  type: 'text' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date'
  label: string
  required: boolean
  defaultValue: string | number | boolean
  validations: Validation[]
  isDerived: boolean
  derivedFrom: string[]
  derivedFormula: string
  options?: string[]
}

export interface Validation {
  type: 'notEmpty' | 'minLength' | 'maxLength' | 'email' | 'password'
  value: boolean | number | string
}

export interface SavedForm {
  id: string
  name: string
  fields: FormField[]
  createdAt: string
  updatedAt: string
}

export interface FormBuilderState {
  fields: FormField[]
  formName: string
  isDirty: boolean
  validationErrors: Record<string, string>
}

export interface SavedFormsState {
  forms: SavedForm[]
  loading: boolean
  error: string | null
}

export interface RootState {
  formBuilder: FormBuilderState
  savedForms: SavedFormsState
}
