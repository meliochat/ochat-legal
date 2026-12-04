import { ArrowUpRight, ArrowDown, MapPin, CalendarCheck } from 'lucide-react'
import Button from '../../components/ui/Button/Button'
import heroImage from '../../assets/images/yanina-hero.webp'
import { professional } from '../../data/professional'
import heroSmall from '../../assets/images/yanina-hero-480.webp'
import heroMedium from '../../assets/images/yanina-hero-960.webp'
import styles from './Hero.module.css'

function Hero() {
    function handleAppointment() {
        document.getElementById('contacto')?.scrollIntoView()
    }

    function handleServices() {
        document.getElementById('servicios')?.scrollIntoView()
    }

    return (
        <section id="hero" className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.container}>
                <div className={styles.content}>
                    <span className={styles.eyebrow}>
                    Estudio Jurídico · Corrientes
                    </span>

                    <h1 id="hero-title" className={`${styles.title} animate-up`}>
                    Derechos que merecen ser{' '}
                    <em>escuchados.</em>
                    </h1>

                    <p className={`${styles.description} animate-up delay-100`}>
                    Asesoramiento jurídico y previsional.
                    Te acompaño a comprender tus derechos
                    y dar el siguiente paso con claridad
                    y confianza.
                    </p>

                    <div className={`${styles.actions} animate-up delay-200`}>
                        <Button
                            theme="dark"
                            onClick={handleAppointment}
                        >
                            Solicitar un turno
                            <ArrowUpRight size={20} aria-hidden="true" />
                        </Button>

                        <Button
                            variant="secondary"
                            theme="dark"
                            onClick={handleServices}
                        >
                            Encontrar orientación
                            <ArrowDown size={20} aria-hidden="true" />
                        </Button>
                    </div>
                </div>
                <div className={styles.visual}>
                    <div className={styles.imageFrame}>
                        <img
                            src={heroImage}
                            srcSet={`
                                ${heroSmall} 480w,
                                ${heroMedium} 960w,
                                ${heroImage} 1370w
                            `}
                            sizes="
                                (max-width: 30rem) calc(100vw - 2rem),
                                (max-width: 48rem) min(calc(100vw - 3rem), 30rem),
                                (max-width: 64rem) calc((100vw - 6rem) * 0.4),
                                (max-width: 80rem) calc((100vw - 8rem) * 0.4),
                                28.8rem
                            "
                            alt="Retrato profesional de Yanina Ochat, abogada"
                            width={1370}
                            height={1674}
                            fetchPriority="high"
                        />
                    </div>
                    <div className={styles.imageCaption}>
                        <span className={styles.professionalName}>
                            {professional.name}
                        </span>

                        <span className={styles.professionalRole}>
                            {professional.profession}
                        </span>
                        </div>
                </div>

                <div className={`${styles.info} animate-fade delay-300`}>
                    <div className={styles.infoItem}>
                        <MapPin size={21} aria-hidden="true" />
                        <span>Corrientes, Argentina</span>
                    </div>

                    <div className={styles.infoItem}>
                        <CalendarCheck size={21} aria-hidden="true" />
                        <span>Atención con turno previo</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
