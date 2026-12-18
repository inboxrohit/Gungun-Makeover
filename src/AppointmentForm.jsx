import React, { useState } from 'react'
import { appointmentMessage, services, whatsappUrl } from './studio.js'
import { WhatsAppIcon } from './ui.jsx'

export default function AppointmentForm() {
  const [openedUrl, setOpenedUrl] = useState('')

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = fields.get('name').trim()
    if (!name) {
      form.elements.namedItem('name').setCustomValidity('Please enter your name.')
      form.elements.namedItem('name').reportValidity()
      return
    }
    const message = appointmentMessage({
      name,
      service: fields.get('service'),
      date: fields.get('date'),
      details: fields.get('details').trim(),
    })
    const url = whatsappUrl(message)
    window.open(url, '_blank', 'noopener,noreferrer')
    setOpenedUrl(url)
  }

  return (
    <form className="appointment-form" onSubmit={submit} onChange={() => setOpenedUrl('')}>
      <h3>Appointment enquiry</h3>
      <p>Share a few details to start your WhatsApp conversation.</p>
      <div className="form-fields">
        <label>Your name <span aria-hidden="true">*</span>
          <input name="name" autoComplete="name" placeholder="Full name" required maxLength={100} onInput={(event) => event.currentTarget.setCustomValidity('')} />
        </label>
        <label>Makeup service <span aria-hidden="true">*</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>Select a service</option>
            {services.map(({ name }) => <option key={name}>{name}</option>)}
            <option>Makeup Academy</option>
          </select>
        </label>
        <label className="form-wide">Event date <small>(optional)</small>
          <input name="date" type="date" />
        </label>
        <label className="form-wide">Additional details <small>(optional)</small>
          <textarea name="details" placeholder="Tell us about your occasion or the look you have in mind." rows="3" maxLength={1000} />
        </label>
      </div>
      <button className="button button-primary" type="submit"><WhatsAppIcon /> Continue on WhatsApp</button>
      {openedUrl && <p className="form-status" role="status">If WhatsApp didn’t open, <a href={openedUrl} target="_blank" rel="noopener noreferrer">open your message here</a>.</p>}
    </form>
  )
}
