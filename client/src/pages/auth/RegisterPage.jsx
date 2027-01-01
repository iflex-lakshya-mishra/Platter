import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import api from '../../api/axios'
import { useAuth } from '../../context/useAuth'

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer', city: '' })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const { data } = await api.post('/api/auth/register', form)
      login(data.accessToken, data.user)
      navigate('/', { replace: true })
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not create your account. Check the API connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="mx-auto mt-12 w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-900">Create a Platter account</h1>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <label className="block text-sm font-medium text-slate-700">
          Name
          <input className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" name="name" onChange={handleChange} required value={form.name} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Email
          <input autoComplete="email" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" name="email" onChange={handleChange} required type="email" value={form.email} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Password
          <input autoComplete="new-password" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" minLength={6} name="password" onChange={handleChange} required type="password" value={form.password} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Account type
          <select className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" name="role" onChange={handleChange} value={form.role}>
            <option value="customer">Customer</option>
            <option value="owner">Restaurant owner</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-slate-700">
          City <span className="font-normal text-slate-500">(optional)</span>
          <input autoComplete="address-level2" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" name="city" onChange={handleChange} value={form.city} />
        </label>
        {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
        <button className="w-full rounded-md bg-orange-600 px-4 py-2 font-semibold text-white hover:bg-orange-700 disabled:cursor-wait disabled:opacity-60" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <p className="mt-5 text-sm text-slate-600">
        Already have an account? <Link className="font-medium text-orange-700 underline" to="/login">Log in</Link>
      </p>
    </main>
  )
}

export default RegisterPage
