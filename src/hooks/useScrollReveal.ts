import { useEffect } from 'react'

function isAlreadyVisible(element: HTMLElement): boolean {
    const rect = element.getBoundingClientRect()

    return (
        rect.bottom > 0 &&
        rect.right > 0 &&
        rect.top < window.innerHeight &&
        rect.left < window.innerWidth
    )
}

function reveal(element: HTMLElement, observer: IntersectionObserver) {
    element.classList.add('reveal-visible')
    element.classList.remove('reveal-pending')
    observer.unobserve(element)
}

export function useScrollReveal() {
    useEffect(() => {
        const elements = document.querySelectorAll<HTMLElement>(
            '[data-reveal]'
        )

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        if (
            prefersReducedMotion ||
            !('IntersectionObserver' in window)
        ) {
            elements.forEach((element) => {
                element.classList.remove('reveal-pending')
            })
            return
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return

                    const element = entry.target

                    if (!(element instanceof HTMLElement)) return

                    reveal(element, observer)
                })
            },
            {
                threshold: 0.1,
            }
        )

        elements.forEach((element) => {
            /* Lo que ya se ve no se anima ni se oculta. */
            element.classList.remove('reveal-pending')

            if (isAlreadyVisible(element)) return

            observer.observe(element)
        })

        function handleFocusIn(event: FocusEvent) {
            const target = event.target

            if (!(target instanceof Node)) return

            const container = target instanceof HTMLElement
                ? target.closest<HTMLElement>('[data-reveal]')
                : target.parentElement?.closest<HTMLElement>('[data-reveal]')

            if (!container || container.classList.contains('reveal-visible')) {
                return
            }

            reveal(container, observer)
        }

        document.addEventListener('focusin', handleFocusIn)

        return () => {
            observer.disconnect()
            document.removeEventListener('focusin', handleFocusIn)
            elements.forEach((element) => {
                element.classList.remove('reveal-pending')
            })
        }
    }, [])
}
