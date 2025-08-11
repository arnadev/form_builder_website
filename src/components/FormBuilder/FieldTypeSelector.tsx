import React from 'react';
import { getFieldTypes } from '../../utils/formValidation';

interface FieldTypeSelectorProps {
  onAddField: (fieldType: string) => void;
}

const FieldTypeSelector: React.FC<FieldTypeSelectorProps> = ({ onAddField }) => {
  const fieldTypes = getFieldTypes();
  
  const getFieldIcon = (type: string): string => {
    const icons: Record<string, string> = {
      text: '📝',
      number: '🔢',
      textarea: '📄',
      select: '📋',
      radio: '⚪',
      checkbox: '☑️',
      date: '📅'
    };
    return icons[type] || '📝';
  };
  
  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold mb-4">Field Types</h2>
      <div className="space-y-2">
        {fieldTypes.map((fieldType) => (
          <button
            key={fieldType.value}
            onClick={() => onAddField(fieldType.value)}
            className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200 group"
          >
            <div className="flex items-center space-x-3">
              <span className="text-xl">{getFieldIcon(fieldType.value)}</span>
              <span className="font-medium text-gray-900 group-hover:text-primary-700">
                {fieldType.label}
              </span>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-medium text-blue-900 mb-2">How to use:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Click a field type to add it</li>
          <li>• Configure each field's properties</li>
          <li>• Drag to reorder fields</li>
          <li>• Create derived fields for calculations</li>
        </ul>
      </div>
    </div>
  );
};

export default FieldTypeSelector;
