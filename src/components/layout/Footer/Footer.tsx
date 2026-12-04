import { ArrowUp, MessageCircle, Mail } from 'lucide-react'
import Logo from '../../ui/Logo/Logo'
import InstagramIcon from '../../../assets/icons/InstagramIcon'
import { contact } from '../../../data/contact'
import { navigation } from '../../../data/navigation'
import { professional } from '../../../data/professional'
import { newTabNotice } from '../../ui/NewTabNotice/NewTabNotice'
import styles from './Footer.module.css'

function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Logo y redes sociales */}
                <div className={styles.top}>
                    <a
                        href="#inicio"
                        className={styles.logo}
                        aria-label="Yanina Ochat - Volver al inicio"
                    >
                        <Logo />
                    </a>

                    <div className={styles.socials}>

                        <a
                        href={contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialLink}
                        aria-label={`Instagram del estudio, ${newTabNotice}`}
                        >
                        <InstagramIcon />
                        </a>

                        <a
                        href={contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialLink}
                        aria-label={`Contactar por WhatsApp, ${newTabNotice}`}
                        >
                        <MessageCircle aria-hidden="true" />
                        </a>

                        <a
                        href={`mailto:${contact.email}`}
                        className={styles.socialLink}
                        aria-label="Enviar un correo electrónico"
                        >
                        <Mail aria-hidden="true" />
                        </a>
                    </div>
                </div>

                {/* Navegación */}
                <nav
                className={styles.navigation}
                aria-label="Navegación del pie de página"
                >
                    <ul className={styles.navList}>
                        {navigation.map((item) => (
                        <li key={item.href}>
                            <a
                            href={item.href}
                            className={styles.navLink}
                            >
                            {item.label}
                            </a>
                        </li>
                        ))}
                    </ul>
                </nav>

                {/* Derechos reservados */}
                <div className={styles.bottom}>
                    <div className={styles.copyright}>
                        <a
                            href="/privacidad.html"
                            className={styles.privacyLink}
                        >
                            Política de privacidad
                        </a>
                        <p>
                        © {currentYear} {professional.name}
                        {' — Estudio Jurídico.'}
                        </p>

                        <p>Todos los derechos reservados.</p>
                    </div>

                    <a
                        href="#inicio"
                        className={styles.backToTop}
                        aria-label="Volver al inicio de la página"
                    >
                        <ArrowUp size={24} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
