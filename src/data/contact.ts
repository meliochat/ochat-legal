import type { ContactInfo } from '../types/contact.types'

const address = 'Cazadores Correntinos 4436, Corrientes, Argentina'
const whatsappNumber = '5493794747051'
const whatsappMessage =
    'Hola, quisiera recibir información para solicitar una consulta.'

export const contact: ContactInfo = {
    address,
    phone: '+54 9 379 474-7051',
    phoneNumber: '+5493794747051',
    whatsappNumber,
    whatsappMessage,
    whatsappUrl:
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
    email: 'dra.yaninaochat@gmail.com',
    instagram: '@yaninaochat',
    instagramUrl: 'https://www.instagram.com/yaninaochat/',
    availability: 'Atención con turno previo',

    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,

    mapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`,
}
