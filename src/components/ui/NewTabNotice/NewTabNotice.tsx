import styles from './NewTabNotice.module.css'

export const newTabNotice = 'Se abre en una pestaña nueva'

function NewTabNotice() {
    return <span className={styles.notice}>{newTabNotice}</span>
}

export default NewTabNotice
