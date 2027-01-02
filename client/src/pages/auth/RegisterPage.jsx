import { Link } from 'react-router'
import AuthPasswordInput from '../../components/AuthPasswordInput'
import AuthLayout from '../../components/AuthLayout'

const RegisterPage = ({ fields, errors, isOwner, requestError, isSubmitting, onSubmit }) => (
  <AuthLayout headline="Your next meal starts here." subtitle="A good meal is just around the corner.">
    <p className="auth-card-eyebrow">JOIN PLATTER</p>
    <h2 className="auth-card-title">Create account</h2>
    <form className="auth-form" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="name">Full name</label>
      <input
        autoComplete="name"
        className="auth-input"
        id="name"
        placeholder="Full name"
        {...fields.name}
      />
      {errors.name && <p className="auth-error">{errors.name.message}</p>}
      <label className="sr-only" htmlFor="email">Email</label>
      <input
        autoComplete="email"
        className="auth-input"
        id="email"
        placeholder="Email"
        type="email"
        {...fields.email}
      />
      {errors.email && <p className="auth-error">{errors.email.message}</p>}
      <label className="sr-only" htmlFor="password">Password</label>
      <AuthPasswordInput
        autoComplete="new-password"
        id="password"
        placeholder="Password"
        {...fields.password}
      />
      {errors.password && <p className="auth-error">{errors.password.message}</p>}
      <label className="sr-only" htmlFor="city">City</label>
      <input
        autoComplete="address-level2"
        className="auth-input"
        id="city"
        placeholder="City"
        {...fields.city}
      />
      {errors.city && <p className="auth-error">{errors.city.message}</p>}
      <label className="sr-only" htmlFor="role">Account role</label>
      <select
        className="auth-input auth-select"
        id="role"
        {...fields.role}
      >
        <option value="customer">Customer</option>
        <option value="owner">Owner</option>
      </select>
      {isOwner && (
        <>
          <label className="sr-only" htmlFor="ownerRegistrationCode">Owner invitation code</label>
          <AuthPasswordInput
            autoComplete="off"
            id="ownerRegistrationCode"
            placeholder="Owner invitation code"
            {...fields.ownerRegistrationCode}
          />
          {errors.ownerRegistrationCode && <p className="auth-error">{errors.ownerRegistrationCode.message}</p>}
        </>
      )}
      {requestError && <p className="auth-error" role="alert">{requestError}</p>}
      <button
        className="auth-button"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? 'Creating account…' : 'Register'}
      </button>
    </form>
    <p className="auth-footer">
      Already have an account? <Link to="/login">Login</Link>
    </p>
  </AuthLayout>
)

export default RegisterPage
