import { useRef, useState } from 'react'
import { Accessibility as AccessibilityIcon, X } from 'lucide-react'

import { useFontSize } from '../../../hooks/useFontSize'

import styles from './Accessibility.module.css'

function Accessibility() {
    const [isOpen, setIsOpen] = useState(false)
    const triggerRef = useRef<HTMLButtonElement>(null)

    const {
        fontSize,
        increase,
        decrease,
        reset,
        canIncrease,
        canDecrease,
    } = useFontSize()

    function closePanel() {
        setIsOpen(false)
        triggerRef.current?.focus()
    }

    return (
        <div
        className={styles.wrapper}
        onKeyDown={(event) => {
            if (event.key === 'Escape' && isOpen) {
            closePanel()
            }
        }}
        >
        <button
            ref={triggerRef}
            type="button"
            className={styles.trigger}
            onClick={() => setIsOpen((previous) => !previous)}
            aria-expanded={isOpen}
            aria-controls="accessibility-panel"
        >
            <AccessibilityIcon size={21} aria-hidden="true" />
            <span>Accesibilidad</span>
        </button>

        <div
            id="accessibility-panel"
            className={styles.panel}
            hidden={!isOpen}
            role="region"
            aria-labelledby="accessibility-title"
        >
            <div className={styles.header}>
            <h2 id="accessibility-title">
                Tamaño del texto
            </h2>

            <button
                type="button"
                className={styles.close}
                onClick={closePanel}
                aria-label="Cerrar accesibilidad"
            >
                <X size={20} aria-hidden="true" />
            </button>
            </div>

            <div className={styles.controls}>
            <button
                type="button"
                onClick={decrease}
                disabled={!canDecrease}
                aria-label="Reducir tamaño del texto"
            >
                A−
            </button>

            <output
                className={styles.percentage}
                aria-live="polite"
            >
                {fontSize}%
            </output>

            <button
                type="button"
                onClick={increase}
                disabled={!canIncrease}
                aria-label="Aumentar tamaño del texto"
            >
                A+
            </button>
            </div>

            <p className={styles.description}>
            Reducir o aumentar el tamaño del texto.
            </p>

            <button
            type="button"
            className={styles.reset}
            onClick={reset}
            >
            Restablecer tamaño
            </button>
        </div>
        </div>
    )
}

export default Accessibility
