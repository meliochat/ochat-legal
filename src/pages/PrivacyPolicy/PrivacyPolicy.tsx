import { ArrowLeft } from 'lucide-react'
import Logo from '../../components/ui/Logo/Logo'
import Accessibility from '../../components/ui/Accessibility/Accessibility'
import { contact } from '../../data/contact'
import { professional } from '../../data/professional'
import styles from './PrivacyPolicy.module.css'

function PrivacyPolicy() {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerContainer}>
                    <a
                        href="/"
                        className={styles.brand}
                        aria-label={`${professional.name} - Volver al inicio`}
                    >
                        <Logo />
                    </a>

                    <Accessibility />
                </div>
            </header>

            <main className={styles.main}>
                <article className={styles.document}>
                    <a href="/" className={styles.backLink}>
                        <ArrowLeft size={20} aria-hidden="true" />
                        Volver al inicio
                    </a>

                    <div className={styles.heading}>
                        <span className={styles.eyebrow}>
                            Información legal
                        </span>

                        <h1 className={styles.title}>
                            Política de <em>privacidad.</em>
                        </h1>

                        <p className={styles.introduction}>
                            El respeto por tu privacidad y la protección
                            de tus datos personales forman parte de
                            nuestro compromiso profesional.
                        </p>
                    </div>

                    <div className={styles.content}>
                        <section className={styles.section}>
                            <h2>1. Responsable del tratamiento</h2>

                            <p>
                                La responsable del tratamiento de los
                                datos personales vinculados con las
                                consultas recibidas es {professional.name},
                                abogada, con domicilio profesional en
                                {' '}{contact.address}.
                            </p>

                            <p>
                                Correo electrónico de contacto:{' '}
                                <a href={`mailto:${contact.email}`}>
                                    {contact.email}
                                </a>.
                            </p>
                        </section>

                        <section className={styles.section}>
                            <h2>2. Información que podemos recibir</h2>

                            <p>
                                Este sitio web tiene una finalidad
                                informativa y no requiere la creación
                                de una cuenta ni el registro de usuarios.
                            </p>

                            <p>
                                Cuando una persona se comunica
                                voluntariamente con el estudio, podemos
                                recibir su nombre, información de contacto,
                                motivo de consulta y otros datos que
                                decida proporcionar.
                            </p>

                            <aside className={styles.notice}>
                                <p>
                                    Recomendamos no enviar documentación
                                    personal, información médica ni otros
                                    datos sensibles durante el contacto
                                    inicial, salvo indicación expresa
                                    de la profesional.
                                </p>
                            </aside>
                        </section>

                        <section className={styles.section}>
                            <h2>3. Finalidad del tratamiento</h2>

                            <p>
                                La información recibida podrá utilizarse
                                para:
                            </p>

                            <ul>
                                <li>Responder consultas.</li>
                                <li>Coordinar turnos y comunicaciones.</li>
                                <li>
                                    Evaluar solicitudes de asesoramiento
                                    jurídico.
                                </li>
                                <li>
                                    Gestionar la atención profesional
                                    cuando corresponda.
                                </li>
                                <li>
                                    Cumplir las obligaciones legales
                                    y profesionales aplicables.
                                </li>
                            </ul>
                        </section>

                        <section className={styles.section}>
                            <h2>4. Confidencialidad y seguridad</h2>

                            <p>
                                El tratamiento de la información se
                                realizará respetando las obligaciones de
                                confidencialidad y secreto profesional
                                que correspondan, así como la normativa
                                aplicable en materia de protección de
                                datos personales.
                            </p>

                            <p>
                                Se adoptarán medidas técnicas y
                                organizativas adecuadas para proteger
                                la información contra accesos no
                                autorizados, pérdidas o usos indebidos.
                            </p>
                        </section>

                        <section className={styles.section}>
                            <h2>5. Conservación de la información</h2>

                            <p>
                                Los datos personales serán conservados
                                durante el tiempo necesario para cumplir
                                las finalidades para las cuales fueron
                                obtenidos y las obligaciones legales
                                o profesionales aplicables.
                            </p>
                        </section>

                        <section className={styles.section}>
                            <h2>6. Servicios de terceros</h2>

                            <p>
                                El sitio incorpora contenido de Google
                                Maps y enlaces hacia servicios externos,
                                como WhatsApp e Instagram.
                            </p>

                            <p>
                                Estos servicios pueden tratar información
                                conforme a sus propias políticas de
                                privacidad, incluso mediante
                                infraestructura ubicada fuera de Argentina.
                            </p>

                            <p>
                                El sitio utiliza los servicios de Cloudflare
                                para su alojamiento, distribución de contenido,
                                rendimiento y seguridad. Este proveedor puede
                                procesar información técnica, como direcciones IP,
                                solicitudes de conexión y registros de red,
                                necesarios para la prestación de dichos servicios.
                            </p>

                            <p>
                                Asimismo, utilizamos Cloudflare Web Analytics
                                para obtener estadísticas de visitas y rendimiento
                                del sitio, con la finalidad de mejorar la experiencia
                                de navegación y la accesibilidad.
                            </p>

                            <p>
                                Según la documentación del proveedor, esta
                                herramienta de análisis no utiliza cookies ni
                                técnicas de identificación individual mediante
                                huellas digitales del navegador con fines
                                estadísticos.
                            </p>


                            <ul>
                                <li>
                                    <a href="https://policies.google.com/privacy?hl=es">
                                        Política de privacidad de Google
                                    </a>
                                </li>

                                <li>
                                    <a href="https://www.whatsapp.com/legal/privacy-policy">
                                        Política de privacidad de WhatsApp
                                    </a>
                                </li>

                                <li>
                                    <a href="https://privacycenter.instagram.com/policy/">
                                        Política de privacidad de Instagram
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.cloudflare.com/privacypolicy/">
                                        Política de privacidad de Cloudflare
                                    </a>
                                </li>
                            </ul>
                        </section>

                        <section className={styles.section}>
                            <h2>7. Almacenamiento local y cookies</h2>

                            <p>
                                El sitio utiliza almacenamiento local
                                del navegador para recordar la preferencia
                                de tamaño del texto seleccionada
                                por el visitante.
                            </p>

                            <p>
                                Esta funcionalidad tiene una finalidad
                                de accesibilidad y no requiere identificar
                                personalmente al usuario.
                            </p>

                            <p>
                                Los servicios externos incorporados
                                al sitio pueden utilizar cookies u otras
                                tecnologías de almacenamiento conforme
                                a sus respectivas políticas.
                            </p>

                            <p>
                                Cloudflare Web Analytics no utiliza cookies
                                ni almacenamiento local para recopilar
                                métricas de navegación.
                            </p>
                        </section>

                        <section className={styles.section}>
                            <h2>8. Derechos de los titulares</h2>

                            <p>
                                De conformidad con la Ley 25.326 de
                                Protección de Datos Personales, los
                                titulares podrán ejercer sus derechos
                                de acceso, rectificación, actualización
                                y supresión de sus datos, cuando
                                corresponda.
                            </p>

                            <p>
                                Las solicitudes podrán dirigirse al
                                correo electrónico indicado en esta
                                política.
                            </p>

                            <p>
                                La Agencia de Acceso a la Información
                                Pública es la autoridad de control en
                                materia de protección de datos personales
                                en Argentina.
                            </p>

                            <a href="https://www.argentina.gob.ar/aaip">
                                Agencia de Acceso a la Información Pública
                            </a>
                        </section>

                        <section className={styles.section}>
                            <h2>9. Modificaciones</h2>

                            <p>
                                Esta política podrá actualizarse cuando
                                se produzcan cambios en las funcionalidades
                                del sitio, los servicios utilizados o la
                                normativa aplicable.
                            </p>

                            <p>
                                La versión vigente estará disponible
                                mediante el enlace de política de
                                privacidad del sitio web.
                            </p>

                            <p>
                                <strong>Última actualización:</strong>{' '}
                                <time dateTime="2026-12-04">
                                    4 de diciembre de 2026
                                </time>.
                            </p>
                        </section>
                    </div>

                    <a href="/" className={styles.backLink}>
                        <ArrowLeft size={20} aria-hidden="true" />
                        Volver al inicio
                    </a>
                </article>
            </main>

            <footer className={styles.footer}>
                <p>
                    © {new Date().getFullYear()} {professional.name}
                    {' '}— Estudio Jurídico.
                </p>
            </footer>
        </>
    )
}

export default PrivacyPolicy
