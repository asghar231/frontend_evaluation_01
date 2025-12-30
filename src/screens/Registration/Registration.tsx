import { useForm, Controller } from 'react-hook-form'
import { Input, Button, Typography, Card, Form, Divider, message } from 'antd'
import './Registration.css'

const { Title, Text } = Typography

export interface RegistrationFormData {
  name: string
  username: string
  email: string
  phone: string
  website: string
  address: {
    street: string
    suite: string
    city: string
    zipcode: string
    geo: {
      lat: string
      lng: string
    }
  }
  company: {
    name: string
    catchPhrase: string
    bs: string
  }
}

function Registration() {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegistrationFormData>({
    defaultValues: {
      name: '',
      username: '',
      email: '',
      phone: '',
      website: '',
      address: {
        street: '',
        suite: '',
        city: '',
        zipcode: '',
        geo: {
          lat: '',
          lng: '',
        },
      },
      company: {
        name: '',
        catchPhrase: '',
        bs: '',
      },
    },
  })

  const validateEmail = (value: string) => {
    if (!value) return true
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(value) || 'Please enter a valid email'
  }

  const validateLatitude = (value: string) => {
    if (!value) return true
    const numValue = Number(value)
    if (isNaN(numValue) || numValue < -90 || numValue > 90) {
      return 'Please enter a valid latitude'
    }
    return true
  }

  const validateLongitude = (value: string) => {
    if (!value) return true
    const numValue = Number(value)
    if (isNaN(numValue) || numValue < -180 || numValue > 180) {
      return 'Please enter a valid longitude'
    }
    return true
  }

  const onSubmit = async (values: RegistrationFormData) => {
    try {
      const payload = {
        name: values.name,
        username: values.username,
        email: values.email,
        address: {
          street: values.address.street,
          suite: values.address.suite,
          city: values.address.city,
          zipcode: values.address.zipcode,
          geo: {
            lat: values.address.geo.lat,
            lng: values.address.geo.lng,
          },
        },
        phone: values.phone,
        website: values.website,
        company: {
          name: values.company.name,
          catchPhrase: values.company.catchPhrase,
          bs: values.company.bs,
        },
      }

      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('Failed to create account')
      }

      await response.json()

      reset()
      message.success('Account created successfully')
    } catch (err) {
      console.error('Registration error:', err)
    }
  }

  return (
    <div className="post-list-layout">
      <div className="post-list-content">
        <div className="post-list-container">
          <div style={{ marginBottom: '1.5rem' }}>
            <Title level={2} className="post-list-title">Create Account</Title>
            <Text className="post-list-subtitle">Join us and start your journey</Text>
          </div>

          <Card className="posts-card">
            <Form onFinish={handleSubmit(onSubmit)} style={{ padding: '2rem' }}>
              <div style={{ marginBottom: '2rem' }}>
                <Title level={4} style={{ marginBottom: '1rem' }}>Personal Information</Title>
                <Form.Item
                  label="Full Name"
                  validateStatus={errors.name ? 'error' : ''}
                  help={errors.name?.message}
                >
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>

                <Form.Item
                  label="Username"
                  validateStatus={errors.username ? 'error' : ''}
                  help={errors.username?.message}
                >
                  <Controller
                    name="username"
                    control={control}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>

                <Form.Item
                  label="Email"
                  validateStatus={errors.email ? 'error' : ''}
                  help={errors.email?.message}
                >
                  <Controller
                    name="email"
                    control={control}
                    rules={{ validate: validateEmail }}
                    render={({ field }) => <Input {...field} type="email" />}
                  />
                </Form.Item>

                <Form.Item
                  label="Phone"
                  validateStatus={errors.phone ? 'error' : ''}
                  help={errors.phone?.message}
                >
                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>

                <Form.Item
                  label="Website"
                  validateStatus={errors.website ? 'error' : ''}
                  help={errors.website?.message}
                >
                  <Controller
                    name="website"
                    control={control}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>
              </div>

              <Divider />

              <div style={{ marginBottom: '2rem' }}>
                <Title level={4} style={{ marginBottom: '1rem' }}>Address</Title>
                <Form.Item
                  label="Street"
                  validateStatus={errors.address?.street ? 'error' : ''}
                  help={errors.address?.street?.message}
                >
                  <Controller
                    name="address.street"
                    control={control}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>

                <Form.Item
                  label="Suite/Apt"
                  validateStatus={errors.address?.suite ? 'error' : ''}
                  help={errors.address?.suite?.message}
                >
                  <Controller
                    name="address.suite"
                    control={control}
                    rules={{ required: 'Please enter suite/apt' }}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>

                <Form.Item
                  label="City"
                  validateStatus={errors.address?.city ? 'error' : ''}
                  help={errors.address?.city?.message}
                >
                  <Controller
                    name="address.city"
                    control={control}
                    rules={{ required: 'Please enter city' }}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>

                <Form.Item
                  label="Zipcode"
                  validateStatus={errors.address?.zipcode ? 'error' : ''}
                  help={errors.address?.zipcode?.message}
                >
                  <Controller
                    name="address.zipcode"
                    control={control}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>

                <Form.Item
                  label="Latitude"
                  validateStatus={errors.address?.geo?.lat ? 'error' : ''}
                  help={errors.address?.geo?.lat?.message}
                >
                  <Controller
                    name="address.geo.lat"
                    control={control}
                    rules={{ validate: validateLatitude }}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>

                <Form.Item
                  label="Longitude"
                  validateStatus={errors.address?.geo?.lng ? 'error' : ''}
                  help={errors.address?.geo?.lng?.message}
                >
                  <Controller
                    name="address.geo.lng"
                    control={control}
                    rules={{ validate: validateLongitude }}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>
              </div>

              <Divider />

              <div style={{ marginBottom: '2rem' }}>
                <Title level={4} style={{ marginBottom: '1rem' }}>Company</Title>
                <Form.Item
                  label="Company Name"
                  validateStatus={errors.company?.name ? 'error' : ''}
                  help={errors.company?.name?.message}
                >
                  <Controller
                    name="company.name"
                    control={control}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>

                <Form.Item
                  label="Catch Phrase"
                  validateStatus={errors.company?.catchPhrase ? 'error' : ''}
                  help={errors.company?.catchPhrase?.message}
                >
                  <Controller
                    name="company.catchPhrase"
                    control={control}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>

                <Form.Item
                  label="Business"
                  validateStatus={errors.company?.bs ? 'error' : ''}
                  help={errors.company?.bs?.message}
                >
                  <Controller
                    name="company.bs"
                    control={control}
                    render={({ field }) => <Input {...field} />}
                  />
                </Form.Item>
              </div>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="add-post-button"
                  block
                >
                  Create Account
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Registration
