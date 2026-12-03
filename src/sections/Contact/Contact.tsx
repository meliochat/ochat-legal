import { MapPin, Phone, Mail, CalendarCheck, MessageCircle, ArrowUpRight, Navigation, } from 'lucide-react'
import { contact } from '../../data/contact'
import NewTabNotice from '../../components/ui/NewTabNotice/NewTabNotice'
import styles from './Contact.module.css'
import InstagramIcon from '../../assets/icons/InstagramIcon'

function Contact() {
    return (
        <section
            id="contacto"
            className={styles.section}
            aria-labelledby="contact-title"
        >
            <div className={styles.container}>

                {/* Encabezado */}
                <div className={styles.heading} data-reveal>
                    <span className={styles.eyebrow}>
                        Contacto
                    </span>

                    <h2 id="contact-title" className={styles.title}>
                        Hablemos sobre{' '}
                        <em>tu situación.</em>
                    </h2>

                    <p className={styles.description}>
                        El primer paso comienza con una conversación.
                    </p>
                </div>

                <div className={styles.grid}>
                    {/* Información de contacto */}
                    <div className={styles.information} data-reveal>
                        <h3 className={styles.subtitle}>
                            Contactá con el estudio
                        </h3>

                        <div className={styles.contactList}>
                            {/* Ubicación */}
                            <div className={styles.contactItem}>
                                <div className={styles.icon}>
                                    <MapPin aria-hidden="true" />
                                </div>

                                <div className={styles.itemContent}>
                                    <span className={styles.label}>
                                        Ubicación
                                    </span>

                                    <a
                                        href={contact.mapsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.link}
                                    >
                                        {contact.address}
                                        <NewTabNotice />
                                    </a>
                                </div>
                            </div>

                            {/* Teléfono */}
                            <div className={styles.contactItem}>
                                <div className={styles.icon}>
                                    <Phone aria-hidden="true" />
                                </div>

                                <div className={styles.itemContent}>
                                    <span className={styles.label}>
                                        Teléfono
                                    </span>

                                    <a
                                        href={`tel:${contact.phoneNumber}`}
                                        className={styles.link}
                                    >
                                        {contact.phone}
                                    </a>
                                </div>
                            </div>

                            {/* Correo electrónico */}
                            <div className={styles.contactItem}>
                                <div className={styles.icon}>
                                    <Mail aria-hidden="true" />
                                </div>

                                <div className={styles.itemContent}>
                                    <span className={styles.label}>
                                        Correo electrónico
                                    </span>

                                    <a
                                        href={`mailto:${contact.email}`}
                                        className={styles.link}
                                    >
                                        {contact.email}
                                    </a>
                                </div>
                            </div>

                            {/* Modalidad de atención */}
                            <div className={styles.contactItem}>
                                <div className={styles.icon}>
                                    <CalendarCheck aria-hidden="true" />
                                </div>

                                <div className={styles.itemContent}>
                                    <span className={styles.label}>
                                        Atención
                                    </span>

                                    <span className={styles.text}>
                                        {contact.availability}
                                    </span>
                                </div>
                            </div>

                            {/* Instagram */}
                            <div className={styles.contactItem}>
                                <div className={styles.icon}>
                                    <InstagramIcon />
                                </div>

                                <div className={styles.itemContent}>
                                    <span className={styles.label}>
                                        Instagram
                                    </span>

                                    <a
                                        href={contact.instagramUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.link}
                                    >
                                        {contact.instagram}
                                        <NewTabNotice />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* WhatsApp */}
                        <a
                            href={contact.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.whatsappButton}
                        >
                            <MessageCircle
                                size={22}
                                aria-hidden="true"
                            />
                            Contactá por WhatsApp
                            <NewTabNotice />
                            <ArrowUpRight
                                size={18}
                                aria-hidden="true"
                            />
                        </a>
                    </div>

                    {/* Google Maps */}
                    <div className={styles.mapCard}>
                        <div className={styles.mapFrame}>
                            <iframe
                                src={contact.mapsEmbedUrl}
                                title="Ubicación del Estudio Jurídico Yanina Ochat en Google Maps"
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>

                        <div className={styles.mapContent}>
                            <div className={styles.mapHeading}>
                                <h3>Visitá el estudio</h3>
                                <p>Corrientes, Argentina</p>
                            </div>

                            <a
                                href={contact.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.directions}
                            >
                                <Navigation
                                    size={20}
                                    aria-hidden="true"
                                />
                                Cómo llegar
                                <NewTabNotice />
                                <ArrowUpRight
                                    size={18}
                                    aria-hidden="true"
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
