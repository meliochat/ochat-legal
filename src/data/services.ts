import { CalendarCheck, FileText, ClipboardList, Scale, ShieldCheck, BriefcaseBusiness } from 'lucide-react'

import type { Service } from '../types/service.types'

export const services: Service[] = [
    {
        id: 'jubilaciones',
        title: 'Quiero jubilarme',
        category: 'Jubilaciones',
        description:
            'Recibí asesoramiento sobre los requisitos, aportes y alternativas para iniciar tu trámite jubilatorio.',
        icon: CalendarCheck,
    },
    {
        id: 'pensiones',
        title: 'Necesito tramitar una pensión',
        category: 'Pensiones',
        description:
            'Te acompaño a conocer los requisitos y los pasos necesarios para solicitar una pensión.',
        icon: FileText,
    },
    {
        id: 'moratorias',
        title: 'Me faltan años de aportes',
        category: 'Moratorias',
        description:
            'Evaluamos tu situación previsional y las alternativas disponibles según la normativa vigente.',
        icon: ClipboardList,
    },
    {
        id: 'reajustes',
        title: 'Quiero revisar mi jubilación',
        category: 'Reajustes',
        description:
            'Asesoramiento sobre tu haber jubilatorio y la posibilidad de realizar reclamos o reajustes.',
        icon: Scale,
    },
    {
        id: 'amparos',
        title: 'Necesito presentar un amparo',
        category: 'Amparos',
        description:
            'Evaluación jurídica personalizada para determinar las alternativas de protección de tus derechos.',
        icon: ShieldCheck,
    },
    {
        id: 'laboral',
        title: 'Tengo un problema laboral',
        category: 'Indemnizaciones laborales',
        description:
            'Asesoramiento sobre indemnizaciones y derechos laborales, de acuerdo con las circunstancias de tu caso.',
        icon: BriefcaseBusiness,
    },
]
