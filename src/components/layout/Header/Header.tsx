import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Accessibility from '../../ui/Accessibility/Accessibility'
import { useHeroVisibility } from '../../../hooks/useHeroVisibility'
import Logo from '../../ui/Logo/Logo'
import Button from '../../ui/Button/Button'
import { navigation } from '../../../data/navigation'
import { professional } from '../../../data/professional'
import styles from './Header.module.css'

function isPlainClick(event: MouseEvent<HTMLAnchorElement>) {
    return (
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey
    )
}

function focusDestination(href: string) {
    const id = href.startsWith('#') ? href.slice(1) : ''
    const destination = document.getElementById(id)
    const heading = destination?.querySelector('h1, h2')
    const focusTarget = heading instanceof HTMLElement
        ? heading
        : destination

    if (!focusTarget) return

    if (!focusTarget.hasAttribute('tabindex')) {
        focusTarget.tabIndex = -1
    }

    requestAnimationFrame(() => {
        focusTarget.focus({ preventScroll: true })
    })
}

function Header(){
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const hasPassedHero = useHeroVisibility()
    const headerRef = useRef<HTMLElement>(null)
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const navRef = useRef<HTMLElement>(null)

    function closeMenu(){
        setIsMenuOpen(false)
    }

    function handleGoHome() {
        closeMenu()
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
                ? 'instant'
                : 'smooth',
        })
    }

    function handleBrandClick(event: MouseEvent<HTMLAnchorElement>) {
        closeMenu()

        if (!isPlainClick(event)) return

        event.preventDefault()
        handleGoHome()
    }

    function handleNavClick(
        event: MouseEvent<HTMLAnchorElement>,
        href: string,
    ) {
        closeMenu()

        if (!isPlainClick(event) || event.defaultPrevented) return

        focusDestination(href)
    }

    function handleAppointment(){
        closeMenu()
        document.getElementById('contacto')?.scrollIntoView()
    }

    useEffect(() => {
        if (!isMenuOpen) return

        navRef.current?.querySelector('a')?.focus({ preventScroll: true })

        function handlePointerDown(event: PointerEvent) {
            const target = event.target

            if (!(target instanceof Node)) return

            if (headerRef.current?.contains(target)) return

            setIsMenuOpen(false)
        }

        document.addEventListener('pointerdown', handlePointerDown)

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown)
        }
    }, [isMenuOpen])

    return (
        <header
            ref={headerRef}
            id="site-header"
            className={styles.header}
        >
            <div className={styles.container}>
                <a
                    href="#inicio"
                    className={styles.brand}
                    aria-label={`${professional.name} - Volver al inicio`}
                    onClick={handleBrandClick}
                >
                    <Logo />
                </a>
                <button
                    ref={menuButtonRef}
                    type="button"
                    className={styles.menuButton}
                    onClick={() => setIsMenuOpen((previous) => !previous)}
                    aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={isMenuOpen}
                    aria-controls="main-navigation"
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
                <nav
                    ref={navRef}
                    id="main-navigation"
                    aria-label="Navegación principal"
                    className={`${styles.navigation} ${
                        isMenuOpen ? styles.open : ''
                    }`}
                    onKeyDown={(event) => {
                        if (event.key !== 'Escape' || !isMenuOpen) return

                        closeMenu()
                        menuButtonRef.current?.focus()
                    }}
                >
                    {navigation.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className={styles.navLink}
                            onClick={(event) => handleNavClick(event, item.href)}
                        >
                            {item.label}
                        </a>
                    ))}
                    <Accessibility />
                    <div
                        className={`${styles.appointment} ${
                        hasPassedHero ? styles.appointmentVisible : ''
                        }`}
                        inert={!hasPassedHero}
                    >
                        <Button
                            theme="dark"
                            size="sm"
                            onClick={handleAppointment}
                        >
                            Solicitar turno
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </Button>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Header
