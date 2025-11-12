import { useState } from 'react'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'What is Tech-Habba?',
      answer: 'Tech-Habba is our annual technical festival featuring workshops, competitions, exhibitions, and guest lectures from industry experts.'
    },
    {
      question: 'How do I register for events?',
      answer: 'You can register through the official Tech-Habba website. Visit the events page, select your desired events, and complete the registration form with payment if applicable.'
    },
    {
      question: 'Is there an entry fee?',
      answer: 'Campus entry is free for registered participants. Some specific workshops and competitions may have a nominal registration fee.'
    },
    {
      question: 'What should I bring to the fest?',
      answer: 'Bring your registration confirmation (printed or digital), college ID, laptop if participating in technical events, and personal essentials.'
    },
    {
      question: 'Are there accommodation facilities?',
      answer: 'Limited accommodation is available for outstation participants. Please contact the organizing committee in advance to arrange accommodation.'
    },
    {
      question: 'What are the fest timings?',
      answer: 'The fest runs from 9:00 AM to 6:00 PM over three days. Specific event timings vary - check the schedule on our website.'
    },
    {
      question: 'Where can I get help during the fest?',
      answer: 'Helpdesks are located at the Main Auditorium and Admin Block. Volunteers wearing official Tech-Habba badges can also assist you.'
    },
    {
      question: 'Is food available on campus?',
      answer: 'Yes, the Food Court will have multiple food stalls and the cafeteria will be operational throughout the fest.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="container">
        <h2 id="faq-heading">Frequently Asked Questions</h2>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <article key={index} className="faq-item">
              <h3>
                <button
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index}
                  className="faq-question"
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>
              </h3>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
