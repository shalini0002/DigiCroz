import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { z } from 'zod'
import { useState } from 'react'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import { formStyles } from '../components/formShared'
import { AuthStorage } from '../utils/auth'

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginValues = z.infer<typeof loginSchema>

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

function validateField(field: keyof LoginValues, value: string): string | undefined {
  const result = loginSchema.shape[field].safeParse(value)
  if (result.success) return undefined
  return result.error.issues[0]?.message
}

function LoginPage() {
  const [showPw, setShowPw] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loginError, setLoginError] = useState<string | undefined>()
  const navigate = useNavigate()

  const form = useForm({
    defaultValues: { email: '', password: '' } as LoginValues,
    onSubmit: async ({ value }) => {
      console.log('Login:', value)
      
      // Validate login credentials
      const validation = AuthStorage.validateLogin(value.email, value.password)
      
      if (!validation.success) {
        setLoginError(validation.error)
        return
      }
      
      // Clear any previous error and proceed with login
      setLoginError(undefined)
      setSubmitted(true)
      setTimeout(() => navigate({ to: '/users' }), 1200)
    },
  })

  if (submitted) {
    return (
      <div style={formStyles.wrapper}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
          <div style={{ fontFamily: 'Syne', fontSize: 22, color: 'var(--success)' }}>Logged in!</div>
          <div style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 8 }}>Redirecting to users...</div>
        </div>
      </div>
    )
  }

  return (
    <div style={formStyles.wrapper}>
      <div style={formStyles.card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '0.75rem' }}>
          <div style={{ width: 36, height: 36, background: 'var(--accent-dim)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <LogIn size={17} color="var(--accent-light)" />
          </div>
        </div>
        <h2 style={formStyles.title}>Welcome back</h2>
        <p style={formStyles.subtitle}>Sign in to your account to continue</p>

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit() }}>

          {/* Email */}
          <form.Field
            name="email"
            validators={{ onChange: ({ value }) => validateField('email', value) }}
          >
            {(field) => {
              const err = field.state.meta.errors[0] as string | undefined
              return (
                <div style={formStyles.fieldGroup}>
                  <label style={formStyles.label}>Email</label>
                  <input
                    style={{ ...formStyles.input, ...(err ? formStyles.inputError : {}) }}
                    type="email"
                    placeholder="you@example.com"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  {err && <div style={formStyles.errorMsg}>{err}</div>}
                </div>
              )
            }}
          </form.Field>

          {/* Password */}
          <form.Field
            name="password"
            validators={{ onChange: ({ value }) => validateField('password', value) }}
          >
            {(field) => {
              const err = field.state.meta.errors[0] as string | undefined
              return (
                <div style={formStyles.fieldGroup}>
                  <label style={formStyles.label}>Password</label>
                  <div style={formStyles.pwWrapper}>
                    <input
                      style={{ ...formStyles.input, paddingRight: 44, ...(err ? formStyles.inputError : {}) }}
                      type={showPw ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                    />
                    <button type="button" style={formStyles.pwToggle} onClick={() => setShowPw(!showPw)}>
                      {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                  {err && <div style={formStyles.errorMsg}>{err}</div>}
                </div>
              )
            }}
          </form.Field>

          {/* Login Error */}
          {loginError && (
            <div style={{ ...formStyles.errorMsg, textAlign: 'center', padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: 8, border: '1px solid rgba(239, 68, 68, 0.2)' }}>
              {loginError}
            </div>
          )}

          <button type="submit" style={formStyles.btn}>Sign In</button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: 14, color: 'var(--text-muted)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--accent-light)', textDecoration: 'none', fontWeight: 500 }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}
