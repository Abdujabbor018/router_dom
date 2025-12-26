import "./ContactUs.css";

export default function ContactSection() {
  return (
    <section className="contact">
      <div className="contact-container">
        {/* LEFT */}
        <div className="contact-left">
          <h2>
            Have a question ? Let’s <br /> get in touch with us.
          </h2>
          <p>Fill up the form and our team will get back to within 24 hrs</p>

          <form className="contact-form">
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Last Name" />
            <input type="email" placeholder="Email address" />
            <textarea placeholder="Type message"></textarea>
            <button type="submit">Submit</button>
          </form>
        </div>


        <div className="contact-right">
  <div className="info-row">
    <div className="info">
      <h4>Location</h4>
      <p>
        Dlf Cybercity, Bhubaneswar <br />
        India, 852050
      </p>
    </div>

    <div className="info">
      <h4>Contact Us</h4>
      <p>020 7993 2905</p>
      <p>hi@finsweet.com</p>
    </div>
  </div>

  <div className="map">
    <iframe
      title="map"
      src="https://maps.google.com/maps?q=New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed"
    ></iframe>
  </div>
</div>
      </div>
    </section>
  );
}
