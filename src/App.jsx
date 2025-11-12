import { useState } from 'react'
import Header from './components/Header'
import HelpSection from './components/HelpSection'
import CampusMap from './components/CampusMap'
import FAQ from './components/FAQ'
import ContactInfo from './components/ContactInfo'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('help')

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      
      <Header />
      
      <nav className="main-nav" aria-label="Main navigation">
        <ul>
          <li>
            <button 
              onClick={() => setActiveSection('help')}
              className={activeSection === 'help' ? 'active' : ''}
              aria-current={activeSection === 'help' ? 'page' : undefined}
            >
              Help
            </button>
          </li>
          <li>
            <button 
              onClick={() => setActiveSection('map')}
              className={activeSection === 'map' ? 'active' : ''}
              aria-current={activeSection === 'map' ? 'page' : undefined}
            >
              Campus Map
            </button>
          </li>
          <li>
            <button 
              onClick={() => setActiveSection('faq')}
              className={activeSection === 'faq' ? 'active' : ''}
              aria-current={activeSection === 'faq' ? 'page' : undefined}
            >
              FAQ
            </button>
          </li>
          <li>
            <button 
              onClick={() => setActiveSection('contact')}
              className={activeSection === 'contact' ? 'active' : ''}
              aria-current={activeSection === 'contact' ? 'page' : undefined}
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>

      <main id="main-content" className="main-content">
        {activeSection === 'help' && <HelpSection />}
        {activeSection === 'map' && <CampusMap />}
        {activeSection === 'faq' && <FAQ />}
        {activeSection === 'contact' && <ContactInfo />}
      </main>

      <Footer />
    </div>
  )
}

export default App
