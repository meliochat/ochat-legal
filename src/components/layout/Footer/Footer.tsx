import { ArrowUp, MessageCircle, Mail } from 'lucide-react'
import Logo from '../../ui/Logo/Logo'
import InstagramIcon from '../../../assets/icons/InstagramIcon'
import { contact } from '../../../data/contact'
import { professional } from '../../../data/professional'
import styles from './Footer.module.css'

const navigation = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Preguntas frecuentes', href: '#preguntas' },
    { label: 'Contacto', href: '#contacto' },
]

function Footer() {
    const currentYear = new Date().getFullYear()

    const whatsappMessage =
        'Hola, quisiera recibir información para solicitar una consulta.'

    const whatsappUrl =
        `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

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
                        aria-label="Instagram del estudio"
                        >
                        <InstagramIcon />
                        </a>

                        <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialLink}
                        aria-label="Contactar por WhatsApp"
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
