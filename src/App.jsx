import React, { useEffect, useRef, useState } from 'react'
import {
  BookOpen, ChevronLeft, ChevronRight, Flower2, Heart, Instagram, MapPin,
  Menu, Phone, Scan, Sparkles, X,
} from 'lucide-react'
import AppointmentForm from './AppointmentForm.jsx'
import { directions, gallery, images, instagramGallery, navigation, services, studio } from './studio.js'
import { Brand, InstagramLink, Photo, WhatsAppLink } from './ui.jsx'

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(window.location.hash.slice(1) || 'home')
  const menuToggle = useRef(null)

  useEffect(() => {
    function syncHash() {
      const section = window.location.hash.slice(1)
      if (navigation.some(([, id]) => id === section)) setActive(section)
      setOpen(false)
    }
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  function dismiss(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      menuToggle.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={dismiss}>
      <div className="shell header-inner">
        <Brand mark="/images/studio-mark.webp" />
        <button ref={menuToggle} className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`main-navigation ${open ? 'is-open' : ''}`} id="main-navigation" aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => { setActive(id); setOpen(false) }}>{label}</a>
          ))}
          <WhatsAppLink className="button button-primary mobile-booking">Book Appointment</WhatsAppLink>
        </nav>
        <WhatsAppLink className="button button-primary header-booking">Book Appointment</WhatsAppLink>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-media">
          <Photo image={images.hero} eager sizes="(max-width: 700px) 100vw, 56vw" />
          <span className="hero-photo-note">Sample bridal portrait</span>
        </div>
        <div className="shell hero-shell">
          <div className="hero-copy">
            <p className="eyebrow">Bridal &amp; occasion makeup</p>
            <h1 id="hero-title">Feel Beautiful.<br /><span>Be Unforgettable.</span></h1>
            <p className="hero-intro">Makeup that celebrates you. From your big day to every little occasion, let’s create a look that feels completely yours.</p>
            <div className="hero-actions">
              <WhatsAppLink className="button button-blush">Book an Appointment</WhatsAppLink>
              <a className="button button-outline-light" href="#services">Explore Services</a>
            </div>
            <a className="hero-location" href="#contact"><MapPin size={16} /> Rath, Uttar Pradesh</a>
          </div>
        </div>
      </section>
      <div className="studio-strip">
        <div className="shell strip-inner">
          <a href="#services"><Flower2 size={19} /> Bridal Makeup</a>
          <a href="#services"><Sparkles size={19} /> Occasion Beauty</a>
          <a href="#academy"><BookOpen size={19} /> Makeup Academy</a>
        </div>
      </div>
    </>
  )
}

const highlights = [
  [Heart, 'Looks made for you.'],
  [Flower2, 'Beauty for every occasion.'],
  [Sparkles, 'A moment to feel confident.'],
]

function About() {
  return (
    <section className="shell about section-space" id="about" aria-labelledby="about-title">
      <div className="about-visual">
        <div className="about-image">
          <Photo image={images.artist} sizes="(max-width: 700px) 88vw, 42vw" />
          <span className="about-photo-note">Sample photography</span>
        </div>
        <img className="about-monogram" src="/logo.svg" alt="" width="75" height="75" loading="lazy" />
      </div>
      <div className="about-copy">
        <p className="eyebrow">The studio</p>
        <h2 id="about-title">Beauty is Personal.<br />Your Look Should Be Too.</h2>
        <p>At Gungun Makeover Studio, every look starts with you. Whether you're getting ready for a wedding, a celebration or a special evening, our goal is to help you feel confident, comfortable and beautifully yourself.</p>
        <ul className="highlights">
          {highlights.map(([Icon, label]) => <li key={label}><span><Icon size={17} aria-hidden="true" /></span>{label}</li>)}
        </ul>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="services section-space" id="services" aria-labelledby="services-title">
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow">The service menu</p>
          <h2 id="services-title">Makeup &amp; Beauty Services</h2>
          <p>Contact us for service details and pricing.</p>
        </div>
        <div className="service-grid">
          {services.map(({ name, description, image }, index) => (
            <article className={`service-card ${index < 2 ? 'service-featured' : ''}`} key={name}>
              <div className="service-image">
                <Photo image={image} sizes={index < 2 ? '(max-width: 900px) 46vw, 600px' : '(max-width: 900px) 46vw, 300px'} />
              </div>
              <div className="service-copy">
                <h3>{name}</h3>
                <p>{description}</p>
                <WhatsAppLink className="text-link" message={`Hello Gungun Makeover Studio! I'd like to enquire about ${name}. Please share availability and pricing.`} label={`Enquire now about ${name} on WhatsApp`} icon={false}>Enquire Now</WhatsAppLink>
              </div>
            </article>
          ))}
        </div>
        <p className="photo-note">Service images are sample photographs.</p>
        <div className="academy" id="academy">
          <BookOpen size={25} aria-hidden="true" />
          <div><h3>Makeup Academy</h3><p>Interested in learning makeup? Ask us about training and availability.</p></div>
          <WhatsAppLink className="button button-outline" message="Hello Gungun Makeover Studio! I'd like to enquire about the Makeup Academy. Please share training details, availability and pricing.">Enquire about training</WhatsAppLink>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const [index, setIndex] = useState(0)
  const dialog = useRef(null)
  const trigger = useRef(null)
  const entry = gallery[index]

  function move(step) {
    setIndex((current) => (current + step + gallery.length) % gallery.length)
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <section className="shell gallery section-space" id="gallery" aria-labelledby="gallery-title">
      <div className="section-heading">
        <p className="eyebrow">The lookbook</p>
        <h2 id="gallery-title">Beauty Inspiration</h2>
        <p>Sample photography for inspiration. Studio client photos will be added here.</p>
      </div>
      <div className="gallery-grid">
        {gallery.map(({ image, title }, photoIndex) => (
          <figure key={title}>
            <button className="gallery-image" type="button" aria-label={`Enlarge ${title.toLowerCase()}`} onClick={(event) => {
              trigger.current = event.currentTarget
              setIndex(photoIndex)
              dialog.current.showModal()
            }}>
              <Photo image={image} sizes={photoIndex === 0 ? '(max-width: 560px) 92vw, 38vw' : '(max-width: 560px) 46vw, 34vw'} />
              <span className="gallery-expand"><Scan size={18} aria-hidden="true" /></span>
            </button>
            <figcaption>{title}</figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Beauty inspiration photograph" onKeyDown={onKeyDown} onClose={() => trigger.current?.focus()} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close()
      }}>
        <div className="lightbox-content">
          <div className="lightbox-photo">
            <img src={`/images/${entry.image.file}.webp`} alt={entry.image.alt} loading="lazy" />
            <button type="button" className="lightbox-close" aria-label="Close photograph" onClick={() => dialog.current.close()}><X /></button>
          </div>
          <div className="lightbox-controls">
            <button type="button" aria-label="Previous photograph" onClick={() => move(-1)}><ChevronLeft /></button>
            <span aria-live="polite">{entry.title}</span>
            <button type="button" aria-label="Next photograph" onClick={() => move(1)}><ChevronRight /></button>
          </div>
        </div>
      </dialog>
    </section>
  )
}

function Contact() {
  return (
    <>
      <section className="quote-section" aria-label="Our philosophy">
        <div className="shell">
          <span className="quote-mark" aria-hidden="true">“</span>
          <blockquote>It’s not about changing who you are.<br /> It’s about letting your confidence shine.</blockquote>
        </div>
      </section>
      <section className="appointment-banner" aria-labelledby="appointment-title">
        <div className="shell appointment-inner">
          <div>
            <p className="eyebrow">Appointments</p>
            <h2 id="appointment-title">Let’s Create a Look You’ll Love.</h2>
            <p>Tell us about your occasion, your preferred style and your date. We'll help you explore the right service for your special moment.</p>
          </div>
          <WhatsAppLink>Book on WhatsApp</WhatsAppLink>
        </div>
      </section>
      <section className="shell contact section-space" id="contact" aria-labelledby="contact-title">
        <div className="contact-copy">
          <p className="eyebrow">Find us in Rath</p>
          <h2 id="contact-title">Visit the Studio</h2>
          <h3>Gungun Makeover Studio</h3>
          <address>
            <div className="contact-row"><MapPin size={22} aria-hidden="true" /><p>{studio.address.map((line) => <span key={line}>{line}</span>)}</p></div>
            <div className="contact-row"><Phone size={21} aria-hidden="true" /><a href={studio.telephone}>{studio.phone}</a></div>
            <div className="contact-row"><Instagram size={21} aria-hidden="true" /><InstagramLink>{studio.instagramHandle}</InstagramLink></div>
          </address>
          <div className="contact-actions">
            <a className="button button-outline" href={directions} target="_blank" rel="noopener noreferrer"><MapPin size={18} /> Get Directions</a>
            <WhatsAppLink className="text-link">Chat on WhatsApp</WhatsAppLink>
          </div>
        </div>
        <AppointmentForm />
      </section>
    </>
  )
}

function InstagramSection() {
  return (
    <section className="instagram-section section-space" id="instagram" aria-labelledby="instagram-title">
      <div className="shell">
        <div className="section-heading">
          <InstagramLink className="instagram-handle">
            <Instagram size={20} aria-hidden="true" />
            {studio.instagramHandle}
          </InstagramLink>
          <h2 id="instagram-title">Follow Our Beauty Journey</h2>
          <p>Discover beautiful transformations, bridal looks and a little inspiration for every occasion.</p>
        </div>
        <div className="instagram-grid">
          {instagramGallery.map(({ image, postUrl }) => (
            <InstagramLink className="instagram-tile" key={image.file} postUrl={postUrl} label={`${image.alt}. View Gungun Makeover Studio on Instagram.`}>
              <Photo image={image} sizes="(max-width: 700px) 46vw, 25vw" />
              <span className="instagram-tile-icon"><Instagram size={17} aria-hidden="true" /></span>
            </InstagramLink>
          ))}
        </div>
        <div className="instagram-actions">
          <p className="photo-note">Sample photography for inspiration.</p>
          <InstagramLink className="button button-primary"><Instagram size={18} aria-hidden="true" /> Follow Us on Instagram</InstagramLink>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const year = new Intl.DateTimeFormat('en-IN', { year: 'numeric', timeZone: 'Asia/Kolkata' }).format()
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div><Brand /><p>Makeup that feels completely yours.</p></div>
          <div>
            <h2>Explore</h2>
            <nav aria-label="Footer navigation">{navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          </div>
          <div>
            <h2>Contact</h2>
            <address>{studio.address.map((line) => <span key={line}>{line}</span>)}<a href={studio.telephone}>{studio.phone}</a></address>
            <InstagramLink className="footer-social"><Instagram size={18} aria-hidden="true" /> {studio.instagramHandle}</InstagramLink>
          </div>
        </div>
        <p className="copyright">© {year} Gungun Makeover Studio</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <InstagramSection />
        <Contact />
      </main>
      <Footer />
      <WhatsAppLink className="floating-whatsapp" label="Chat with Gungun Makeover Studio on WhatsApp" />
    </>
  )
}
