import Logo from './components/ui/Logo/Logo'

function App(){
  return (
    <main
      style={{
        backgroundColor: 'var(--color-background-dark)',
        padding: 'var(--spacing-xl)',
        minHeight: '100vh',
      }}
    >
      <Logo />
    </main>
  )
}

export default App;
