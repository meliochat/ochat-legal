import type { ContactInfo } from '../types/contact.types'

const address = 'Cazadores Correntinos 4436, Corrientes, Argentina'
const whatsappNumber = '5493794285613'
const whatsappMessage =
    'Hola, quisiera recibir información para solicitar una consulta.'

export const contact: ContactInfo = {
    address,
    phone: '+54 9 379 428-5613',
    phoneNumber: '+5493794285613',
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
