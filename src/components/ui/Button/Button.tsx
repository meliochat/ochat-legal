import type { ComponentPropsWithoutRef } from 'react'
import styles from './Button.module.css'

interface ButtonProps extends ComponentPropsWithoutRef<'button'>{
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    fullWidth?: boolean
    theme?: 'light' | 'dark'
}

function Button({
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    theme = 'light',
    className = '',
    type = 'button',
    ...props
}: ButtonProps){
    const classes = [
        styles.button,
        styles[variant],
        styles[size],
        styles[theme],
        fullWidth ? styles.fullWidth : '',
        className,
    ].filter(Boolean).join(' ')

    return (
        <button
            {...props}
            type={type}
            className={classes}
        >
            {children}
        </button>
    )
}

export default Button
