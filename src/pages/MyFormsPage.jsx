import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loadForms, deleteForm } from '../store/slices/savedFormsSlice'
import { loadForm } from '../store/slices/formBuilderSlice'

const MyFormsPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { forms } = useSelector(state => state.savedForms)
  
  useEffect(() => {
    dispatch(loadForms())
  }, [dispatch])
  
  const handlePreviewForm = (form) => {
    navigate(`/preview/${form.id}`)
  }
  
  const handleEditForm = (form) => {
    dispatch(loadForm({ formName: form.name, fields: form.fields }))
    navigate('/create')
  }
  
  const handleDeleteForm = (formId) => {
    if (confirm('Are you sure you want to delete this form?')) {
      dispatch(deleteForm(formId))
    }
  }
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Forms</h1>
          <p className="text-gray-600 mt-2">Manage all your saved forms</p>
        </div>
        
        <button
          onClick={() => navigate('/create')}
          className="btn-primary"
        >
          Create New Form
        </button>
      </div>
      
      {forms.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">No forms yet</h2>
          <p className="text-gray-600 mb-6">
            You haven't created any forms yet. Get started by creating your first form.
          </p>
          <button
            onClick={() => navigate('/create')}
            className="btn-primary"
          >
            Create Your First Form
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {forms.map((form) => (
            <div key={form.id} className="card p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900 truncate">
                  {form.name}
                </h3>
                <button
                  onClick={() => handleDeleteForm(form.id)}
                  className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                  title="Delete form"
                >
                  🗑️
                </button>
              </div>
              
              <div className="text-sm text-gray-600 mb-4 space-y-1">
                <p>Fields: {form.fields.length}</p>
                <p>Created: {formatDate(form.createdAt)}</p>
                {form.updatedAt !== form.createdAt && (
                  <p>Updated: {formatDate(form.updatedAt)}</p>
                )}
              </div>
              
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {form.fields.slice(0, 3).map((field) => (
                    <span
                      key={field.id}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                    >
                      {field.label}
                    </span>
                  ))}
                  {form.fields.length > 3 && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      +{form.fields.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => handlePreviewForm(form)}
                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Preview
                  </button>
                  <button
                    onClick={() => handleEditForm(form)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyFormsPage
