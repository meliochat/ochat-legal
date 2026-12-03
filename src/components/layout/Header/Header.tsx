import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Accessibility from '../../ui/Accessibility/Accessibility'
import Logo from '../../ui/Logo/Logo'
import Button from '../../ui/Buttton/Button'
import styles from './Header.module.css'

const navigation = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Preguntas frecuentes', href: '#preguntas-frecuentes' },
    { label: 'Contacto', href: '#contacto' },
]

function Header(){
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    function closeMenu(){
        setIsMenuOpen(false)
    }
    function handleAppointment(){
        closeMenu()
        document.getElementById('contacto')?.scrollIntoView()
    }

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <a
                    href="#inicio"
                    className={styles.brand}
                    aria-label="Yanina Ochat - Inicio"
                    onClick={closeMenu}
                >
                    <Logo />
                </a>
                <button
                    type="button"
                    className={styles.menuButton}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={isMenuOpen}
                    aria-controls="main-navigation"
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
                <nav
                    id="main-navigation"
                    aria-label="Navegación principal"
                    className={`${styles.navigation} ${
                        isMenuOpen ? styles.open : ''
                    }`}
                    onKeyDown={(event) => {
                        if (event.key === 'Escape') {
                            closeMenu()
                            document.querySelector<HTMLButtonElement>(
                                `.${styles.menuButton}`
                            )?.focus()
                        }
                    }}
                >
                    {navigation.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className={styles.navLink}
                            onClick={closeMenu}
                        >
                            {item.label}
                        </a>
                    ))}
                    <Accessibility />
                    <Button
                        theme="dark"
                        size="sm"
                        onClick={handleAppointment}
                    >
                        Solicitar turno
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </Button>
                </nav>
            </div>
        </header>
    )
}

export default Header
