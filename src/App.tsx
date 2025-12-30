import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './screens/Dashboard'
import PostAdd from './screens/Post/PostAdd'
import PostDetails from './screens/Post/PostDetails'
import Registration from './screens/Registration'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/posts/new" element={<PostAdd />} />
        <Route path="/posts/:id" element={<PostDetails />} />
        <Route path="/register" element={<Registration />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

