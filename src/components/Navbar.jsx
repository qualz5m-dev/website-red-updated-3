import { useState, useEffect } from 'react'
import { Menu, X, Home, User, Briefcase, Code, MessageSquare, HelpCircle, Mail } from 'lucide-react'

const Navbar = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'about', label: 'About', icon: 'user' },
    { id: 'projects', label: 'Projects', icon: 'briefcase' },
    { id: 'skills', label: 'Skills', icon: 'code' },
    { id: 'faq', label: 'FAQ', icon: 'help' },
    { id: 'contact', label: 'Contact', icon: 'mail' },
  ]

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav className="fixed top-8 left-0 right-0 z-50 flex justify-center px-4">
      <div className="flex items-center gap-4">
        <nav className="p-2 rounded-2xl bg-card/80 backdrop-blur-lg border border-border/40 shadow-lg terminal-border island-glow">
          <ul className="flex items-center gap-2">
            {navItems.map((item) => (
              <li key={item.id} className="relative">
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-red-400 bg-muted shadow-lg shadow-red-500/30'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 hover:shadow-md hover:shadow-red-500/20'
                  }`}
                >
                  <span className="text-red-400">
                    {item.icon === 'home' && <Home size={18} />}
                    {item.icon === 'user' && <User size={18} />}
                    {item.icon === 'briefcase' && <Briefcase size={18} />}
                    {item.icon === 'code' && <Code size={18} />}
                    {item.icon === 'message' && <MessageSquare size={18} />}
                    {item.icon === 'help' && <HelpCircle size={18} />}
                    {item.icon === 'mail' && <Mail size={18} />}
                  </span>
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-2xl bg-card/80 backdrop-blur-lg border border-border/40 shadow-lg terminal-border"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-20 left-4 right-4 md:hidden bg-card/95 backdrop-blur-lg border border-border/40 rounded-2xl shadow-lg terminal-border p-4">
          <div className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-colors ${
                  activeSection === item.id
                    ? 'text-red-400 bg-muted'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <span className="text-red-400">
                  {item.icon === 'home' && <Home size={18} />}
                  {item.icon === 'user' && <User size={18} />}
                  {item.icon === 'briefcase' && <Briefcase size={18} />}
                  {item.icon === 'code' && <Code size={18} />}
                  {item.icon === 'message' && <MessageSquare size={18} />}
                  {item.icon === 'help' && <HelpCircle size={18} />}
                  {item.icon === 'mail' && <Mail size={18} />}
                </span>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
