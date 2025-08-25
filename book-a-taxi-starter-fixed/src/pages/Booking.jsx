import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const SERVICES = ['Standard', 'XL', 'Premium', 'Airport', 'Parcel']

function nowLocalDatetimeValue() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2,'0')
  const yyyy = d.getFullYear()
  const mm = pad(d.getMonth()+1)
  const dd = pad(d.getDate())
  const hh = pad(d.getHours())
  const mi = pad(d.getMinutes())
  return `${yyyy}-${mm}-${dd}T${hh}:${mi}`
}

export default function Booking() {
  const [search] = useSearchParams()
  const preselected = search.get('service')
  const initialService = SERVICES.includes(preselected || '') ? preselected : ''

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    pickup: '',
    dropoff: '',
    dateTime: '',
    service: initialService,
    passengers: 1,
    luggage: 0,
    notes: '',
    terms: false,
  })

  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const limits = useMemo(() => {
    const maxPassengers = values.service === 'XL' ? 6 : 4
    return { maxPassengers }
  }, [values.service])

  const errors = useMemo(() => validate(values, limits), [values, limits])

  function onChange(e) {
    const { name, type } = e.target
    const value =
      type === 'checkbox' ? e.target.checked :
      (type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value)
    setValues(v => ({ ...v, [name]: value }))
    if (submitted) setSubmitted(false)
  }

  function onBlur(e) {
    setTouched(t => ({ ...t, [e.target.name]: true }))
  }

  function onSubmit(e) {
    e.preventDefault()
    const errs = validate(values, limits)
    if (Object.keys(errs).length === 0) {
      setSubmitted(true)     // show success
      setTouched({})         // clear touched so no errors show
      setValues(v => ({      // reset most fields; keep service selection
        ...v,
        fullName: '', email: '', phone: '',
        pickup: '', dropoff: '', dateTime: '',
        passengers: 1, luggage: 0, notes: '', terms: false
      }))
    } else {
      // reveal all errors
      setTouched({
        fullName: true, email: true, phone: true, pickup: true, dropoff: true,
        dateTime: true, service: true, passengers: true, luggage: true, terms: true
      })
      setSubmitted(false)
    }
  }

  useEffect(() => {
    const input = document.getElementById('dateTime')
    if (input) input.min = nowLocalDatetimeValue()
  }, [])

  return (
    <section>
      <h1>Book a Ride</h1>
      <form className="card" onSubmit={onSubmit} noValidate>
        <div className="row">
          <div>
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={values.fullName}
              onChange={onChange}
              onBlur={onBlur}
              required
              minLength={2}
              placeholder="Jane Doe"
              aria-invalid={!!errors.fullName}
              aria-describedby="fullName-error"
            />
            {touched.fullName && errors.fullName && (
              <div className="error" id="fullName-error">{errors.fullName}</div>
            )}
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={onChange}
              onBlur={onBlur}
              required
              placeholder="jane@example.com"
              aria-invalid={!!errors.email}
              aria-describedby="email-error"
            />
            {touched.email && errors.email && (
              <div className="error" id="email-error">{errors.email}</div>
            )}
          </div>
        </div>

        <div className="row">
          <div>
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              value={values.phone}
              onChange={onChange}
              onBlur={onBlur}
              required
              placeholder="(555) 123-4567"
              aria-invalid={!!errors.phone}
              aria-describedby="phone-error"
            />
            <div className="help">Digits only, 10–15 numbers.</div>
            {touched.phone && errors.phone && (
              <div className="error" id="phone-error">{errors.phone}</div>
            )}
          </div>
          <div>
            <label htmlFor="service">Service</label>
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={onChange}
              onBlur={onBlur}
              required
              aria-invalid={!!errors.service}
              aria-describedby="service-error"
            >
              <option value="">Select a service…</option>
              {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {touched.service && errors.service && (
              <div className="error" id="service-error">{errors.service}</div>
            )}
          </div>
        </div>

        <div className="row">
          <div>
            <label htmlFor="pickup">Pickup Location</label>
            <input
              id="pickup"
              name="pickup"
              type="text"
              value={values.pickup}
              onChange={onChange}
              onBlur={onBlur}
              required
              placeholder="123 Main St, City"
              aria-invalid={!!errors.pickup}
              aria-describedby="pickup-error"
            />
            {touched.pickup && errors.pickup && (
              <div className="error" id="pickup-error">{errors.pickup}</div>
            )}
          </div>
          <div>
            <label htmlFor="dropoff">Dropoff Location</label>
            <input
              id="dropoff"
              name="dropoff"
              type="text"
              value={values.dropoff}
              onChange={onChange}
              onBlur={onBlur}
              required
              placeholder="Airport / Destination"
              aria-invalid={!!errors.dropoff}
              aria-describedby="dropoff-error"
            />
            {touched.dropoff && errors.dropoff && (
              <div className="error" id="dropoff-error">{errors.dropoff}</div>
            )}
          </div>
        </div>

        <div className="row">
          <div>
            <label htmlFor="dateTime">Pickup Date & Time</label>
            <input
              id="dateTime"
              name="dateTime"
              type="datetime-local"
              value={values.dateTime}
              onChange={onChange}
              onBlur={onBlur}
              required
              aria-invalid={!!errors.dateTime}
              aria-describedby="dateTime-error"
            />
            {touched.dateTime && errors.dateTime && (
              <div className="error" id="dateTime-error">{errors.dateTime}</div>
            )}
          </div>
          <div className="row" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label htmlFor="passengers">Passengers</label>
              <input
                id="passengers"
                name="passengers"
                type="number"
                min={1}
                max={limits.maxPassengers}
                value={values.passengers}
                onChange={onChange}
                onBlur={onBlur}
                required
                aria-invalid={!!errors.passengers}
                aria-describedby="passengers-error"
              />
              <div className="help">Max {limits.maxPassengers} for {values.service || 'selected service'}.</div>
              {touched.passengers && errors.passengers && (
                <div className="error" id="passengers-error">{errors.passengers}</div>
              )}
            </div>
            <div>
              <label htmlFor="luggage">Luggage</label>
              <input
                id="luggage"
                name="luggage"
                type="number"
                min={0}
                max={6}
                value={values.luggage}
                onChange={onChange}
                onBlur={onBlur}
                required
                aria-invalid={!!errors.luggage}
                aria-describedby="luggage-error"
              />
              {touched.luggage && errors.luggage && (
                <div className="error" id="luggage-error">{errors.luggage}</div>
              )}
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="notes">Notes (optional)</label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            value={values.notes}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="Gate number, building entry instructions, etc."
          />
        </div>

        <div style={{ marginTop: '.5rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '.5rem', fontWeight: 400 }}>
            <input
              type="checkbox"
              name="terms"
              checked={values.terms}
              onChange={onChange}
              onBlur={onBlur}
              aria-invalid={!!errors.terms}
              aria-describedby="terms-error"
            />
            I agree to the terms and privacy policy.
          </label>
          {touched.terms && errors.terms && (
            <div className="error" id="terms-error">{errors.terms}</div>
          )}
        </div>

        <div style={{ marginTop: '1rem', display: 'flex', gap: '.5rem', alignItems: 'center' }}>
          <button className="btn" type="submit">Confirm Booking</button>
          <span className="help">You’ll see a success message if everything checks out.</span>
        </div>

        {submitted && (
          <div className="success">
            ✅ Booking request sent. We’ll text you a confirmation shortly.
          </div>
        )}
      </form>
    </section>
  )
}

function validate(v, limits) {
  const err = {}
  if (!v.fullName || v.fullName.trim().length < 2) {
    err.fullName = 'Please enter your full name.'
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)
  if (!emailOk) err.email = 'Enter a valid email address.'

  const digits = (v.phone || '').replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) {
    err.phone = 'Phone must be 10–15 digits.'
  }

  if (!v.pickup || v.pickup.trim().length === 0) err.pickup = 'Pickup is required.'
  if (!v.dropoff || v.dropoff.trim().length === 0) err.dropoff = 'Dropoff is required.'

  if (!v.dateTime) {
    err.dateTime = 'Pick a date & time.'
  } else {
    const chosen = new Date(v.dateTime)
    if (isNaN(chosen.getTime())) {
      err.dateTime = 'Invalid date/time.'
    } else if (chosen.getTime() < Date.now() - 60_000) {
      err.dateTime = 'Date/time cannot be in the past.'
    }
  }

  if (!v.service || !['Standard','XL','Premium','Airport','Parcel'].includes(v.service)) {
    err.service = 'Choose a service.'
  }

  if (typeof v.passengers !== 'number' || v.passengers < 1 || v.passengers > limits.maxPassengers) {
    err.passengers = `Passengers must be between 1 and ${limits.maxPassengers}.`
  }
  if (typeof v.luggage !== 'number' || v.luggage < 0 || v.luggage > 6) {
    err.luggage = 'Luggage must be between 0 and 6.'
  }

  if (!v.terms) err.terms = 'You must accept the terms.'

  return err
}
