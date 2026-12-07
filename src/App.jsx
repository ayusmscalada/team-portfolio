import { UIProvider } from '@/context/UIContext.jsx'
import { Hud } from '@/components/Hud/Hud.jsx'
import { CommandPalette } from '@/components/CommandPalette/CommandPalette.jsx'
import { Toast } from '@/components/Toast/Toast.jsx'
import { Hero } from '@/sections/Hero/Hero.jsx'
import { About } from '@/sections/About/About.jsx'
import { Services } from '@/sections/Services/Services.jsx'
import { Team } from '@/sections/Team/Team.jsx'
import { Projects } from '@/sections/Projects/Projects.jsx'
import { Journey } from '@/sections/Journey/Journey.jsx'
import { Testimonials } from '@/sections/Testimonials/Testimonials.jsx'
import { Contact } from '@/sections/Contact/Contact.jsx'

export default function App() {
  return (
    <UIProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {/* Grid and soft brand-colour glows behind the page (see base.css). */}
      <div className="backdrop" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Hud />

      <main id="main" className="main">
        <Hero />
        <About />
        <Services />
        <Team />
        <Projects />
        <Journey />
        <Testimonials />
        <Contact />
      </main>

      <CommandPalette />
      <Toast />
    </UIProvider>
  )
}
