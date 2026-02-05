import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { faqs } from '../data/portfolioData'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about my development services
          </p>
        </div>

        <div className="bg-card border border-border/50 rounded-lg p-6 terminal-border island-glow card-hover opacity-0 animate-scale-in">
          <div className="space-y-0">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-border/50 last:border-0"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-4 flex items-center justify-between text-left hover:text-red-400 transition-colors"
                >
                  <h3 className="text-lg font-medium pr-4">{faq.question}</h3>
                  {openIndex === index ? (
                    <ChevronUp className="text-red-400 flex-shrink-0" size={24} />
                  ) : (
                    <ChevronDown className="text-red-400 flex-shrink-0" size={24} />
                  )}
                </button>
                {openIndex === index && (
                  <div className="pb-4 animate-slide-in-up">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
