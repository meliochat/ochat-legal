import type { Professional } from '../types/professional.types'

export const professional: Professional = {
    name: 'Yanina Ochat',
    profession: 'Abogada',
    university: 'Universidad Nacional del Nordeste',
    universityAbbreviation: 'UNNE',
    graduationYear: 2006,
    experienceStartYear: 2006,
    practiceArea: 'Asesoramiento jurídico previsional',

    registrations: [
        {
            id: 'corrientes',
            jurisdiction: 'Corrientes',
            number: 'N.º 8141',
            confirmed: true,
        },
        {
            id: 'chaco',
            jurisdiction: 'Chaco',
            number: '',
            confirmed: false,
        },
        {
            id: 'federal',
            jurisdiction: 'Federal',
            number: 'Tomo 116 · Folio 429',
            confirmed: false,
        },
    ],
}
