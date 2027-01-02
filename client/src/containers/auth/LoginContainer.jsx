import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router'
import { login } from '../../auth/authStore'
import LoginPage from '../../pages/auth/LoginPage'

const LoginContainer = () => {
  const [requestError, setRequestError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()
  const navigate = useNavigate()
  const location = useLocation()

  const submitLogin = async (values) => {
    setRequestError('')
    setIsSubmitting(true)
    try {
      await login(values)
      navigate(location.state?.from?.pathname || '/', { replace: true })
    } catch (error) {
      setRequestError(error.response?.data?.message || 'Could not log in. Check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <LoginPage
      emailField={register('email', { required: 'Enter your email address', maxLength: { value: 254, message: 'Email is too long' } })}
      errors={errors}
      isSubmitting={isSubmitting}
      onSubmit={handleSubmit(submitLogin)}
      passwordField={register('password', { required: 'Enter your password' })}
      requestError={requestError}
    />
  )
}

export default LoginContainer
