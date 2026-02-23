import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const handleScroll = () => {
      sections.forEach((section) => {
        const top = section.offsetTop - 150;
        if (window.scrollY >= top) {
          setActive(section.id);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <>
      {/* Navbar */}
      <header>
        <nav className="navbar">
          <h2 className="logo">Bali Keerthi</h2>
          <ul>
            <li><a href="#home" className={active==="home"?"active":""}>Home</a></li>
            <li><a href="#about" className={active==="about"?"active":""}>About</a></li>
            <li><a href="#projects" className={active==="projects"?"active":""}>Projects</a></li>
            <li><a href="#contact" className={active==="contact"?"active":""}>Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Home */}
      <section id="home" className="section home">
        <div className="home-content">
          <img src="/profile.png" alt="Profile" className="profile" />
          <h1>Hi, I'm <span>Bali Keerthi</span></h1>
          <p>
            Computer Science Engineer | Front-End Developer | React Enthusiast  
            Passionate about building responsive and interactive web applications.
          </p>
          <div className="buttons">
            <a href="/resume.pdf" target="_blank" className="btn">Download Resume</a>
            <a href="https://github.com/BaliKeerthi" target="_blank" className="btn-outline">GitHub</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p className="about-text">
         I am a dedicated and motivated Computer Science Engineering graduate
          from Raghu Institute of Technology with a CGPA of 8.74. I have strong
          interest in front-end development and interactive web applications.
          I enjoy transforming ideas into real-world digital solutions.
          <br /><br />
          My academic journey strengthened my problem-solving skills and
          analytical thinking. Through hands-on projects like AI Chatbot,
          Student Management System, and Interactive Calendar App, I developed
          expertise in JavaScript, Angular, and dynamic UI design.
          <br /><br />
          I believe in continuous learning, teamwork, and maintaining a
          positive mindset while solving complex challenges.
        </p>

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

    {/* ================= Projects Section ================= */}
<section id="projects" className="projects-section">
  <h2 className="section-title">My Projects</h2>

  <div className="projects-grid">

    <ProjectCard 
      title="Enhancing Tourist Satisfaction with Conversational AI Chatbot"
      description="Developed a QA chatbot combining retrieval-based and generative approaches. Used Sentence Transformers, Cosine Similarity, and LLM for semantic search and response generation to improve user engagement."
      images={["/project1.png","/project1b.png","/project1c.png"]}
    />

    <ProjectCard 
      title="Student Information Management System"
      description="Built a web-based application to manage student records with Add, Edit, Delete functionality using XML as data source and JavaScript validation for improved user experience."
      images={["/project2.png","/project2b.png","/project2c.png"]}
    />

    <ProjectCard 
      title="Interactive Calendar Application"
      description="Designed a Google Calendar–like web app with month navigation, event management using JSON data, and color-coded overlapping events with responsive grid layout."
      images={["/project3.png","/project3b.png","/project3c.png"]}
    />

  </div>
</section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>

        <form onSubmit={handleSubmit} className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Message" required></textarea>
          <button className="btn">Send Message</button>
          
        </form>

        <div className="contact-info">
          <p>📞 9652212707</p>
          <p>📧 keerthi.bali2004@gmail.com</p>
          <p>📍 Visakhapatnam</p>
        </div>
      </section>

      <footer>
        © 2026 Bali Keerthi | All Rights Reserved
      </footer>
    </>
  );
}


function ProjectCard({ title, description, images }) {
  const [index, setIndex] = useState(0);

  const nextImage = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="project-card">
      <div className="image-container">
        <img src={images[index]} alt="project" />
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
