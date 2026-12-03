const address = 'Cazadores Correntinos 4436, Corrientes, Argentina'

export const contact = {
    address,
    phone: '+54 9 379 474-7051',
    phoneNumber: '+5493794747051',
    whatsappNumber: '5493794747051',
    email: 'dra.yaninaochat@gmail.com',
    instagram: '@yaninaochat',
    instagramUrl: 'https://www.instagram.com/yaninaochat/',
    availability: 'Atención con turno previo',

    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,

    mapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`,
}
