import { useState, useEffect } from 'react'
import { ChevronDown, Youtube, Mail } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

const DiscordIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
  </svg>
)

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const fullText = personalInfo.name
  const [isTyping, setIsTyping] = useState(true)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100)
    
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        setIsTyping(false)
        clearInterval(typingInterval)
      }
    }, 150)

    return () => clearInterval(typingInterval)
  }, [])

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden grid-pattern">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-400/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-red-600/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s', animationDuration: '5s' }}></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="space-y-8" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.6s ease-out' }}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
            <span className="inline-block">
              <span className="text-white">Hi, I'm </span>
              <span className="text-red-400">{displayText}</span>
              {isTyping && <span className="animate-pulse text-red-400">|</span>}
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {personalInfo.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-500/50 terminal-border"
            >
              View My Work
            </button>
            <div className="flex gap-4">
              <button 
                onClick={() => window.open('https://discord.gg/richdev', '_blank')}
                className="w-10 h-10 rounded-xl bg-transparent border border-red-500/30 hover:bg-red-500/10 hover:border-red-500/60 hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300 terminal-border flex items-center justify-center text-red-400"
              >
                <DiscordIcon size={20} />
              </button>
              <button 
                onClick={() => window.open('https://www.youtube.com/@PulseDevs', '_blank')}
                className="w-10 h-10 rounded-xl bg-transparent border border-red-500/30 hover:bg-red-500/10 hover:border-red-500/60 hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300 terminal-border flex items-center justify-center text-red-400"
              >
                <Youtube size={20} />
              </button>
              <button className="w-10 h-10 rounded-xl bg-transparent border border-red-500/30 hover:bg-red-500/10 hover:border-red-500/60 hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300 terminal-border flex items-center justify-center text-red-400">
                <Mail size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2"
        style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease-out 0.3s' }}
      >
        <span className="text-xs text-muted-foreground">Scroll Down</span>
        <ChevronDown className="h-6 w-6 text-red-400 animate-bounce" />
      </button>
    </section>
  )
}

export default Hero
