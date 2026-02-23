// Import required React hooks
import { useState, useEffect } from "react";
import "./App.css"; // Import CSS styling

function App() {

  // =========================
  // State to track active section in navbar
  // =========================
  const [active, setActive] = useState("home");

  // =========================
  // Scroll Effect for Active Navbar Highlight
  // =========================
  useEffect(() => {

    // Select all section elements
    const sections = document.querySelectorAll("section");

    // Function to check scroll position
    const handleScroll = () => {
      sections.forEach((section) => {
        const top = section.offsetTop - 150;

        // Update active section based on scroll position
        if (window.scrollY >= top) {
          setActive(section.id);
        }
      });
    };

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);

  }, []);

  // =========================
  // Contact Form Submit Handler
  // =========================
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    alert("Message sent successfully!");
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header>
        <nav className="navbar">
          <h2 className="logo">Bali Keerthi</h2>
          <ul>
            {/* Active class changes based on scroll */}
            <li><a href="#home" className={active==="home"?"active":""}>Home</a></li>
            <li><a href="#about" className={active==="about"?"active":""}>About</a></li>
            <li><a href="#projects" className={active==="projects"?"active":""}>Projects</a></li>
            <li><a href="#contact" className={active==="contact"?"active":""}>Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* ================= HOME SECTION ================= */}
      <section id="home" className="section home">
        <div className="home-content">
          <img src="/profile.png" alt="Profile" className="profile" />
          <h1>Hi, I'm <span>Bali Keerthi</span></h1>
          <p>
            Computer Science Engineer | Front-End Developer | React Enthusiast  
            Passionate about building responsive and interactive web applications.
          </p>

          {/* Resume + GitHub Buttons */}
          <div className="buttons">
            <a href="/resume.pdf" target="_blank" className="btn">Download Resume</a>
            <a href="https://github.com/BaliKeerthi" target="_blank" className="btn-outline">GitHub</a>
          </div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p className="about-text">
          I am a dedicated and motivated Computer Science Engineering graduate
          from Raghu Institute of Technology with a CGPA of 8.74. I have strong
          interest in front-end development and interactive web applications.
          I enjoy transforming ideas into real-world digital solutions.
        </p>

        {/* About Cards */}
        <div className="grid">
          <div className="card">
            <h3>Education</h3>
            <p>B.Tech - CSE (2021-2025) - 8.74 CGPA</p>
            <p>Intermediate - 9.14 CGPA</p>
            <p>SSC - 9.3 CGPA</p>
          </div>

          <div className="card">
            <h3>Technical Skills</h3>
            <p>HTML, CSS, JavaScript, TypeScript</p>
            <p>Angular, Node.js</p>
            <p>C, C++, Java (Basics)</p>
          </div>

          <div className="card">
            <h3>Strengths</h3>
            <p>Time Management</p>
            <p>Collaboration</p>
            <p>Positive Attitude</p>
          </div>
        </div>
      </section>

      {/* ================= PROJECTS SECTION ================= */}
      <section id="projects" className="projects-section">
        <h2 className="section-title">My Projects</h2>

        <div className="projects-grid">

          {/* Project 1 */}
          <ProjectCard 
            title="Enhancing Tourist Satisfaction with Conversational AI Chatbot"
            description="Developed a QA chatbot combining retrieval-based and generative approaches."
            images={["/project1.png","/project1b.png","/project1c.png"]}
          />

          {/* Project 2 */}
          <ProjectCard 
            title="Student Information Management System"
            description="Web application to manage student records with Add, Edit, Delete functionality."
            images={["/project2.png","/project2b.png","/project2c.png"]}
          />

          {/* Project 3 */}
          <ProjectCard 
            title="Interactive Calendar Application"
            description="Google Calendar–like web app with event management and responsive layout."
            images={["/project3.png","/project3b.png","/project3c.png"]}
          />

        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Message" required></textarea>
          <button className="btn">Send Message</button>
        </form>

        {/* Contact Info */}
        <div className="contact-info">
          <p>📞 9652212707</p>
          <p>📧 keerthi.bali2004@gmail.com</p>
          <p>📍 Visakhapatnam</p>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer>
        © 2026 Bali Keerthi | All Rights Reserved
      </footer>
    </>
  );
}


// =========================
// Reusable Project Card Component
// =========================
function ProjectCard({ title, description, images }) {

  // State to track current image index
  const [index, setIndex] = useState(0);

  // Go to next image
  const nextImage = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  // Go to previous image
  const prevImage = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="project-card">
      <div className="image-container">
        <img src={images[index]} alt="project" />

        {/* Slider Buttons */}
        <button type="button" className="prev" onClick={prevImage}>❮</button>
        <button type="button" className="next" onClick={nextImage}>❯</button>
      </div>

      <div className="project-info">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default App;
