import { useEffect } from 'react'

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
        return
        }

        const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible')

                observer.unobserve(entry.target)
            }
            })
        },
        {
            threshold: 0.1,
        }
        )

        elements.forEach((element) => {
        observer.observe(element)
        })

        return () => {
        observer.disconnect()
        }
    }, [])
}
