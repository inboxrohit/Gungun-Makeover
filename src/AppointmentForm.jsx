import React, { useRef, useState } from 'react'
import { Instagram } from 'lucide-react'
import { appointmentMessage, appointmentTimes, formatAppointmentDate, services, studio, whatsappUrl } from './studio.js'
import { InstagramLink, WhatsAppIcon } from './ui.jsx'

const requiredFields = {
  firstName: 'Enter your first name.',
  lastName: 'Enter your last name.',
  service: 'Select a makeup service.',
  time: 'Select your preferred appointment time.',
}

const copiedNotice = 'Your appointment details have been copied! Paste the message in our Instagram chat and send it to complete your enquiry.'

async function copyToClipboard(message) {
  try {
    await navigator.clipboard.writeText(message)
    return true
  } catch {
    return false
  }
}

export default function AppointmentForm() {
  const [date, setDate] = useState('')
  const [errors, setErrors] = useState({})
  const [whatsappFallback, setWhatsappFallback] = useState('')
  const [instagram, setInstagram] = useState(null)
  const [isCopying, setIsCopying] = useState(false)
  const lastSubmission = useRef(0)
  const messageField = useRef(null)

  function handleChange({ target }) {
    setWhatsappFallback('')
    setInstagram(null)
    if (target.name === 'date') setDate(target.value)
    if (errors[target.name] && target.validity.valid && (target.name === 'date' || target.value.trim())) {
      setErrors(({ [target.name]: cleared, ...remaining }) => remaining)
    }
  }

  async function submit(event) {
    event.preventDefault()
    if (isCopying || Date.now() - lastSubmission.current < 750) return

    const form = event.currentTarget
    const values = Object.fromEntries(
      Array.from(new FormData(form), ([name, value]) => [name, value.trim()]),
    )
    const nextErrors = {}
    for (const [name, message] of Object.entries(requiredFields)) {
      if (!values[name]) nextErrors[name] = message
    }
    if (!form.elements.namedItem('date').validity.valid) {
      nextErrors.date = 'Enter a valid event date or leave it blank.'
    }
    setErrors(nextErrors)
    const firstInvalidField = Object.keys(nextErrors)[0]
    if (firstInvalidField) {
      form.elements.namedItem(firstInvalidField).focus()
      return
    }

    lastSubmission.current = Date.now()
    const message = appointmentMessage(values)
    setInstagram(null)
    setWhatsappFallback('')
    if (event.nativeEvent.submitter?.value !== 'instagram') {
      const url = whatsappUrl(message)
      window.open(url, '_blank', 'noopener,noreferrer')
      setWhatsappFallback(url)
      return
    }

    setIsCopying(true)
    const pendingCopy = copyToClipboard(message)
    // Reserve the tab during the click so the clipboard prompt cannot block the later navigation.
    const chat = window.open('about:blank', '_blank')
    if (chat) chat.opener = null
    const copied = await pendingCopy
    if (chat && !chat.closed) {
      if (copied) chat.location.replace(studio.instagramDm)
      else chat.close()
    }
    setInstagram({
      message,
      copied,
      notice: copied ? copiedNotice : 'Couldn’t copy automatically. Copy your message below, then open Instagram to send it.',
    })
    setIsCopying(false)
  }

  async function retryCopy() {
    setIsCopying(true)
    const copied = await copyToClipboard(instagram.message)
    if (!copied) {
      messageField.current.focus()
      messageField.current.select()
    }
    setInstagram({
      ...instagram,
      copied,
      notice: copied ? copiedNotice : 'Your message is selected. Use your device’s copy command, then open Instagram to send it.',
    })
    setIsCopying(false)
  }

  function fieldProps(name) {
    return {
      name,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `appointment-${name}-error` : undefined,
    }
  }

  function fieldError(name) {
    return errors[name] && <small className="form-error" id={`appointment-${name}-error`}>{errors[name]}</small>
  }

  return (
    <form className="appointment-form" aria-labelledby="appointment-form-title" noValidate onSubmit={submit} onChange={handleChange}>
      <h3 id="appointment-form-title">Appointment enquiry</h3>
      <p>Share your details and choose how to contact us.</p>
      <fieldset className="form-fields" aria-label="Appointment details" disabled={isCopying}>
        <label>First Name <span aria-hidden="true">*</span>
          <input {...fieldProps('firstName')} autoComplete="given-name" placeholder="First name" required maxLength={100} />
          {fieldError('firstName')}
        </label>
        <label>Last Name <span aria-hidden="true">*</span>
          <input {...fieldProps('lastName')} autoComplete="family-name" placeholder="Last name" required maxLength={100} />
          {fieldError('lastName')}
        </label>
        <label className="form-wide">Makeup Service <span aria-hidden="true">*</span>
          <select {...fieldProps('service')} required defaultValue="">
            <option value="" disabled>Select a service</option>
            {services.map(({ name }) => <option key={name}>{name}</option>)}
            <option>Makeup Academy</option>
          </select>
          {fieldError('service')}
        </label>
        <label className="form-scheduling">Event Date <small>(optional)</small>
          <input {...fieldProps('date')} type="date" />
          {fieldError('date')}
          {date && <small>Selected date: {formatAppointmentDate(date)}</small>}
        </label>
        <label className="form-scheduling">Preferred Appointment Time <span aria-hidden="true">*</span>
          <select {...fieldProps('time')} required defaultValue="">
            <option value="" disabled>Select your preferred time.</option>
            {appointmentTimes.map((time) => <option key={time}>{time}</option>)}
          </select>
          {fieldError('time')}
          <small>Subject to studio availability.</small>
        </label>
        <label className="form-wide">Additional Details <small>(optional)</small>
          <textarea name="details" placeholder="Tell us about your occasion or the look you have in mind." rows="3" maxLength={1000} />
        </label>
      </fieldset>
      {Object.keys(errors).length > 0 && <p className="form-validation" role="alert">Check the highlighted fields to continue.</p>}
      <div className="form-booking-actions">
        <button className="button button-primary" type="submit" value="whatsapp" disabled={isCopying}><WhatsAppIcon /> Continue on WhatsApp</button>
        <button className="button instagram-booking-button" type="submit" value="instagram" disabled={isCopying}><Instagram size={20} aria-hidden="true" /> Continue on Instagram</button>
      </div>
      {whatsappFallback && <p className="form-status" role="status">If WhatsApp didn’t open, <a href={whatsappFallback} target="_blank" rel="noopener noreferrer">open your message here</a>.</p>}
      {instagram && (
        <div className="form-instagram-status">
          <p role="status">{instagram.notice}</p>
          {!instagram.copied && (
            <>
              <textarea ref={messageField} aria-label="Appointment message to copy" value={instagram.message} readOnly rows={5} />
              <button className="button button-outline" type="button" onClick={retryCopy} disabled={isCopying}>Copy Message</button>
            </>
          )}
          <div className="form-instagram-links">
            <InstagramLink className="text-link" postUrl={studio.instagramDm}>Open Instagram chat</InstagramLink>
            <InstagramLink className="text-link">Open Instagram profile</InstagramLink>
          </div>
        </div>
      )}
    </form>
  )
}
