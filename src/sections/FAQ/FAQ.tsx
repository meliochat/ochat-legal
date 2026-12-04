import { useState } from 'react'
import { Plus, Minus, ArrowDown } from 'lucide-react'
import { faqs } from '../../data/faqs'
import styles from './FAQ.module.css'

function FAQ() {
    const [openId, setOpenId] = useState<string | null>(null)

    function handleToggle(id: string) {
        setOpenId((previous) =>
        previous === id ? null : id
        )
    }

    return (
        <section
        id="preguntas"
        className={styles.section}
        aria-labelledby="faq-title"
        >
            <div className={styles.container}>
                {/* Encabezado */}
                <div className={styles.heading} data-reveal>
                    <span className={styles.eyebrow}>
                        Resolvé tus dudas
                    </span>

                    <h2 id="faq-title" className={styles.title}>
                        Preguntas frecuentes
                    </h2>

                    <p className={styles.description}>
                        Encontrá respuestas a las consultas más
                        habituales antes de dar el siguiente paso.
                    </p>
                </div>

                {/* Preguntas frecuentes */}
                <div className={styles.accordion}>
                    {faqs.map((faq) => {
                        const isOpen = openId === faq.id

                        return (
                        <div
                            key={faq.id}
                            className={`${styles.item} ${
                            isOpen ? styles.itemOpen : ''
                            }`}
                        >
                            <h3 className={styles.questionHeading}>
                                <button
                                    id={`faq-button-${faq.id}`}
                                    type="button"
                                    className={styles.question}
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${faq.id}`}
                                    onClick={() => handleToggle(faq.id)}
                                >
                                    <span>{faq.question}</span>

                                    {isOpen ? (
                                    <Minus
                                        size={24}
                                        aria-hidden="true"
                                    />
                                    ) : (
                                    <Plus
                                        size={24}
                                        aria-hidden="true"
                                    />
                                    )}
                                </button>
                            </h3>
                        <div
                        id={`faq-answer-${faq.id}`}
                        className={styles.answerWrapper}
                        role={isOpen ? 'region' : undefined}
                        aria-labelledby={
                            isOpen ? `faq-button-${faq.id}` : undefined
                        }
                        inert={!isOpen}
                        >
                            <div className={styles.answerInner}>
                                <p className={styles.answer}>
                                {faq.answer}
                                </p>
                            </div>
                        </div>
                    </div>
                    )
                })}
                </div>

                {/* Transición hacia Contacto */}
                <div className={styles.footer} data-reveal>
                    <h3 className={styles.footerTitle}>
                        ¿Todavía tenés dudas?
                    </h3>

                    <p>
                        Cada situación es diferente.
                        Estoy para ayudarte.
                    </p>

                    <a
                        href="#contacto"
                        className={styles.arrowButton}
                        aria-label="Ir a la sección de contacto"
                    >
                        <ArrowDown
                        size={26}
                        aria-hidden="true"
                        />
                    </a>
                </div>
            </div>
        </section>
    )
}

export default FAQ
