import Meta from '../components/Meta.jsx'
import { site } from '../data/site.js'

// Schermata di cortesia: è ciò che si vede finché non si riaccende la landing.
export default function Chiuso() {
  return (
    <>
      <Meta title={site.name} description="Nessun sito in questo momento." />
      <main className="chiuso">
        <img src="/logo.png" alt="" width="160" height="160" />
        <p>Nessun sito in questo momento</p>
      </main>
    </>
  )
}
