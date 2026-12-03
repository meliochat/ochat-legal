import { useEffect, useState } from 'react'

const STORAGE_KEY = 'ochat-font-size'
const DEFAULT_SIZE = 100
const MIN_SIZE = 100
const MAX_SIZE = 150
const STEP = 10

function getInitialSize(): number {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)

        if (saved === null) return DEFAULT_SIZE

        const value = Number(saved)

        if (
        Number.isFinite(value) &&
        value >= MIN_SIZE &&
        value <= MAX_SIZE
        ) {
        return value
        }
    } catch {
        return DEFAULT_SIZE
    }

    return DEFAULT_SIZE
    }

    export function useFontSize() {
    const [fontSize, setFontSize] = useState(getInitialSize)

    useEffect(() => {
        document.documentElement.style.fontSize = `${fontSize}%`

        try {
        localStorage.setItem(STORAGE_KEY, String(fontSize))
        } catch {
        // El control sigue funcionando sin almacenamiento.
        }
    }, [fontSize])

    function increase() {
        setFontSize((previous) =>
        Math.min(previous + STEP, MAX_SIZE)
        )
    }

    function decrease() {
        setFontSize((previous) =>
        Math.max(previous - STEP, MIN_SIZE)
        )
    }

    function reset() {
        setFontSize(DEFAULT_SIZE)
    }

    return {
        fontSize,
        increase,
        decrease,
        reset,
        canIncrease: fontSize < MAX_SIZE,
        canDecrease: fontSize > MIN_SIZE,
    }
}
