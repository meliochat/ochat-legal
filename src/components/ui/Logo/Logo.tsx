import { professional } from '../../../data/professional'
import styles from './Logo.module.css'

interface LogoProps {
    variant?: 'light' | 'dark' | 'ivory'
    showText?: boolean
}

function Logo({ variant = 'light', showText = true, }: LogoProps){
    return (
        <div className={`${styles.logo} ${styles[variant]}`}>
            <svg
                viewBox="0 0 60 80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinejoin="round"
                aria-hidden={showText ? true :undefined}
                role={showText ? undefined : 'img'}
                aria-label={showText ? undefined : professional.name}
            >
                <path d="M4 3H16L30 24 44 3H56L36 36V62H24V36Z" />
                <path d="M30 24 56 41V60L30 77 4 60V41L16 32" />
            </svg>
            {showText && (
                <div className={styles.brand}>
                    <span className={styles.name}>
                        {professional.name}
                    </span>
                    <span className={styles.subtitle}>
                        Estudio Jurídico
                    </span>
                </div>
            )}
        </div>
    )
}

export default Logo;
