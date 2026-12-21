import React from 'react'
import { studio, whatsappUrl } from './studio.js'

export function WhatsAppIcon({ size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M20.4 3.7A11 11 0 0 0 3.1 16.8L1.6 22.4l5.7-1.5A11 11 0 0 0 20.4 3.7ZM12 20a9 9 0 0 1-4.5-1.2l-3.2.8.9-3.1A9 9 0 1 1 12 20Z" fill="currentColor"/>
      <path d="M16.9 13.7c-.3-.1-1.6-.8-1.8-.9-.3-.1-.5-.1-.7.2l-.8 1c-.2.2-.3.2-.6.1a7.4 7.4 0 0 1-3.7-3.2c-.2-.3 0-.5.1-.6l.6-.7c.1-.2.2-.4.1-.6l-.8-1.9c-.2-.5-.4-.5-.6-.5H8c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.3s1 2.6 1.1 2.8c.2.2 1.9 3 4.6 4.1 1.7.7 2.4.8 3.2.7.5-.1 1.6-.7 1.9-1.3.2-.7.2-1.2.1-1.3l-.2-.6Z" fill="currentColor"/>
    </svg>
  )
}

export function WhatsAppLink({ children, message, className = 'button button-primary', label, icon = true }) {
  return (
    <a className={className} href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {icon && <WhatsAppIcon />}{children}
    </a>
  )
}

export function Brand({ mark = '/logo.svg' }) {
  return (
    <a className="brand" href="#home" aria-label="Gungun Makeover Studio home">
      <img src={mark} alt="" width="48" height="48" />
      <span><strong>GUNGUN</strong><small>MAKEOVER STUDIO</small></span>
    </a>
  )
}

export function InstagramLink({ children, className, label, postUrl = studio.instagram }) {
  return (
    <a className={className} href={postUrl} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {children}
    </a>
  )
}

export function Photo({ image, eager = false, sizes, className = '' }) {
  const { file, alt, position, width = 960 } = image
  return (
    <img
      className={`photo ${className}`}
      src={`/images/${file}.webp`}
      srcSet={`/images/${file}-small.webp 480w, /images/${file}.webp ${width}w`}
      sizes={sizes}
      alt={alt}
      style={{ objectPosition: position }}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding={eager ? 'auto' : 'async'}
    />
  )
}
