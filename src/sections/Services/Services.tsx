import { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, ChevronDown, X } from 'lucide-react'
import Button from '../../components/ui/Button/Button'
import { services } from '../../data/services'
import styles from './Services.module.css'

function Services() {
    const [selectedId, setSelectedId] = useState<string | null>(null)

    const selectedService = services.find(
        (service) => service.id === selectedId
    )

    const detailRef = useRef<HTMLDivElement>(null)
    const detailHeadingRef = useRef<HTMLHeadingElement>(null)
    const cardRefs = useRef(new Map<string, HTMLButtonElement>())
    const lastSelectedId = useRef<string | null>(null)

    useEffect(() => {
        /* behavior auto evita un desplazamiento animado y respeta movimiento reducido. */
        if (selectedId !== null) {
            detailRef.current?.scrollIntoView({
                block: 'start',
                behavior: 'auto',
            })
            detailHeadingRef.current?.focus({ preventScroll: true })
        } else if (lastSelectedId.current !== null) {
            const card = cardRefs.current.get(lastSelectedId.current)

            if (card && document.activeElement !== card) {
                card.focus({ preventScroll: true })
                card.scrollIntoView({
                    block: 'nearest',
                    behavior: 'auto',
                })
            }
        }

        lastSelectedId.current = selectedId
    }, [selectedId])

    function handleSelect(id: string) {
        setSelectedId((previous) =>
            previous === id ? null : id
        )
    }

    function handleContact() {
        document.getElementById('contacto')?.scrollIntoView()
    }

    return (
        <section
            id="servicios"
            className={styles.section}
            aria-labelledby="services-title"
        >
            <div className={styles.container}>
                <div className={styles.heading} data-reveal>
                    <span className={styles.eyebrow}>
                        Áreas de práctica
                    </span>

                    <h2 id="services-title" className={styles.title}>
                        ¿En qué puedo ayudarte?
                    </h2>

                    <p className={styles.description}>
                        Elegí el motivo de tu consulta para conocer
                        cómo puedo orientarte.
                    </p>
                </div>

                <div className={styles.grid} data-reveal>
                    {services.map((service) => {
                        const Icon = service.icon
                        const isSelected = selectedId === service.id

                        return (
                            <button
                                key={service.id}
                                ref={(element) => {
                                    if (element) {
                                        cardRefs.current.set(service.id, element)
                                    } else {
                                        cardRefs.current.delete(service.id)
                                    }
                                }}
                                type="button"
                                className={`${styles.card} ${
                                    isSelected ? styles.selected : ''
                                }`}
                                aria-pressed={isSelected}
                                onClick={() => handleSelect(service.id)}
                            >
                                <div className={styles.cardTop}>
                                    <Icon
                                        className={styles.serviceIcon}
                                        aria-hidden="true"
                                    />

                                    {isSelected ? (
                                        <ChevronDown
                                            size={22}
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <ArrowUpRight
                                            size={22}
                                            aria-hidden="true"
                                        />
                                    )}
                                </div>

                                <div className={styles.cardContent}>
                                    <span className={styles.cardTitle}>
                                        {service.title}
                                    </span>

                                    <span className={styles.category}>
                                        {service.category}
                                    </span>
                                </div>
                            </button>
                        )
                    })}
                </div>

                {selectedService && (
                    <div
                        ref={detailRef}
                        className={styles.detail}
                        role="region"
                        aria-label="Información del servicio seleccionado"
                    >
                        <div className={styles.detailHeader}>
                            <h3 ref={detailHeadingRef} tabIndex={-1}>
                                {selectedService.category}
                            </h3>

                            <button
                                type="button"
                                className={styles.closeButton}
                                aria-label="Cerrar información del servicio"
                                onClick={() => setSelectedId(null)}
                            >
                                <X size={22} aria-hidden="true" />
                            </button>
                        </div>

                        <p>{selectedService.description}</p>

                        <Button onClick={handleContact}>
                            Solicitar asesoramiento
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </Button>
                    </div>
                )}

                <div
                    className={styles.announcement}
                    role="status"
                >
                    {selectedService
                        ? `${selectedService.category}. ${selectedService.description}`
                        : ''}
                </div>

                <div className={styles.otherConsultation}>
                    <p>¿Tu consulta es diferente?</p>

                    <Button
                        variant="ghost"
                        onClick={handleContact}
                    >
                        Contactá con el estudio
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default Services
