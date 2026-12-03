import { HeartHandshake, Scale, MessageCircle, ArrowUpRight,Quote } from 'lucide-react'

import aboutImage from '../../assets/images/yanina-about.jpeg'
import Button from '../../components/ui/Button/Button'
import styles from './About.module.css'

const values = [
    {
        icon: HeartHandshake,
        title: 'Atención personalizada',
    },
    {
        icon: Scale,
        title: 'Compromiso con tus derechos',
    },
    {
        icon: MessageCircle,
        title: 'Comunicación clara',
    },
]

function About() {
    function handleContact() {
        document.getElementById('contacto')?.scrollIntoView()
    }

    return (
        <section
            id="sobre-mi"
            className={styles.section}
            aria-labelledby="about-title"
        >
            <div className={styles.container}>

            <div className={styles.visual}>
                <div className={styles.imageFrame}>
                <img
                    src={aboutImage}
                    alt="Retrato de Yanina Ochat, abogada"
                    loading="lazy"
                    decoding="async"
                />
                </div>

                <div className={styles.imageCaption}>
                <span className={styles.name}>
                    Yanina Ochat
                </span>

                <span className={styles.role}>
                    Abogada
                </span>
                </div>
            </div>

            <div className={styles.content}>
                <span className={styles.eyebrow}>
                Sobre mí
                </span>

                <h2 id="about-title" className={styles.title}>
                Detrás de cada consulta hay{' '}
                <em>una historia.</em>
                </h2>

                <p className={styles.paragraph}>
                Soy Yanina Ochat, abogada dedicada al
                asesoramiento jurídico y previsional.
                </p>

                <p className={styles.paragraph}>
                Mi objetivo es acompañarte con claridad,
                compromiso y una atención personalizada,
                brindándote orientación para comprender
                tus derechos y las alternativas disponibles
                para tu situación.
                </p>

                <div className={styles.values}>
                {values.map((value) => {
                    const Icon = value.icon

                    return (
                    <div
                        key={value.title}
                        className={styles.value}
                    >
                        <Icon size={24} aria-hidden="true" />

                        <span>{value.title}</span>
                    </div>
                    )
                })}
                </div>

                <Button onClick={handleContact}>
                Conversemos
                <ArrowUpRight size={18} aria-hidden="true" />
                </Button>
            </div>

            <blockquote className={styles.quote}>
                <Quote
                className={styles.quoteIcon}
                aria-hidden="true"
                />

                <p>
                Cada persona merece comprender sus derechos
                y sentirse acompañada al momento de tomar
                decisiones.
                </p>

                <cite>Yanina Ochat</cite>
            </blockquote>

            </div>
        </section>
    )
}

export default About
