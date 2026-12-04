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
            number: 'N.º 8145',
            confirmed: true,
        },
        {
            id: 'chaco',
            jurisdiction: 'Chaco',
            number: 'N.º 5109',
            confirmed: true,
        },
        {
            id: 'federal',
            jurisdiction: 'Federal — S.C.J.N.',
            number: 'Tomo 116 · Folio 429',
            confirmed: true,
        },
    ],
}
