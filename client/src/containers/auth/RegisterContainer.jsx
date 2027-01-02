import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { register as registerAccount } from '../../auth/authStore'
import RegisterPage from '../../pages/auth/RegisterPage'

const RegisterContainer = () => {
  const [requestError, setRequestError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { control, register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { role: 'customer' } })
  const navigate = useNavigate()
  const isOwner = useWatch({ control, name: 'role' }) === 'owner'

  const submitRegistration = async (values) => {
    setRequestError('')
    setIsSubmitting(true)
    try {
      await registerAccount(values)
      navigate('/', { replace: true })
    } catch (error) {
      setRequestError(error.response?.data?.message || 'Could not create your account. Check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <RegisterPage
      errors={errors}
      fields={{
        name: register('name', { required: 'Enter your full name', minLength: { value: 2, message: 'Name must be at least 2 characters' } }),
        email: register('email', { required: 'Enter your email address', maxLength: { value: 254, message: 'Email is too long' } }),
        password: register('password', { required: 'Enter a password', minLength: { value: 8, message: 'Password must be at least 8 characters' }, maxLength: { value: 72, message: 'Password must be no more than 72 characters' } }),
        city: register('city', { required: 'Enter your city' }),
        role: register('role', { required: true }),
        ownerRegistrationCode: register('ownerRegistrationCode', { required: isOwner ? 'Enter your owner invitation code' : false }),
      }}
      isOwner={isOwner}
      isSubmitting={isSubmitting}
      onSubmit={handleSubmit(submitRegistration)}
      requestError={requestError}
    />
  )
}

export default RegisterContainer
