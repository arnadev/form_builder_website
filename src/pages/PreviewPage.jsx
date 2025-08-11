import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { loadForm } from '../store/slices/formBuilderSlice'
import { validateField, calculateDerivedValue } from '../utils/formValidation'
import FormField from '../components/FormPreview/FormField'

const PreviewPage = () => {
  const { formId } = useParams()
  const dispatch = useDispatch()
  const { fields, formName } = useSelector(state => state.formBuilder)
  const { forms } = useSelector(state => state.savedForms)
  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  useEffect(() => {
    if (formId) {
      const savedForm = forms.find(form => form.id === formId)
      if (savedForm) {
        dispatch(loadForm({ formName: savedForm.name, fields: savedForm.fields }))
      }
    }
  }, [formId, forms, dispatch])
  
  useEffect(() => {
    const initialData = {}
    fields.forEach(field => {
      if (field.isDerived) {
        initialData[field.id] = calculateDerivedValue(field, formData)
      } else {
        initialData[field.id] = field.defaultValue || ''
      }
    })
    setFormData(initialData)
  }, [fields])
  
  useEffect(() => {
    const updatedData = { ...formData }
    let hasChanges = false
    
    fields.forEach(field => {
      if (field.isDerived) {
        const newValue = calculateDerivedValue(field, formData)
        if (updatedData[field.id] !== newValue) {
          updatedData[field.id] = newValue
          hasChanges = true
        }
      }
    })
    
    if (hasChanges) {
      setFormData(updatedData)
    }
  }, [formData, fields])
  
  const handleFieldChange = (fieldId, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }))
    
    if (errors[fieldId]) {
      setErrors(prev => ({
        ...prev,
        [fieldId]: null
      }))
    }
  }
  
  const validateForm = () => {
    const newErrors = {}
    
    fields.forEach(field => {
      if (!field.isDerived) {
        const error = validateField(field, formData[field.id])
        if (error) {
          newErrors[field.id] = error
        }
      }
    })
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      setIsSubmitting(true)
      setTimeout(() => {
        alert('Form submitted successfully!\n\n' + JSON.stringify(formData, null, 2))
        setIsSubmitting(false)
      }, 1000)
    }
  }
  
  if (fields.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">No Form to Preview</h1>
          <p className="text-gray-600 mb-6">
            Please create a form first or select a saved form to preview.
          </p>
          <a
            href="/create"
            className="btn-primary"
          >
            Create Form
          </a>
        </div>
      </div>
    )
  }
  
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {formName || 'Form Preview'}
        </h1>
        <p className="text-gray-600 mt-2">
          This is how your form will appear to users
        </p>
      </div>
      
      <div className="card p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {fields.map((field) => (
            <FormField
              key={field.id}
              field={field}
              value={formData[field.id] || ''}
              error={errors[field.id]}
              onChange={(value) => handleFieldChange(field.id, value)}
              isPreview={true}
            />
          ))}
          
          <div className="flex justify-end pt-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Form'}
            </button>
          </div>
        </form>
      </div>
      
      {/* Debug section - only show in development */}
      {import.meta.env.DEV && (
        <div className="mt-8 card p-6">
          <h3 className="text-lg font-semibold mb-4">Form Data (Debug)</h3>
          <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-auto">
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}

export default PreviewPage
