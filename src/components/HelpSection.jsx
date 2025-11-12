function HelpSection() {
  return (
    <section className="help-section" aria-labelledby="help-heading">
      <div className="container">
        <h2 id="help-heading">Welcome to Tech-Habba Helpdesk</h2>
        
        <div className="help-cards">
          <article className="help-card">
            <h3>Getting Started</h3>
            <p>New to Tech-Habba? Learn how to navigate the fest, register for events, and make the most of your experience.</p>
            <ul>
              <li>Check your registration confirmation email</li>
              <li>Download the event schedule</li>
              <li>Locate venues on the campus map</li>
            </ul>
          </article>

          <article className="help-card">
            <h3>Event Information</h3>
            <p>Find details about workshops, competitions, guest lectures, and other activities happening during the fest.</p>
            <ul>
              <li>View complete event schedule</li>
              <li>Check venue locations</li>
              <li>See prerequisites and requirements</li>
            </ul>
          </article>

          <article className="help-card">
            <h3>Technical Support</h3>
            <p>Having technical issues? Get help with registration, website access, or event participation.</p>
            <ul>
              <li>Registration issues</li>
              <li>Payment problems</li>
              <li>Account access</li>
            </ul>
          </article>

          <article className="help-card">
            <h3>On-Campus Assistance</h3>
            <p>Find helpdesks, first aid stations, food courts, and other facilities across campus.</p>
            <ul>
              <li>Helpdesk locations: Main auditorium, Admin block</li>
              <li>First aid: Near main gate</li>
              <li>Lost and found: Security office</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

export default HelpSection
