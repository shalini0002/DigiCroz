import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { z } from 'zod'
import { useState } from 'react'
import { Eye, EyeOff, UserPlus } from 'lucide-react'
import { formStyles, COUNTRIES } from '../components/formShared'

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  country: z.string().min(1, 'Please select a country'),
  mobile: z.string().min(7, 'Mobile number too short').max(15, 'Mobile too long').regex(/^\+?[0-9\s\-()]+$/, 'Invalid mobile number'),
})

type RegisterValues = z.infer<typeof registerSchema>

export const Route = createFileRoute('/register')({
  component: RegisterPage,
})

function validateField(field: keyof RegisterValues, value: string): string | undefined {
  const result = registerSchema.shape[field].safeParse(value)
  if (result.success) return undefined
  return result.error.issues[0]?.message
}

function RegisterPage() {
  const [showPw, setShowPw] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()

  const form = useForm({
    defaultValues: { name: '', email: '', password: '', country: '', mobile: '' } as RegisterValues,
    onSubmit: async ({ value }) => {
      console.log('Register:', value)
      setSubmitted(true)
      setTimeout(() => navigate({ to: '/users' }), 1200)
    },
  })

  if (submitted) {
    return (
      <div style={formStyles.wrapper}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
          <div style={{ fontFamily: 'Syne', fontSize: 22, color: 'var(--success)' }}>Account created!</div>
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
            <UserPlus size={17} color="var(--accent-light)" />
          </div>
        </div>
        <h2 style={formStyles.title}>Create account</h2>
        <p style={formStyles.subtitle}>Fill in the details below to get started</p>

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit() }}>

          {/* Name */}
          <form.Field
            name="name"
            validators={{ onChange: ({ value }) => validateField('name', value) }}
          >
            {(field) => {
              const err = field.state.meta.errors[0] as string | undefined
              return (
                <div style={formStyles.fieldGroup}>
                  <label style={formStyles.label}>Full Name</label>
                  <input
                    style={{ ...formStyles.input, ...(err ? formStyles.inputError : {}) }}
                    type="text"
                    placeholder="John Doe"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  {err && <div style={formStyles.errorMsg}>{err}</div>}
                </div>
              )
            }}
          </form.Field>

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
                      placeholder="Min 6 characters"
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

          {/* Country */}
          <form.Field
            name="country"
            validators={{ onChange: ({ value }) => validateField('country', value) }}
          >
            {(field) => {
              const err = field.state.meta.errors[0] as string | undefined
              return (
                <div style={formStyles.fieldGroup}>
                  <label style={formStyles.label}>Country</label>
                  <select
                    style={{ ...formStyles.input, ...(err ? formStyles.inputError : {}) }}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  >
                    <option value="">Select a country</option>
                    {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {err && <div style={formStyles.errorMsg}>{err}</div>}
                </div>
              )
            }}
          </form.Field>

          {/* Mobile */}
          <form.Field
            name="mobile"
            validators={{ onChange: ({ value }) => validateField('mobile', value) }}
          >
            {(field) => {
              const err = field.state.meta.errors[0] as string | undefined
              return (
                <div style={formStyles.fieldGroup}>
                  <label style={formStyles.label}>Mobile Number</label>
                  <input
                    style={{ ...formStyles.input, ...(err ? formStyles.inputError : {}) }}
                    type="tel"
                    placeholder="+1 555 000 0000"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  {err && <div style={formStyles.errorMsg}>{err}</div>}
                </div>
              )
            }}
          </form.Field>

          <button type="submit" style={formStyles.btn}>Create Account</button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: 14, color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent-light)', textDecoration: 'none', fontWeight: 500 }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
