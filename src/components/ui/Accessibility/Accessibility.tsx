import { useEffect, useRef, useState } from 'react'
import { Type, X } from 'lucide-react'

import { useFontSize } from '../../../hooks/useFontSize'

import styles from './Accessibility.module.css'

function Accessibility() {
    const [isOpen, setIsOpen] = useState(false)
    const triggerRef = useRef<HTMLButtonElement>(null)
    const wrapperRef = useRef<HTMLDivElement>(null)
    const panelRef = useRef<HTMLDivElement>(null)

    const {
        fontSize,
        increase,
        decrease,
        reset,
        canIncrease,
        canDecrease,
    } = useFontSize()

    function closePanel(restoreFocus: boolean) {
        setIsOpen(false)

        if (restoreFocus) {
            triggerRef.current?.focus()
        }
    }

    useEffect(() => {
        if (!isOpen) return

        panelRef.current?.focus()

        function handlePointerDown(event: PointerEvent) {
            const target = event.target

            if (!(target instanceof Node)) return

            if (wrapperRef.current?.contains(target)) return

            setIsOpen(false)
        }

        document.addEventListener('pointerdown', handlePointerDown)

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown)
        }
    }, [isOpen])

    return (
        <div
            ref={wrapperRef}
            className={styles.wrapper}
            onKeyDown={(event) => {
                if (event.key === 'Escape' && isOpen) {
                    event.stopPropagation()
                    closePanel(true)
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
                <Type size={20} aria-hidden="true" />
                <span>Tamaño del texto</span>
            </button>

            <div
                ref={panelRef}
                id="accessibility-panel"
                className={styles.panel}
                hidden={!isOpen}
                role="group"
                tabIndex={-1}
                aria-labelledby="accessibility-title"
            >
                <div className={styles.header}>
                    <p id="accessibility-title" className={styles.panelTitle}>
                        Tamaño del texto
                    </p>

                    <button
                        type="button"
                        className={styles.close}
                        onClick={() => closePanel(true)}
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
