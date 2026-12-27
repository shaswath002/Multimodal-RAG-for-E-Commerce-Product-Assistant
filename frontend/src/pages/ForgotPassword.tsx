import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, CheckCircle } from 'lucide-react'
import AuthLayout from '../components/layout/AuthLayout'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { authForgotPassword, authResetPassword } from '../api/auth'
import { isApiError } from '../api/client'

export default function ForgotPassword() {
  const [step, setStep] = useState<'request' | 'reset' | 'done'>('request')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [devCodeHint, setDevCodeHint] = useState<string | null>(null)
  const [infoMessage, setInfoMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleRequestCode(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!email.trim()) {
      setError('Please enter your account email.')
      return
    }
    setLoading(true)
    try {
      const res = await authForgotPassword(email.trim())
      setInfoMessage(res.message)
      setDevCodeHint(res.dev_code || null)
      setStep('reset')
    } catch (err) {
      setError(
        isApiError(err) ? err.message : 'Could not send reset code. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleResetPassword(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!code.trim()) {
      setError('Please enter the 6-digit reset code.')
      return
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters.')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      await authResetPassword(email.trim(), code.trim(), newPassword)
      setStep('done')
    } catch (err) {
      setError(
        isApiError(err) ? err.message : 'Could not reset password. Please check your code.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <h1
        className="font-display"
        style={{
          fontSize: '1.75rem',
          fontWeight: 400,
          color: 'var(--on-dark)',
          textAlign: 'center',
          marginBottom: '0.5rem',
        }}
      >
        Reset password
      </h1>
      <p
        style={{
          color: 'var(--on-dark-muted)',
          fontSize: '0.82rem',
          textAlign: 'center',
          marginBottom: '1.75rem',
        }}
      >
        {step === 'request' && 'Enter your email to receive a 6-digit reset code.'}
        {step === 'reset' && 'Enter the reset code and choose a new password.'}
        {step === 'done' && 'Your password has been updated.'}
      </p>

      {step === 'request' && (
        <form onSubmit={handleRequestCode} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Input
            id="forgot-email"
            label="EMAIL"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            dark
            required
          />

          {error && (
            <p role="alert" style={{ color: 'var(--verdict-wait)', fontSize: '0.8rem', textAlign: 'center' }}>
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="primary-dark"
            fullWidth
            disabled={loading}
            style={{ marginTop: '4px', letterSpacing: '0.12em', minHeight: 44 }}
          >
            {loading ? 'Sending code…' : 'SEND RESET CODE'}
          </Button>
        </form>
      )}

      {step === 'reset' && (
        <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {infoMessage && (
            <p style={{ color: 'var(--on-dark-muted)', fontSize: '0.78rem', textAlign: 'center', margin: 0 }}>
              {infoMessage}
            </p>
          )}
          {devCodeHint && (
            <p
              style={{
                color: 'var(--champagne)',
                backgroundColor: 'rgba(233, 204, 143, 0.1)',
                border: '1px solid rgba(233, 204, 143, 0.3)',
                borderRadius: 'var(--r-sm)',
                padding: '8px 10px',
                fontSize: '0.78rem',
                textAlign: 'center',
                margin: 0,
              }}
            >
              Dev reset code: <strong>{devCodeHint}</strong>
            </p>
          )}

          <Input
            id="reset-code"
            label="RESET CODE"
            type="text"
            inputMode="numeric"
            placeholder="6-digit code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            dark
            required
          />

          <div style={{ position: 'relative' }}>
            <Input
              id="reset-new-password"
              label="NEW PASSWORD"
              type={showPassword ? 'text' : 'password'}
              placeholder="At least 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              autoComplete="new-password"
              dark
              required
              style={{ paddingRight: '44px', minHeight: 48 }}
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((s) => !s)}
              style={{
                position: 'absolute',
                right: '12px',
                bottom: '12px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#a1a1aa',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {showPassword ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
            </button>
          </div>

          <Input
            id="reset-confirm-password"
            label="CONFIRM PASSWORD"
            type={showPassword ? 'text' : 'password'}
            placeholder="Re-enter new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            dark
            required
          />

          {error && (
            <p role="alert" style={{ color: 'var(--verdict-wait)', fontSize: '0.8rem', textAlign: 'center' }}>
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="primary-dark"
            fullWidth
            disabled={loading}
            style={{ marginTop: '4px', letterSpacing: '0.12em', minHeight: 44 }}
          >
            {loading ? 'Updating…' : 'RESET PASSWORD'}
          </Button>
        </form>
      )}

      {step === 'done' && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <CheckCircle size={36} strokeWidth={1.5} style={{ color: 'var(--champagne)' }} />
          <p style={{ color: 'var(--on-dark-muted)', fontSize: '0.85rem', textAlign: 'center', margin: 0 }}>
            You can now sign in with your new password.
          </p>
          <Link to="/login" style={{ width: '100%', textDecoration: 'none' }}>
            <Button variant="primary-dark" fullWidth style={{ letterSpacing: '0.12em', minHeight: 44 }}>
              SIGN IN
            </Button>
          </Link>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.25rem' }}>
        <Link
          to="/login"
          style={{ color: 'var(--champagne)', fontSize: '0.78rem', textDecoration: 'none', fontWeight: 600 }}
        >
          Back to sign in
        </Link>
      </div>
    </AuthLayout>
  )
}
