import { useEffect, useState } from 'react'

export function useHeroVisibility() {
    const [hasPassedHero, setHasPassedHero] = useState(false)

    useEffect(() => {
        const hero = document.getElementById('hero')
        const header = document.getElementById('site-header')

        if (!hero || !header) return

        const heroElement = hero
        const headerElement = header

        function updateVisibility() {
            const heroBottom = heroElement.getBoundingClientRect().bottom
            const headerBottom = headerElement.getBoundingClientRect().bottom

            setHasPassedHero(heroBottom <= headerBottom)
        }

        updateVisibility()

        window.addEventListener('scroll', updateVisibility, {
        passive: true,
        })

        window.addEventListener('resize', updateVisibility)

        const resizeObserver = new ResizeObserver(updateVisibility)

        resizeObserver.observe(hero)
        resizeObserver.observe(header)

        return () => {
        window.removeEventListener('scroll', updateVisibility)
        window.removeEventListener('resize', updateVisibility)
        resizeObserver.disconnect()
        }
    }, [])

    return hasPassedHero
}
