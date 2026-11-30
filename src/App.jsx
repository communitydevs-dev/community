
import './App.css'
// CDO Administrator WhatsApp number
const ADMIN_WHATSAPP = "254745148038";

function App() {

  const programs = [
    {
      title: 'Economic Empowerment',
      description: 'Promoting entrepreneurship, employment, savings and income-generating activities.'
    },
    {
      title: 'Education and Skills',
      description: 'Supporting education, literacy, vocational training and mentorship.'
    },
    {
      title: 'Health and Sanitation',
      description: 'Promoting healthcare awareness, hygiene, nutrition and sanitation.'
    },
    {
      title: 'Environmental Conservation',
      description: 'Supporting tree planting, waste management and environmental protection.'
    },
    {
      title: 'Youth and Women Empowerment',
      description: 'Creating opportunities for leadership, skills development and economic growth.'
    },
    {
      title: 'Agriculture and Food Security',
      description: 'Encouraging sustainable farming, livestock development and food production.'
    }
  ]

  return (
    <div>

      {/* NAVIGATION BAR */}
      <header>
        <h2>CDO</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#programs">Our Programs
            <a href="#register">Become a Member</a>
          </a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section id="home">

        <p>COMMUNITY DEVELOPMENT ORGANIZATION</p>

        <h1>Building Stronger Communities Together</h1>

        <p>
          Empowering people, creating opportunities and
          promoting sustainable community development.
        </p>

        <a href="#about">
          <button>Discover Our Mission</button>
        </a>

      </section>

      {/* ABOUT SECTION */}
      <section id="about">

        <h2>About Our Organization</h2>

        <p>
          Community Development Organization (CDO) is a
          voluntary, non-profit, community-based organization
          committed to improving the social and economic
          well-being of our community.
        </p>

        <p>
          Based in Maua, Igembe South, Meru County, Kenya,
          we bring people together to promote sustainable
          development, unity, inclusion and positive change.
        </p>

      </section>

      {/* VISION AND MISSION */}
      <section id="vision-mission">

        <div>
          <h2>Our Vision</h2>

          <p>
            To build an empowered, united, self-reliant,
            peaceful, inclusive, and economically sustainable
            community where every person has an opportunity
            to achieve a dignified and better quality of life.
          </p>
        </div>

        <div>
          <h2>Our Mission</h2>

          <p>
            To mobilize people, resources, knowledge,
            partnerships, and opportunities to implement
            sustainable programs that improve the social,
            economic, environmental, and general welfare
            of communities.
          </p>
        </div>

      </section>

      {/* PROGRAMS SECTION */}
      <section id="programs">

        <h2>Our Programs</h2>

        <p>
          We are committed to making a positive difference
          through the following development areas.
        </p>

        <div className="program-grid">

          {programs.map((program, index) => (

            <div className="program-card" key={index}>

              <h3>{program.title}</h3>

              <p>{program.description}</p>

            </div>

          ))}

        </div>

      </section>
<section id="register" className="register-section">
  <h2>Become a CDO Member</h2>
  <p>
    Join Community Development Organization and be part of
    building a stronger, empowered community.
  </p>

  <form
    onSubmit={(e) => {
      e.preventDefault();

      const form = e.target;

      const name = form.name.value;
      const phone = form.phone.value;
      const location = form.location.value;
      const gender = form.gender.value;
      const interest = form.interest.value;

      const message = `CDO MEMBERSHIP REGISTRATION

Full Name: ${name}
Phone Number: ${phone}
Location: ${location}
Gender: ${gender}
Area of Interest: ${interest}`;

      const whatsappURL = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;

      window.open(whatsappURL, "_blank");
    }}
  >
    <input
      type="text"
      name="name"
      placeholder="Your Full Name"
      required
    />

    <input
      type="tel"
      name="phone"
      placeholder="Your Phone Number"
      required
    />

    <input
      type="text"
      name="location"
      placeholder="Your Location"
      required
    />

    <select name="gender" required defaultValue="">
      <option value="" disabled>Select Gender</option>
      <option value="Male">Male</option>
      <option value="Female">Female</option>
      <option value="Prefer not to say">Prefer not to say</option>
    </select>

    <select name="interest" required defaultValue="">
      <option value="" disabled>Select Area of Interest</option>
      <option value="Economic Empowerment">Economic Empowerment</option>
      <option value="Education and Skills Development">Education and Skills Development</option>
      <option value="Health and Sanitation">Health and Sanitation</option>
      <option value="Environmental Conservation">Environmental Conservation</option>
      <option value="Youth and Women Empowerment">Youth and Women Empowerment</option>
      <option value="Agriculture and Food Security">Agriculture and Food Security</option>
    </select>
    
<label className="consent-option">
  <input type="checkbox" required />
  I have read and agree to the CDO privacy notice.
</label>
    <button type="submit">Submit Registration via WhatsApp</button>

    <div className="privacy-notice">
  <strong>Privacy Notice</strong>
  <p>
    By submitting this form, you agree that your registration
    details may be shared with the CDO administrator through
    WhatsApp for membership registration and communication.
  </p>
  <p>
    Please provide accurate information. Your details will only
    be used for CDO-related purposes.
  </p>
</div>
  </form>
</section>
      {/* CONTACT SECTION */}
      <section id="contact">

        <h2>Join Us in Making a Difference</h2>

        <p>
          Together, we can build a stronger, more
          empowered and sustainable community.
        </p>

        <p>Location: Maua, Igembe South, Meru County, Kenya</p>

      </section>

      {/* FOOTER */}
      <footer>

        <h3>Community Development Organization (CDO)</h3>

        <p>Unity • Integrity • Inclusion • Sustainable Development</p>

        <p>
          © 2026 Community Development Organization.
          All rights reserved.
        </p>

      </footer>

    </div>
  )
}

export default App
