export const site = {
  name: 'VRK Solutions',
  origin: 'https://vrksolutions.in',
  phone: '+919398845947',
  email: 'info@vrksolutions.in',
  location: 'Kakinada, Andhra Pradesh, India',
  tagline: 'Transforming Ideas into Digital Reality.',
  motto: 'Empowering Businesses Through Technology.',
}
export const phoneLabel = site.phone.replace('+91', '+91 ')
export const general =
  'Hello VRK Solutions,\n\nI am interested in discussing a project with your team.\n\nPlease share more information about your services.'
export const whatsapp = (message = general) =>
  'https://wa.me/' + site.phone.slice(1) + '?text=' + encodeURIComponent(message)
export const nav = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Industries', '/industries'],
  ['Technologies', '/technologies'],
  ['Contact', '/contact'],
] as const
