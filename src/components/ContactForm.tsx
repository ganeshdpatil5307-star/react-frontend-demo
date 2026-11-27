import { useState, type FormEvent } from 'react'

interface FormValues {
  name: string
  email: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const EMPTY: FormValues = { name: '', email: '', message: '' }

function validate(v: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (v.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = 'Enter a valid email address.'
  if (v.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.'
  return errors
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState<string | null>(null)

  const update = (field: keyof FormValues) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    // Demo only: nothing is sent anywhere.
    setSubmitted(values.name.trim())
    setValues(EMPTY)
  }

  return (
    <section className="card">
      <div className="section-head">
        <h2>Contact</h2>
      </div>
      {submitted && (
        <p className="alert" role="status">
          Thanks, {submitted}! (Demo only — nothing was sent.)
        </p>
      )}
      <form className="form" onSubmit={onSubmit} noValidate>
        <label>
          Name
          <input value={values.name} onChange={update('name')} aria-invalid={!!errors.name} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>
        <label>
          Email
          <input type="email" value={values.email} onChange={update('email')} aria-invalid={!!errors.email} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
        <label>
          Message
          <textarea rows={4} value={values.message} onChange={update('message')} aria-invalid={!!errors.message} />
          {errors.message && <span className="field-error">{errors.message}</span>}
        </label>
        <button type="submit" className="btn">
          Send
        </button>
      </form>
    </section>
  )
}
