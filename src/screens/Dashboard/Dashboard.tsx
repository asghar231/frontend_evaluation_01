import { useNavigate } from 'react-router-dom'
import PostList from '../Post/PostList'
import type { Post } from '../Post/types'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()

  const handleAddPost = () => {
    navigate('/posts/new')
  }

  const handleViewPost = (post: Post) => {
    navigate(`/posts/${post.id}`)
  }

  return (
    <PostList onAddPost={handleAddPost} onViewPost={handleViewPost} />
  )
}

export default Dashboard

