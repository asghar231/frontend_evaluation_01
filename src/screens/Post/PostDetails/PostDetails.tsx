import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Card, Button, Typography, Tag, Spin, message } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import type { Post } from '../types'

const { Title, Text } = Typography

const API_URL = 'https://jsonplaceholder.typicode.com/posts'

interface PostDetailsProps {
  post?: Post
  onBack?: () => void
}

function PostDetails({ post: propPost, onBack }: PostDetailsProps) {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [post, setPost] = useState<Post | null>(propPost || null)
  const [loading, setLoading] = useState(!propPost)

  useEffect(() => {
    if (!propPost && id) {
      const fetchPost = async () => {
        try {
          setLoading(true)
          const response = await fetch(`${API_URL}/${id}`)
          if (!response.ok) {
            throw new Error('Failed to fetch post')
          }
          const data = await response.json()
          setPost(data)
        } catch (err) {
          console.error(err)
          message.error('Failed to load post')
        } finally {
          setLoading(false)
        }
      }

      fetchPost()
    }
  }, [id, propPost])

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      navigate('/posts')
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

  if (!post) {
    return (
      <div className="post-list-layout">
        <div className="post-list-content">
          <div className="post-list-container">
            <Card className="posts-card">
              <Text>Post not found</Text>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  const bodyLines = post.body.split('\n')

  return (
    <div className="post-list-layout">
      <div className="post-list-content">
        <div className="post-list-container">
          {onBack && (
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={handleBack}
              style={{ marginBottom: '1.5rem' }}
            >
              Back to Posts
            </Button>
          )}

          <Card className="posts-card" style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem' }}>
              <Tag color="blue">Post #{post.id}</Tag>
              <Tag color="green">User {post.userId}</Tag>
            </div>

            <Title level={2} style={{ marginBottom: '1.5rem' }}>
              {post.title}
            </Title>

            <div style={{ marginBottom: '2rem' }}>
              <Text strong style={{ display: 'block', marginBottom: '0.75rem', fontSize: '14px' }}>
                Content
              </Text>
              <div style={{ lineHeight: '1.6' }}>
                {bodyLines.map((line, index) => (
                  <Text key={index} style={{ display: 'block', marginBottom: line ? '0.5rem' : '0' }}>
                    {line}
                  </Text>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '3rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid #f0f0f0',
              }}
            >
              <div>
                <Text type="secondary" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '12px' }}>
                  Post ID
                </Text>
                <Text strong className="stat-value" style={{ fontSize: '16px' }}>
                  {post.id}
                </Text>
              </div>
              <div>
                <Text type="secondary" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '12px' }}>
                  Author ID
                </Text>
                <Text strong className="stat-value" style={{ fontSize: '16px' }}>
                  {post.userId}
                </Text>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default PostDetails

