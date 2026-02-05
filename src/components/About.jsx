import { aboutMe } from '../data/portfolioData'

const About = () => {

  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate about creating exceptional digital experiences through robust development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 opacity-0 animate-slide-in-left">
            <p className="text-lg leading-relaxed">
              {aboutMe.paragraph1}
            </p>
            <p className="text-lg leading-relaxed">
              {aboutMe.paragraph2}
            </p>
          </div>

          <div className="bg-card border border-border/50 rounded-lg p-8 terminal-border island-glow card-hover opacity-0 animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
            <div className="grid grid-cols-2 gap-6">
              {aboutMe.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="mb-2">
                    <span className="text-3xl font-bold text-red-400">{stat.value}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
