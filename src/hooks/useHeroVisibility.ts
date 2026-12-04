import { useEffect, useState } from 'react'

export function useHeroVisibility() {
    const [hasPassedHero, setHasPassedHero] = useState(false)

    useEffect(() => {
        const hero = document.getElementById('hero')
        const header = document.getElementById('site-header')

        if (!hero || !header) return

        const heroElement = hero
        const headerElement = header
        let frame = 0

        function updateVisibility() {
            frame = 0

            const heroBottom = heroElement.getBoundingClientRect().bottom
            const headerBottom = headerElement.getBoundingClientRect().bottom
            const nextValue = heroBottom <= headerBottom

            setHasPassedHero((current) =>
                current === nextValue ? current : nextValue
            )
        }

        function requestUpdate() {
            if (frame !== 0) return

            frame = window.requestAnimationFrame(updateVisibility)
        }

        requestUpdate()

        window.addEventListener('scroll', requestUpdate, {
            passive: true,
        })

        window.addEventListener('resize', requestUpdate)

        const resizeObserver = new ResizeObserver(requestUpdate)

        resizeObserver.observe(heroElement)
        resizeObserver.observe(headerElement)

        return () => {
            window.cancelAnimationFrame(frame)
            window.removeEventListener('scroll', requestUpdate)
            window.removeEventListener('resize', requestUpdate)
            resizeObserver.disconnect()
        }
    }, [])

    return hasPassedHero
}
