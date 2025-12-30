import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { Input, Select, Button, Typography, Card, message, Form } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import type { PostFormData } from '../types'
import './PostAdd.css'

const { Title, Text } = Typography
const { TextArea } = Input

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users'
const POSTS_API_URL = 'https://jsonplaceholder.typicode.com/posts'

interface User {
  id: number
  name: string
}

interface PostAddProps {
  onBack?: () => void
  onSuccess?: () => void
}

function PostAdd({ onBack, onSuccess }: PostAddProps) {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PostFormData>({
    defaultValues: {
      userId: undefined,
      title: '',
      body: '',
    },
  })

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        const response = await fetch(USERS_API_URL)
        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }
        const data = await response.json()
        setUsers(data)
      } catch (err) {
        console.error(err)
        message.error('Failed to load users')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const onSubmit = async (values: PostFormData) => {
    try {
      setSubmitting(true)
      const response = await fetch(POSTS_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: values.userId,
          title: values.title,
          body: values.body,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create post')
      }

      await response.json()

      if (onSuccess) {
        onSuccess()
      } else {
        navigate('/posts')
      }

      message.success('Post created successfully')
    } catch (err) {
      console.error(err)
      message.error('Failed to create post')
    } finally {
      setSubmitting(false)
    }
  }

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      navigate('/posts')
    }
  }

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
          <div style={{ marginBottom: '1.5rem' }}>
            <Title level={2} className="post-list-title">Create New Post</Title>
            <Text className="post-list-subtitle">Share your thoughts with the world</Text>
          </div>

          <Card className="posts-card">
            <Form onFinish={handleSubmit(onSubmit)} style={{ padding: '2rem' }}>
              <Form.Item
                label="Author"
                validateStatus={errors.userId ? 'error' : ''}
                help={errors.userId?.message}
              >
                <Controller
                  name="userId"
                  control={control}
                  rules={{ required: 'Please select a user' }}
                  render={({ field }) => (
                    <Select
                      {...field}
                      placeholder="Select a user"
                      loading={loading}
                      showSearch
                      optionFilterProp="children"
                    >
                      {users.map((user) => (
                        <Select.Option key={user.id} value={user.id}>
                          {user.name}
                        </Select.Option>
                      ))}
                    </Select>
                  )}
                />
              </Form.Item>

              <Form.Item
                label="Title"
                validateStatus={errors.title ? 'error' : ''}
                help={errors.title?.message}
              >
                <Controller
                  name="title"
                  control={control}
                  rules={{ required: 'Please enter a title' }}
                  render={({ field }) => (
                    <Input {...field} placeholder="Enter post title" />
                  )}
                />
              </Form.Item>

              <Form.Item
                label="Content"
                validateStatus={errors.body ? 'error' : ''}
                help={errors.body?.message}
              >
                <Controller
                  name="body"
                  control={control}
                  rules={{ required: 'Please enter post content' }}
                  render={({ field }) => (
                    <TextArea
                      {...field}
                      rows={6}
                      placeholder="Write your post content here..."
                    />
                  )}
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={submitting}
                  className="add-post-button"
                  block
                >
                  {submitting ? 'Creating Post...' : 'Create Post'}
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default PostAdd
