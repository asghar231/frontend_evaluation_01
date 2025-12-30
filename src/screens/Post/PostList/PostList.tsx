import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Spin, Typography, Button, Avatar, List, message } from 'antd'
import type { Post } from '../types'
import './PostList.css'

const { Title, Text } = Typography
const API_URL = 'https://jsonplaceholder.typicode.com/posts'

interface PostListProps {
  onAddPost?: () => void
  onViewPost?: (post: Post) => void
}

function PostList({ onAddPost, onViewPost }: PostListProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(API_URL)
        
        if (!response.ok) {
          throw new Error('Failed to fetch posts')
        }
        
        const data = await response.json()
        setPosts(data)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Network error'
        setError(errorMessage)
        message.error(errorMessage)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  const handleAddPost = () => {
    if (onAddPost) {
      onAddPost()
    } else if (navigate) {
      navigate('/posts/new')
    }
  }

  const handleViewPost = (post: Post) => {
    if (onViewPost) {
      onViewPost(post)
    } else if (navigate) {
      navigate(`/posts/${post.id}`)
    }
  }

  if (loading) {
    return (
      <div className="post-list-layout">
        <div className="post-list-content">
          <div className="post-list-container">
            <div className="loading-container">
              <Spin size="large" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="post-list-layout">
        <div className="post-list-content">
          <div className="post-list-container">
            <Card className="posts-card">
              <Text>{error}</Text>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="post-list-layout">
      <div className="post-list-content">
        <div className="post-list-container">
          <div className="post-list-header">
            <div className="header-left">
              <div>
                <Title level={2} className="post-list-title">Posts</Title>
                <Text className="post-list-subtitle">Browse all posts</Text>
              </div>
            </div>
            {onAddPost && (
              <Button
                type="primary"
                className="add-post-button"
                onClick={handleAddPost}
              >
                New Post
              </Button>
            )}
          </div>

          <Card className="posts-card">
            <List
              dataSource={posts}
              renderItem={(post) => (
                <List.Item className="post-item">
                  <List.Item.Meta
                    avatar={
                      <Avatar className="post-avatar">
                        {post.id}
                      </Avatar>
                    }
                    title={
                      <span
                        className="post-title-text"
                        onClick={() => handleViewPost(post)}
                        style={{ cursor: 'pointer' }}
                      >
                        {post.title}
                      </span>
                    }
                    description={
                      <Text className="post-body-preview">{post.body}</Text>
                    }
                  />
                  {onViewPost && (
                    <Button
                      type="link"
                      onClick={() => handleViewPost(post)}
                    >
                      View
                    </Button>
                  )}
                </List.Item>
              )}
            />
          </Card>
        </div>
      </div>
    </div>
  )
}

export default PostList

