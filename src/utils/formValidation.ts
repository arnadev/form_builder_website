import { FormField, Validation } from '../types'

export const validateField = (field: FormField, value: any): string | null => {
  const errors: string[] = []
  
  if (field.required && (!value || value.toString().trim() === '')) {
    errors.push('This field is required')
  }
  
  if (value && field.validations) {
    field.validations.forEach((validation: Validation) => {
      switch (validation.type) {
        case 'minLength':
          if (typeof validation.value === 'number' && value.length < validation.value) {
            errors.push(`Minimum length is ${validation.value} characters`)
          }
          break
          
        case 'maxLength':
          if (typeof validation.value === 'number' && value.length > validation.value) {
            errors.push(`Maximum length is ${validation.value} characters`)
          }
          break
          
        case 'email':
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
          if (!emailRegex.test(value)) {
            errors.push('Please enter a valid email address')
          }
          break
          
        case 'password':
          if (value.length < 8) {
            errors.push('Password must be at least 8 characters long')
          }
          if (!/\d/.test(value)) {
            errors.push('Password must contain at least one number')
          }
          break
          
        case 'notEmpty':
          if (!value || value.toString().trim() === '') {
            errors.push('This field cannot be empty')
          }
          break
          
        default:
          break
      }
    })
  }
  
  return errors.length > 0 ? errors[0] : null
}

export const calculateDerivedValue = (field: FormField, formData: Record<string, any>): any => {
  if (!field.isDerived || !field.derivedFrom.length) {
    return field.defaultValue
  }
  
  try {
    const values = field.derivedFrom.map(fieldId => {
      const value = formData[fieldId]
      return isNaN(value) ? 0 : Number(value)
    })
    
    const formula = field.derivedFormula
    if (formula === 'sum') {
      return values.reduce((acc, val) => acc + val, 0)
    } else if (formula === 'average') {
      return values.length > 0 ? values.reduce((acc, val) => acc + val, 0) / values.length : 0
    } else if (formula === 'age') {
      const birthDate = formData[field.derivedFrom[0]]
      if (birthDate) {
        const today = new Date()
        const birth = new Date(birthDate)
        let age = today.getFullYear() - birth.getFullYear()
        const monthDiff = today.getMonth() - birth.getMonth()
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
          age--
        }
        return age
      }
    }
    
    return field.defaultValue
  } catch (error) {
    console.error('Error calculating derived value:', error)
    return field.defaultValue
  }
}

export const getFieldTypes = () => [
  { value: 'text' as const, label: 'Text' },
  { value: 'number' as const, label: 'Number' },
  { value: 'textarea' as const, label: 'Textarea' },
  { value: 'select' as const, label: 'Select' },
  { value: 'radio' as const, label: 'Radio' },
  { value: 'checkbox' as const, label: 'Checkbox' },
  { value: 'date' as const, label: 'Date' }
]

export const getValidationTypes = () => [
  { value: 'notEmpty' as const, label: 'Not Empty' },
  { value: 'minLength' as const, label: 'Minimum Length' },
  { value: 'maxLength' as const, label: 'Maximum Length' },
  { value: 'email' as const, label: 'Email Format' },
  { value: 'password' as const, label: 'Password (8+ chars, 1 number)' }
]
