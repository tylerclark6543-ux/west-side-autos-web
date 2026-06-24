import { useState } from 'react'

/* ------------------------------------------------------------------ */
/*  Conversion tracking helpers — logs to console + localStorage       */
/* ------------------------------------------------------------------ */
function trackCall(source) {
  const event = { type: 'click_to_call', source, timestamp: new Date().toISOString() }
  console.log('[Conversion]', event)
  const log = JSON.parse(localStorage.getItem('wsa_conversions') || '[]')
  log.push(event)
  localStorage.setItem('wsa_conversions', JSON.stringify(log))
}

function trackFormSubmit(formData) {
  const event = { type: 'quote_form_submit', data: formData, timestamp: new Date().toISOString() }
  console.log('[Conversion]', event)
  const log = JSON.parse(localStorage.getItem('wsa_conversions') || '[]')
  log.push(event)
  localStorage.setItem('wsa_conversions', JSON.stringify(log))
}

/* ------------------------------------------------------------------ */
/*  Services data                                                      */
/* ------------------------------------------------------------------ */
const services = [
  {
    title: 'Routine Servicing & Oil Changes',
    desc: 'Full service, interim service, or a quick oil change — we keep your car running smoothly and safely.',
    icon: (
      <svg className="w-10 h-10 text-brand-red" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: 'Mechanical Repairs',
    desc: 'Expert brake repairs, clutch replacements, engine diagnostics and repairs. We fix it right the first time.',
    icon: (
      <svg className="w-10 h-10 text-brand-red" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
      </svg>
    ),
  },
  {
    title: 'Diagnostics & MOT Prep',
    desc: 'Fast electronic diagnostics and thorough MOT preparation checks so you pass first time.',
    icon: (
      <svg className="w-10 h-10 text-brand-red" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.75 3 3m0 0 3-3m-3 3v-7.5M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: 'Tyre & Wheel Services',
    desc: 'New tyres, balancing, alignment and puncture repairs — all at fair, transparent prices.',
    icon: (
      <svg className="w-10 h-10 text-brand-red" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3" />
      </svg>
    ),
  },
]

const testimonials = [
  { name: 'Sarah M.', text: 'Finally found a garage I can trust. They told me what needed doing and what could wait — no hard sell. Will be back for every service.', location: 'Halifax' },
  { name: 'James T.', text: 'Clutch replacement done same week. Fair price, great communication. West Side Autos are my go-to mechanic now.', location: 'Sowerby Bridge' },
  { name: 'Lisa K.', text: 'Took my car for an MOT prep check and they saved me a fortune by catching issues early. Honest lads.', location: 'Halifax' },
]

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */
function App() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleFormSubmit = (e) => {
    e.preventDefault()
    trackFormSubmit(form)
    setFormSubmitted(true)
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  const PHONE = "07447 903480"
  const TEL = "tel:+447447903480"
  const ADDRESS = "Unit 5, Atlas Works, Sedburgh Road, Halifax, West Yorkshire, HX3 9HB"

  return (
    <div className="min-h-screen bg-brand-white text-brand-charcoal font-sans">

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-brand-charcoal text-brand-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            <a href="#" className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight">
                West Side <span className="text-brand-red">Autos</span>
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              <a href="#services" className="hover:text-brand-red">Services</a>
              <a href="#about" className="hover:text-brand-red">About</a>
              <a href="#testimonials" className="hover:text-brand-red">Reviews</a>
              <a href="#contact" className="hover:text-brand-red">Contact</a>

              <a href={TEL} onClick={() => trackCall('nav_phone')}
                className="ml-4 inline-flex items-center gap-1.5 bg-brand-red px-4 py-2 rounded-lg font-semibold text-sm">
                {PHONE}
              </a>
            </nav>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              ☰
            </button>

          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-brand-charcoal px-4 pb-4">
            <a href={TEL} onClick={() => trackCall('mobile_nav_phone')}>
              Call {PHONE}
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="pt-16 bg-brand-charcoal text-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold">
            Your Trusted <span className="text-brand-red">Halifax</span> Mechanics
          </h1>

          <a href={TEL} onClick={() => trackCall('hero_phone')}
            className="mt-6 inline-block bg-brand-red px-8 py-3 rounded-xl font-bold">
            Call {PHONE}
          </a>
        </div>
      </section>

      {/* CONTACT SECTION (UPDATED) */}
      <section id="contact" className="py-20 bg-brand-gray">
        <div className="max-w-6xl mx-auto px-4">

          <a href={TEL} onClick={() => trackCall('contact_phone')}>
            {PHONE}
          </a>

          <p className="font-semibold mt-4">
            {ADDRESS}
          </p>

        </div>
      </section>

      {/* FOOTER (UPDATED) */}
      <footer className="bg-brand-charcoal text-white py-12">
        <div className="max-w-6xl mx-auto px-4">

          <p>{ADDRESS}</p>

          <a href={TEL} onClick={() => trackCall('footer_phone')}>
            {PHONE}
          </a>

        </div>
      </footer>

    </div>
  )
}

export default App