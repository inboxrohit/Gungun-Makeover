import React, { useState } from 'react'
import { Instagram } from 'lucide-react'
import { appointmentMessage, services, whatsappUrl } from './studio.js'
import { WhatsAppIcon } from './ui.jsx'

export default function AppointmentForm() {
  const [openedUrl, setOpenedUrl] = useState('')
  const [instagramStatus, setInstagramStatus] = useState('')
  const instagramUrl = 'https://ig.me/m/gungun_makeoverstudio'

  async function bookOnInstagram() {
    const form = document.querySelector('.appointment-form')
    if (!form.reportValidity()) return

    const fields = new FormData(form)
    const name = String(fields.get('name') || '').trim()
    const service = String(fields.get('service') || '')
    const date = String(fields.get('date') || '')
    const details = String(fields.get('details') || '').trim()

    const message = [
      'Hello Gungun Makeover Studio! 💄',
      '',
      'I would like to book an appointment.',
      '',
      `Name: ${name}`,
      `Service: ${service}`,
      ...(date ? [`Event date: ${date}`] : []),
      ...(details ? [`Additional details: ${details}`] : []),
      '',
      'Please confirm availability and share the next steps. Thank you! ❤️',
    ].join('\n')

    // Open the DM directly from the click gesture so popup blockers are less likely to block it.
    const instagramWindow = window.open(instagramUrl, '_blank', 'noopener,noreferrer')
    setInstagramStatus(instagramWindow ? 'Instagram opened. Your appointment message is being copied—paste it into the chat and press Send.' : 'Instagram could not open automatically. Use the Instagram link below, then paste your appointment message.')

    try {
      await navigator.clipboard.writeText(message)
      setInstagramStatus('Appointment message copied! Paste it into the Gungun Makeover Instagram chat and press Send.')
    } catch {
      setInstagramStatus('Instagram opened. Clipboard access was unavailable, so please share your appointment details in the chat manually.')
    }
  }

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
    setInstagramStatus('')
  }

  return (
    <form className="appointment-form" onSubmit={submit} onChange={() => { setOpenedUrl(''); setInstagramStatus('') }}>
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
      <button className="button instagram-booking-button" type="button" onClick={bookOnInstagram}><Instagram size={19} aria-hidden="true" /> Book via Instagram DM</button>
      {openedUrl && <p className="form-status" role="status">If WhatsApp didn’t open, <a href={openedUrl} target="_blank" rel="noopener noreferrer">open your message here</a>.</p>}
      {instagramStatus && <p className="form-status" role="status">{instagramStatus} <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Open Instagram DM</a>.</p>}
    </form>
  )
}
