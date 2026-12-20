import { t } from '../i18n.ts'
export const business = {
  name: 'Rutik Yadav Electrician',
  owner: 'Rutik Yadav',
  phone: '7666921571',      // 10 digits; '' hides call buttons
  whatsapp: '7666921571',   // 10 digits; '' hides WhatsApp
  hours: { opens: '08:00', closes: '20:00', label: '8:00 AM – 8:00 PM' },
  areas: ['Pisoli, Pune - 411060'],
  city: 'Pune', region: 'Maharashtra',
  siteUrl: 'https://rutikyadav-electrician.pages.dev',   // e.g. 'https://your-site.vercel.app' (no trailing slash)
  googleUrl: 'https://maps.app.goo.gl/W3feEgf6NjN1ziTz8', // Google Business Profile link
  heroImage: '/images/electrician.jpg',
  boardImage: '/images/wiring-board.jpg',
  // Pexels stock photos; '' or [] hides them
  safetyImage: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&w=900',
  // Service banners live in public/images/services/<icon>.webp (one per service icon key)
  // Delete any line you are not qualified or authorised to provide.
  services: [
    { icon: 'cable', title: 'Wiring and rewiring', text: 'New points and replacement of old or damaged wiring.' },
    { icon: 'plug', title: 'Switch and socket repair', text: 'Loose, burnt or dead switches and sockets fixed or replaced.' },
    { icon: 'fan', title: 'Ceiling fan installation and repair', text: 'Fitting, regulator issues, noise and slow speed.' },
    { icon: 'bulb', title: 'LED and lighting installation', text: 'Tube lights, panels, bulbs and decorative fittings.' },
    { icon: 'search', title: 'Electrical fault finding', text: 'Tracing the cause of power cuts, sparks and short circuits.' },
    { icon: 'shield', title: 'MCB and fuse troubleshooting', text: 'Checking why an MCB trips or a fuse keeps blowing.' },
    { icon: 'wrench', title: 'Electrical maintenance', text: 'Routine checks for homes, shops and offices.' },
    { icon: 'bell', title: 'Doorbell installation', text: 'Wired and wireless doorbells fitted or repaired.' },
    { icon: 'home', title: 'General household repairs', text: 'Small electrical jobs around the house.' },
  ],
}

export type Enquiry = Partial<Record<'name' | 'phone' | 'locality' | 'service' | 'problem' | 'when' | 'property', string>>

export const enquiryMessage = (v: Enquiry = {}) => {
  const line = (label: string, value?: string) => `• ${t(label)}:${value ? ` ${value}` : ''}`
  return [t('Hello {name},', { name: business.name }), '', t('I need electrical services.'), '',
  line('Name', v.name), ...(v.phone ? [line('Phone', v.phone)] : []), line('Location / Area', v.locality),
  line('Service Required', v.service), line('Electrical Problem', v.problem),
  line('Preferred Date & Time', v.when), line('Property Type (Home/Shop/Office)', v.property), '',
  t('Please confirm your availability and estimated visiting charges.'), '',
  t('I will share photos/videos of the problem if required.'), '', t('Thank you!')].join('\n')
}
