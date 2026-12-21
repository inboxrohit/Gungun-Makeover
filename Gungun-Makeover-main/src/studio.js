export const studio = {
  name: 'Gungun Makeover Studio',
  phone: '+91 7398469764',
  telephone: 'tel:+917398469764',
  whatsapp: 'https://wa.me/917398469764',
  instagram: 'https://www.instagram.com/gungun_makeoverstudio/',
  instagramDm: 'https://ig.me/m/gungun_makeoverstudio',
  instagramHandle: '@gungun_makeoverstudio',
  address: ['Chanda Rani Palace Ke Samne,', 'Rath Kurra Road,', 'Rath, Uttar Pradesh, India.'],
}

// Enquiry preferences only. Confirm studio hours before treating these as bookable slots.
export const appointmentTimes = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM',
  '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM',
]

const mapAddress = 'Chanda Rani Palace, Rath Kurra Road, Rath, Uttar Pradesh, India'
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapAddress)}`

export const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Services', 'services'], ['Gallery', 'gallery'], ['Contact', 'contact'],
]

export const images = {
  hero: { file: 'hero', alt: 'Indian bride in a pink lehenga with ornate jewellery beneath an arch', position: '50% 37%', width: 1440 },
  artist: { file: 'artist', alt: 'Makeup artist applying makeup to an Indian bride in window light', position: '50% 42%' },
  bridal: { file: 'bridal', alt: 'Indian bride in a red lehenga with gold jewellery and defined eye makeup', position: '50% 30%' },
  engagement: { file: 'engagement', alt: 'Woman in a pink lehenga with soft makeup and a jewelled necklace', position: '50% 33%' },
  reception: { file: 'reception', alt: 'Bride in a maroon lehenga with layered jewellery and deep rose lipstick', position: '50% 32%' },
  party: { file: 'party', alt: 'Woman with smoky eyes, a red bindi and a peach embroidered outfit', position: '50% 34%' },
  hd: { file: 'hd', alt: 'Close-up of an Indian bridal look with smoky eyes and green bridal jewellery', position: '50% 37%' },
  airbrush: { file: 'airbrush', alt: 'Close-up of a smooth makeup finish with a bindi, defined eyes and rose lipstick', position: '50% 42%' },
  hair: { file: 'hair', alt: 'Indian bridal bun decorated with jasmine flowers and gold hair jewellery', position: '50% 42%' },
  saree: { file: 'saree', alt: 'Woman displaying the drape of a blush pink saree', position: '50% 43%' },
  prebridal: { file: 'prebridal', alt: 'Makeup artist brushing eye makeup onto an Indian bride', position: '50% 37%' },
  beauty: { file: 'beauty', alt: 'Indian woman with peach-toned eye makeup, pink lipstick and a small bindi', position: '50% 37%' },
  galleryBridal: { file: 'gallery-bridal', alt: 'Indian bride looking down beneath an embroidered crimson veil', position: '50% 38%' },
}

export const services = [
  ['Bridal Makeup', 'A wedding-day look tailored to your features, outfit and ceremony.', 'bridal'],
  ['Engagement Makeup', 'Soft definition and a fresh finish for your ring ceremony.', 'engagement'],
  ['Reception Makeup', 'A polished evening look for your celebration and portraits.', 'reception'],
  ['Party Makeup', 'From subtle glow to statement eyes for your next celebration.', 'party'],
  ['HD Makeup', 'A finely finished look for close-up photos and video.', 'hd'],
  ['Airbrush Makeup', 'An evenly applied, lightweight base with a smooth finish.', 'airbrush'],
  ['Hairstyling', 'Classic buns, soft waves and updos matched to your outfit.', 'hair'],
  ['Saree Draping', 'Neat pleats and a secure drape styled for your saree and occasion.', 'saree'],
  ['Pre-bridal Services', 'Beauty preparations to discuss ahead of your wedding day.', 'prebridal'],
  ['Beauty Services', 'Beauty care and finishing touches for everyday and special occasions.', 'beauty'],
].map(([name, description, image]) => ({ name, description, image: images[image] }))

// Replace these references with studio photography and update the gallery notice when ready.
export const gallery = [
  { image: images.galleryBridal, title: 'Bridal portrait' },
  { image: images.engagement, title: 'Occasion makeup' },
  { image: images.prebridal, title: 'Makeup artistry' },
]

// These photos illustrate the studio's services and currently link to its profile.
export const instagramGallery = [
  { image: images.bridal },
  { image: images.engagement },
  { image: images.hair },
  { image: images.saree },
]

export function whatsappUrl(message) {
  return message ? `${studio.whatsapp}?text=${encodeURIComponent(message)}` : studio.whatsapp
}

export function formatAppointmentDate(date) {
  return date.split('-').reverse().join('-')
}

export function appointmentMessage({ firstName, lastName, service, date, time, details }) {
  return [
    'Hello Gungun Makeover Studio!',
    '',
    'I would like to enquire about an appointment.',
    '',
    'Customer Details:',
    `First Name: ${firstName}`,
    `Last Name: ${lastName}`,
    '',
    'Appointment Details:',
    `Makeup Service: ${service}`,
    `Event Date: ${date ? formatAppointmentDate(date) : 'Not provided'}`,
    `Preferred Appointment Time: ${time}`,
    '',
    'Additional Details:',
    details || 'No additional details provided.',
    '',
    'Please let me know about availability and appointment confirmation.',
    '',
    'Thank you!',
  ].join('\n')
}
