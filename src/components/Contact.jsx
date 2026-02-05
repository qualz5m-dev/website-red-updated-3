import { Mail, MessageSquare, Send } from 'lucide-react'
import { useState } from 'react'
import { personalInfo } from '../data/portfolioData'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I\'ll get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 bg-muted/30 grid-pattern relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to start your next project? Let's create something amazing together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="opacity-0 animate-slide-in-left">
            <h3 className="text-2xl font-semibold mb-6">Let's talk about your project</h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              I'm always interested in new projects and exciting challenges. Whether you need a custom 
              web application, have questions about development, or just want to connect, I'll get back to you!
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-card/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20 hover:scale-105 cursor-pointer">
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center border border-red-500/30 terminal-border">
                  <MessageSquare className="h-5 w-5 text-red-400" />
                </div>
                <div>
                  <div className="font-medium">Discord</div>
                  <div className="text-muted-foreground">{personalInfo.discord}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-card/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20 hover:scale-105 cursor-pointer">
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center border border-red-500/30 terminal-border">
                  <MessageSquare className="h-5 w-5 text-red-400" />
                </div>
                <div>
                  <div className="font-medium">Response Time</div>
                  <div className="text-muted-foreground">{personalInfo.responseTime}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-lg p-8 terminal-border island-glow card-hover opacity-0 animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-semibold mb-6">Send me a message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-all duration-300 terminal-border"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-all duration-300 terminal-border"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-all duration-300 terminal-border resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-500/50 terminal-border flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
