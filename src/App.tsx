import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import FormBuilderPage from './pages/FormBuilderPage'
import PreviewPage from './pages/PreviewPage'
import MyFormsPage from './pages/MyFormsPage'

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<MyFormsPage />} />
              <Route path="/create" element={<FormBuilderPage />} />
              <Route path="/preview" element={<PreviewPage />} />
              <Route path="/preview/:formId" element={<PreviewPage />} />
              <Route path="/myforms" element={<MyFormsPage />} />
            </Routes>
          </Layout>
        </Router>
      </Provider>
    </ErrorBoundary>
  )
}

export default App
