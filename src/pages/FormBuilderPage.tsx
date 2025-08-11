import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addField, setFormName, resetForm } from '../store/slices/formBuilderSlice';
import { saveForm } from '../store/slices/savedFormsSlice';
import FieldList from '../components/FormBuilder/FieldList';
import FieldTypeSelector from '../components/FormBuilder/FieldTypeSelector';
import { RootState } from '../store';
import { FormField } from '../types';

const FormBuilderPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { fields, formName, isDirty } = useSelector((state: RootState) => state.formBuilder);
  const [showSaveModal, setShowSaveModal] = useState<boolean>(false);
  const [tempFormName, setTempFormName] = useState<string>(formName);
  
  const handleAddField = (fieldType: string) => {
    dispatch(addField({ type: fieldType as FormField['type'] }));
  };
  
  const handleSaveForm = () => {
    if (!tempFormName.trim()) {
      alert('Please enter a form name');
      return;
    }
    
    dispatch(setFormName(tempFormName));
    dispatch(saveForm({ formName: tempFormName, fields }));
    setShowSaveModal(false);
    alert('Form saved successfully!');
    navigate('/myforms');
  };
  
  const handleNewForm = () => {
    if (isDirty && !confirm('You have unsaved changes. Create a new form anyway?')) {
      return;
    }
    dispatch(resetForm());
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Form Builder</h1>
          <p className="text-gray-600 mt-2">Create dynamic forms with custom fields and validations</p>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={handleNewForm}
            className="btn-secondary"
          >
            New Form
          </button>
          
          <button
            onClick={() => setShowSaveModal(true)}
            disabled={fields.length === 0}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save Form
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <FieldTypeSelector onAddField={handleAddField} />
        </div>
        
        <div className="lg:col-span-3">
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-4">Form Fields</h2>
            {fields.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg mb-2">No fields added yet</p>
                <p>Start by selecting a field type from the left panel</p>
              </div>
            ) : (
              <FieldList />
            )}
          </div>
        </div>
      </div>
      
      {showSaveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Save Form</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Form Name
              </label>
              <input
                type="text"
                value={tempFormName}
                onChange={(e) => setTempFormName(e.target.value)}
                className="form-field"
                placeholder="Enter form name"
                autoFocus
              />
            </div>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowSaveModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveForm}
                className="btn-primary"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormBuilderPage;
