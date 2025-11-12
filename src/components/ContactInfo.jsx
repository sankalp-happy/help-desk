function ContactInfo() {
  return (
    <section className="contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading">Contact Information</h2>
        
        <div className="contact-cards">
          <article className="contact-card">
            <h3>General Inquiries</h3>
            <dl>
              <dt>Email:</dt>
              <dd><a href="mailto:info@techhabba.edu">info@techhabba.edu</a></dd>
              <dt>Phone:</dt>
              <dd><a href="tel:+911234567890">+91 123 456 7890</a></dd>
            </dl>
          </article>

          <article className="contact-card">
            <h3>Technical Support</h3>
            <dl>
              <dt>Email:</dt>
              <dd><a href="mailto:support@techhabba.edu">support@techhabba.edu</a></dd>
              <dt>Phone:</dt>
              <dd><a href="tel:+911234567891">+91 123 456 7891</a></dd>
            </dl>
          </article>

          <article className="contact-card">
            <h3>Emergency Contact</h3>
            <dl>
              <dt>Security:</dt>
              <dd><a href="tel:+911234567892">+91 123 456 7892</a></dd>
              <dt>Medical:</dt>
              <dd><a href="tel:+911234567893">+91 123 456 7893</a></dd>
            </dl>
          </article>

          <article className="contact-card">
            <h3>Campus Address</h3>
            <address>
              College Campus<br />
              City, State - 123456<br />
              India
            </address>
          </article>
        </div>

        <div className="contact-form-section">
          <h3>Send us a Message</h3>
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Form submission will be implemented with backend'); }}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required 
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                required 
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input 
                type="text" 
                id="subject" 
                name="subject" 
                required 
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea 
                id="message" 
                name="message" 
                rows="5" 
                required 
                aria-required="true"
              ></textarea>
            </div>

            <button type="submit" className="submit-button">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactInfo
