import { Link } from 'react-router'
import AuthPasswordInput from '../../components/AuthPasswordInput'
import AuthLayout from '../../components/AuthLayout'

const LoginPage = ({ emailField, passwordField, errors, requestError, isSubmitting, onSubmit }) => (
  <AuthLayout headline="Good food, delivered warm." subtitle="A little comfort is on its way.">
    <p className="auth-card-eyebrow">WELCOME BACK</p>
    <h2 className="auth-card-title">Welcome back</h2>
    <form className="auth-form" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="email">Email</label>
      <input
        autoComplete="email"
        className="auth-input"
        id="email"
        placeholder="Email"
        type="email"
        {...emailField}
      />
      {errors.email && <p className="auth-error">{errors.email.message}</p>}
      <label className="sr-only" htmlFor="password">Password</label>
      <AuthPasswordInput
        autoComplete="current-password"
        id="password"
        placeholder="Password"
        {...passwordField}
      />
      {errors.password && <p className="auth-error">{errors.password.message}</p>}
      {requestError && <p className="auth-error" role="alert">{requestError}</p>}
      <button
        className="auth-button"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? 'Logging in…' : 'Login'}
      </button>
    </form>
    <p className="auth-footer">
      New here? <Link to="/register">Register</Link>
    </p>
  </AuthLayout>
)

export default LoginPage
