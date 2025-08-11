import React from 'react'

const FormField = ({ field, value, error, onChange, isPreview = false }) => {
  const { type, label, required, options, isDerived } = field
  
  const fieldId = `field-${field.id}`
  
  const renderField = () => {
    const commonProps = {
      id: fieldId,
      value: value || '',
      onChange: (e) => onChange(e.target.value),
      className: `form-field ${error ? 'border-red-500 focus:ring-red-500' : ''}`,
      disabled: isDerived,
      required
    }
    
    switch (type) {
      case 'text':
        return <input type="text" {...commonProps} />
        
      case 'number':
        return <input type="number" {...commonProps} />
        
      case 'textarea':
        return (
          <textarea
            {...commonProps}
            rows={4}
            onChange={(e) => onChange(e.target.value)}
          />
        )
        
      case 'select':
        return (
          <select {...commonProps}>
            <option value="">Select an option</option>
            {options?.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        )
        
      case 'radio':
        return (
          <div className="space-y-2">
            {options?.map((option, index) => (
              <label key={index} className="flex items-center">
                <input
                  type="radio"
                  name={fieldId}
                  value={option}
                  checked={value === option}
                  onChange={(e) => onChange(e.target.value)}
                  className="mr-2 text-primary-600 focus:ring-primary-500"
                  disabled={isDerived}
                  required={required}
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        )
        
      case 'checkbox':
        return (
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={value === true || value === 'true'}
              onChange={(e) => onChange(e.target.checked)}
              className="mr-2 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              disabled={isDerived}
            />
            <span className="text-sm text-gray-700">{label}</span>
          </label>
        )
        
      case 'date':
        return <input type="date" {...commonProps} />
        
      default:
        return <input type="text" {...commonProps} />
    }
  }
  
  return (
    <div className="space-y-2">
      {type !== 'checkbox' && (
        <label htmlFor={fieldId} className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
          {isDerived && <span className="text-blue-600 ml-2 text-xs">(Calculated)</span>}
        </label>
      )}
      
      {renderField()}
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export default FormField
