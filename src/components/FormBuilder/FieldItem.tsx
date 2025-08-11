import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useDrag, useDrop, DropTargetMonitor } from 'react-dnd';
import { updateField, deleteField, reorderFields } from '../../store/slices/formBuilderSlice';
import { getValidationTypes } from '../../utils/formValidation';
import { FormField, Validation } from '../../types';
import { RootState } from '../../store';

interface FieldItemProps {
  field: FormField;
  index: number;
}

interface DragItem {
  index: number;
  id: string;
  type: string;
}

interface DropCollectedProps {
  handlerId: string | symbol | null;
}

const FieldItem: React.FC<FieldItemProps> = ({ field, index }) => {
  const dispatch = useDispatch();
  const { fields } = useSelector((state: RootState) => state.formBuilder);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [localField, setLocalField] = useState<FormField>(field);
  const ref = useRef<HTMLDivElement>(null);
  
  const validationTypes = getValidationTypes();
  
  const [{ handlerId }, drop] = useDrop<DragItem, void, DropCollectedProps>({
    accept: 'field',
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId(),
      };
    },
    hover(item: DragItem, monitor: DropTargetMonitor<DragItem, void>) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset!.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      dispatch(reorderFields({ dragIndex, hoverIndex }));
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: 'field',
    item: () => {
      return { id: field.id, index, type: 'field' };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const opacity = isDragging ? 0 : 1;
  drag(drop(ref));
  
  const handleFieldUpdate = (updates: Partial<FormField>) => {
    const newField = { ...localField, ...updates };
    setLocalField(newField);
    dispatch(updateField({ id: field.id, updates }));
  };
  
  const handleValidationAdd = (validationType: string) => {
    const newValidation: Validation = {
      type: validationType as Validation['type'],
      value: validationType === 'minLength' || validationType === 'maxLength' ? 1 : true
    };
    const updatedValidations = [...(localField.validations || []), newValidation];
    handleFieldUpdate({ validations: updatedValidations });
  };
  
  const handleValidationRemove = (validationIndex: number) => {
    const updatedValidations = localField.validations?.filter((_, i) => i !== validationIndex) || [];
    handleFieldUpdate({ validations: updatedValidations });
  };
  
  const handleValidationUpdate = (validationIndex: number, value: string | number | boolean) => {
    const updatedValidations = [...(localField.validations || [])];
    updatedValidations[validationIndex] = { ...updatedValidations[validationIndex], value };
    handleFieldUpdate({ validations: updatedValidations });
  };
  
  const handleOptionAdd = () => {
    const newOptions = [...(localField.options || []), `Option ${(localField.options?.length || 0) + 1}`];
    handleFieldUpdate({ options: newOptions });
  };
  
  const handleOptionUpdate = (optionIndex: number, value: string) => {
    const updatedOptions = [...(localField.options || [])];
    updatedOptions[optionIndex] = value;
    handleFieldUpdate({ options: updatedOptions });
  };
  
  const handleOptionRemove = (optionIndex: number) => {
    const updatedOptions = localField.options?.filter((_, i) => i !== optionIndex) || [];
    handleFieldUpdate({ options: updatedOptions });
  };
  
  const getAvailableValidations = () => {
    const currentValidationTypes = localField.validations?.map(v => v.type) || [];
    return validationTypes.filter(vt => !currentValidationTypes.includes(vt.value));
  };
  
  const getAvailableParentFields = () => {
    return fields.filter(f => f.id !== field.id && (f.type === 'number' || f.type === 'date'));
  };
  
  return (
    <div 
      ref={ref} 
      style={{ opacity }}
      data-handler-id={handlerId}
      className="border border-gray-200 rounded-lg"
    >
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div
              className="cursor-move p-1 hover:bg-gray-200 rounded"
              title="Drag to reorder"
            >
              ⋮⋮
            </div>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 hover:bg-gray-200 rounded"
            >
              <span className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`}>
                ▶
              </span>
            </button>
            <div>
              <h3 className="font-medium text-gray-900">{localField.label}</h3>
              <p className="text-sm text-gray-500 capitalize">{localField.type} field</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => dispatch(deleteField(field.id))}
              className="p-2 text-red-600 hover:bg-red-50 rounded"
              title="Delete field"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
      
      {isExpanded && (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Label
              </label>
              <input
                type="text"
                value={localField.label}
                onChange={(e) => handleFieldUpdate({ label: e.target.value })}
                className="form-field"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Default Value
              </label>
              <input
                type={localField.type === 'number' ? 'number' : localField.type === 'date' ? 'date' : 'text'}
                value={typeof localField.defaultValue === 'string' || typeof localField.defaultValue === 'number' ? localField.defaultValue : ''}
                onChange={(e) => handleFieldUpdate({ defaultValue: e.target.value })}
                className="form-field"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={localField.required}
                onChange={(e) => handleFieldUpdate({ required: e.target.checked })}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-2 text-sm font-medium text-gray-700">Required</span>
            </label>
            
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={localField.isDerived || false}
                onChange={(e) => handleFieldUpdate({ isDerived: e.target.checked })}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-2 text-sm font-medium text-gray-700">Derived Field</span>
            </label>
          </div>
          
          {localField.isDerived && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-blue-50 rounded-lg">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Parent Fields
                  {(localField.derivedFormula === 'sum' || localField.derivedFormula === 'average') && (
                    <span className="text-xs text-blue-600 block">
                      Check multiple fields for {localField.derivedFormula} calculation
                    </span>
                  )}
                </label>
                
                {localField.derivedFormula === 'age' ? (
                  <select
                    value={localField.derivedFrom?.[0] || ''}
                    onChange={(e) => {
                      handleFieldUpdate({ derivedFrom: e.target.value ? [e.target.value] : [] });
                    }}
                    className="form-field"
                  >
                    <option value="">Select date field</option>
                    {getAvailableParentFields().filter(f => f.type === 'date').map(parentField => (
                      <option key={parentField.id} value={parentField.id}>
                        {parentField.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="space-y-2 max-h-32 overflow-y-auto border border-gray-300 rounded p-2 bg-white">
                    {getAvailableParentFields().filter(f => f.type === 'number').map(parentField => (
                      <label key={parentField.id} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={localField.derivedFrom?.includes(parentField.id) || false}
                          onChange={(e) => {
                            const currentSelection = localField.derivedFrom || [];
                            let newSelection;
                            if (e.target.checked) {
                              newSelection = [...currentSelection, parentField.id];
                            } else {
                              newSelection = currentSelection.filter(id => id !== parentField.id);
                            }
                            handleFieldUpdate({ derivedFrom: newSelection });
                          }}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{parentField.label}</span>
                      </label>
                    ))}
                    {getAvailableParentFields().filter(f => f.type === 'number').length === 0 && (
                      <p className="text-sm text-gray-500 italic">No number fields available</p>
                    )}
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Formula
                </label>
                <select
                  value={localField.derivedFormula || ''}
                  onChange={(e) => handleFieldUpdate({ derivedFormula: e.target.value })}
                  className="form-field"
                >
                  <option value="">Select formula</option>
                  <option value="sum">Sum</option>
                  <option value="average">Average</option>
                  <option value="age">Age (from date)</option>
                </select>
              </div>
            </div>
          )}
          
          {(localField.type === 'select' || localField.type === 'radio') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Options
              </label>
              <div className="space-y-2">
                {localField.options?.map((option, optionIndex) => (
                  <div key={optionIndex} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => handleOptionUpdate(optionIndex, e.target.value)}
                      className="form-field flex-1"
                    />
                    <button
                      onClick={() => handleOptionRemove(optionIndex)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button
                  onClick={handleOptionAdd}
                  className="btn-secondary text-sm"
                >
                  Add Option
                </button>
              </div>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Validations
            </label>
            <div className="space-y-2">
              {localField.validations?.map((validation, validationIndex) => (
                <div key={validationIndex} className="flex items-center space-x-2 p-2 bg-gray-50 rounded">
                  <span className="text-sm font-medium min-w-0 flex-1">
                    {validationTypes.find(vt => vt.value === validation.type)?.label}
                  </span>
                  
                  {(validation.type === 'minLength' || validation.type === 'maxLength') && (
                    <input
                      type="number"
                      value={validation.value as number}
                      onChange={(e) => handleValidationUpdate(validationIndex, parseInt(e.target.value))}
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                      min="1"
                    />
                  )}
                  
                  <button
                    onClick={() => handleValidationRemove(validationIndex)}
                    className="p-1 text-red-600 hover:bg-red-100 rounded"
                  >
                    ✕
                  </button>
                </div>
              ))}
              
              {getAvailableValidations().length > 0 && (
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      handleValidationAdd(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="form-field text-sm"
                  defaultValue=""
                >
                  <option value="">Add validation...</option>
                  {getAvailableValidations().map((validation) => (
                    <option key={validation.value} value={validation.value}>
                      {validation.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FieldItem;
