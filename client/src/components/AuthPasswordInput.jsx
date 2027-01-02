import { useState } from 'react'

const AuthPasswordInput = ({ autoComplete, className = '', id, placeholder, ...field }) => {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <span className="auth-password-field">
      <input
        autoComplete={autoComplete}
        className={`auth-input auth-password-input ${className}`.trim()}
        id={id}
        placeholder={placeholder}
        type={isVisible ? 'text' : 'password'}
        {...field}
      />
      <button
        aria-label={isVisible ? 'Hide password' : 'Show password'}
        aria-pressed={isVisible}
        className="auth-password-toggle"
        onClick={() => setIsVisible((visible) => !visible)}
        type="button"
      >
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
          {isVisible ? (
            <>
              <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8" />
              <path d="M9.9 5.2A10.7 10.7 0 0112 5c5.2 0 8.5 4.3 9.5 7-.4 1.1-1.3 2.4-2.5 3.5M6.2 6.2C4.3 7.5 3 9.4 2.5 12c.5 1.4 2 3.7 5 5.4 1.3.7 2.8 1.1 4.5 1.1 1.1 0 2.1-.2 3.1-.5" />
            </>
          ) : (
            <>
              <path d="M2.5 12s3.2-7 9.5-7 9.5 7 9.5 7-3.2 7-9.5 7-9.5-7-9.5-7z" />
              <circle cx="12" cy="12" r="3" />
            </>
          )}
        </svg>
      </button>
    </span>
  )
}

export default AuthPasswordInput
