function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Thank you! Your message has been submitted.");
  };

  return (
    <section className="page-section">
      <p className="eyebrow">CONTACT US</p>
      <h1>We'd love to hear from you.</h1>
      <p>Have a question? Send us a message.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit" className="primary-button">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;