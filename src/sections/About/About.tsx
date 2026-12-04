import { HeartHandshake, Scale, MessageCircle, Quote, GraduationCap } from 'lucide-react'
import aboutImage from '../../assets/images/yanina-about.webp'
import { professional } from '../../data/professional'
import styles from './About.module.css'
import aboutSmall from '../../assets/images/yanina-about-480.webp'
import aboutMedium from '../../assets/images/yanina-about-960.webp'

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
        const yearsOfExperience =
        new Date().getFullYear() - professional.experienceStartYear

        const registrations = professional.registrations.filter(
        (registration) =>
            import.meta.env.DEV || registration.confirmed
        )

        return (
        <section
            id="sobre-mi"
            className={styles.section}
            aria-labelledby="about-title"
        >
            <div className={styles.container}>
                {/* Fotografía profesional */}
                <div className={styles.visual} data-reveal>
                    <div className={styles.imageFrame}>
                        <img
                            src={aboutImage}
                            srcSet={`
                                ${aboutSmall} 480w,
                                ${aboutMedium} 960w,
                                ${aboutImage} 1928w
                            `}
                            sizes="
                                auto,
                                (max-width: 30rem) calc(100vw - 2rem),
                                (max-width: 48rem) min(calc(100vw - 3rem), 28rem),
                                (max-width: 80rem) 43vw,
                                32rem
                            "
                            alt="Retrato profesional de Yanina Ochat, abogada"
                            width={1928}
                            height={1782}
                            loading="lazy"
                            decoding="async"
                        />
                    </div>

                    <div className={styles.imageCaption}>
                        <span className={styles.name}>
                            {professional.name}
                        </span>

                        <span className={styles.role}>
                            {professional.profession}
                        </span>
                    </div>
                </div>

                {/* Presentación profesional */}
                <div className={styles.content} data-reveal>
                    <span className={styles.eyebrow}>
                    Sobre mí
                    </span>

                    <h2 id="about-title" className={styles.title}>
                    Detrás de cada consulta hay{' '}
                    <em>una historia.</em>
                    </h2>

                    <p className={styles.paragraph}>
                    Soy {professional.name}, abogada egresada
                    de la {professional.university} en{' '}
                    {professional.graduationYear}, con{' '}
                    {yearsOfExperience} años de trayectoria
                    profesional dedicada al asesoramiento
                    jurídico previsional.
                    </p>

                    <p className={styles.paragraph}>
                    Mi objetivo es acompañarte con claridad,
                    compromiso y una atención personalizada,
                    brindándote orientación para comprender
                    tus derechos y las alternativas disponibles
                    para tu situación.
                    </p>

                    {/* Formación y experiencia */}

                    <div className={styles.credentials}>
                        <div className={styles.credential}>
                            <span className={styles.experienceNumber}>
                            {yearsOfExperience}
                            </span>

                            <span className={styles.credentialLabel}>
                            Años de trayectoria
                            </span>
                        </div>

                        <div className={styles.credential}>
                            <GraduationCap
                            size={32}
                            aria-hidden="true"
                            />

                            <span className={styles.universityName}>
                            {professional.universityAbbreviation}
                            </span>

                            <span className={styles.credentialLabel}>
                            Egresada en {professional.graduationYear}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Matrículas profesionales */}
                <div className={styles.registrations} data-reveal>
                    <h3 className={styles.registrationsTitle}>
                    Matrículas profesionales
                    </h3>

                    {registrations.map((registration) => (
                    <div
                        key={registration.id}
                        className={styles.registration}
                    >
                        <Scale size={24} aria-hidden="true" />

                        <div className={styles.registrationInfo}>
                            <span className={styles.jurisdiction}>
                                {registration.jurisdiction}
                            </span>

                            <span className={styles.registrationNumber}>
                                {registration.number ||
                                'Pendiente de completar'}
                            </span>

                            {!registration.confirmed && (
                                <span className={styles.pending}>
                                Pendiente de confirmación
                                </span>
                            )}
                        </div>
                    </div>
                    ))}
                </div>

                {/* Valores profesionales y contacto */}
                <div className={styles.actions} data-reveal>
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
                </div>

                {/* Frase personal */}
                <blockquote className={styles.quote} data-reveal>
                    <Quote
                    className={styles.quoteIcon}
                    aria-hidden="true"
                    />

                    <p>
                    Cada persona merece comprender sus derechos
                    y sentirse acompañada al momento de tomar
                    decisiones.
                    </p>
                    <cite>{professional.name}</cite>
                </blockquote>
            </div>
        </section>
    )
}

export default About
