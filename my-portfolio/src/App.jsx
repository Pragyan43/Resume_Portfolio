// src/App.jsx
import './index.css'
import photo from './assets/p-photo.jpg'

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#experience">Experience</a>
        <a href="#certifications">Certifications</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <img src={photo} alt="Profile" className="profile-pic" />
        <div>
          <h1>Pragyan P. Pradhan</h1>
          <p>Computer Science Student | Frontend Developer | UI/UX Enthusiast</p>
          <div className="hero-links">
            <a href="mailto:pppradhan1943@gmail.com" className="btn">Contact Me</a>
            <a href="https://www.linkedin.com/in/pragyan-paramita-pradhan-338690249" target="_blank" className="btn linkedin-btn">
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="card">
        <h2>Skills</h2>
        <ul>
          <li>C++, Java, SQL, DSA (Basic)</li>
          <li>HTML, CSS, JavaScript, React</li>
          <li>Team Collaboration, Leadership, Time Management</li>
        </ul>
      </section>

      {/* Projects */}
      <section id="projects" className="card">
        <h2>Projects</h2>

        <div className="project">
          <h3>Job Interview Preparation Portal</h3>
          <p>
            A web-based platform with quizzes, coding challenges, and analytics. It helps
            candidates practice effectively while admins can manage questions and track performance.
          </p>
          <p><b>Tech Used:</b> React, Node.js, MongoDB</p>
          <a href="#" className="project-link">🔗 GitHub Repo</a>
        </div>

        <div className="project">
          <h3>Solar Energy Production Forecasting Tool</h3>
          <p>
            Built a tool that predicts solar energy production using ML models with historical
            weather data and geolocation. The tool helps optimize energy usage and storage.
          </p>
          <p><b>Tech Used:</b> Python, Flask, Machine Learning, MongoDB</p>
          <a href="#" className="project-link">🔗 GitHub Repo</a>
        </div>

        <div className="project">
          <h3>Online Quiz Application</h3>
          <p>
            A Java-based desktop quiz app with JDBC integration. The app pulls questions
            from an API, saves scores to MySQL, and provides offline fallback.
          </p>
          <p><b>Tech Used:</b> Java, Swing, MySQL</p>
          <a href="#" className="project-link">🔗 GitHub Repo</a>
        </div>

        <div className="project">
          <h3>Virtual Tour Guide (AR + Web)</h3>
          <p>
            A web app that uses camera, GPS, and AR to recognize landmarks in real-time and
            display historical facts, event timelines, and 3D reconstructions.
          </p>
          <p><b>Tech Used:</b> AR.js, JavaScript, GPS APIs</p>
          <a href="#" className="project-link">🔗 GitHub Repo</a>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="card">
        <h2>Education</h2>

        <div className="edu-item">
          <h3>Chandigarh University, Mohali, Punjab</h3>
          <p>B.Tech in Computer Science Engineering (2022 – 2026)</p>
          <p><b>CGPA:</b> 7.77</p>
        </div>

        <div className="edu-item">
          <h3>DR. A.N. Khosla DAV Public School, Odisha</h3>
          <p>Intermediate (CBSE) – 2020 – 2021</p>
          <p><b>Percentage:</b> 87.2%</p>
        </div>

        <div className="edu-item">
          <h3>Chinmaya Vidyalaya (E.M.), Odisha</h3>
          <p>Matriculation (ICSE) – 2018 – 2019</p>
          <p><b>Percentage:</b> 92.6%</p>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="card">
        <h2>Experience</h2>

        <div className="exp-item">
          <h3>Winter Winning Camp</h3>
          <p>
            Participated in a camp focused on soft skills, aptitude, and DSA-based projects.
            Gained exposure to solving real-world coding challenges and teamwork.
          </p>
        </div>

        <div className="exp-item">
          <h3>Meta Crafters Summer Training</h3>
          <p>
            Completed training in blockchain and JavaScript. Worked on hands-on projects 
            and learned about decentralized application development.
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="card">
        <h2>Certifications</h2>
        <ul>
          <li>React Native – Coursera</li>
          <li>Building Web Applications in Django – Coursera</li>
          <li>SQL: A Practical Introduction – Coursera</li>
          <li>Databases and SQL for Data Science with Python – Coursera</li>
          <li>Foundations of Cloud IoT Edge ML – NPTEL</li>
          <li>Developing Industrial Internet of Things – Coursera</li>
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="card">
        <h2>Contact</h2>
        <p>📧 Email: <a href="mailto:pppradhan1943@gmail.com">pppradhan1943@gmail.com</a></p>
        <p>🔗 <a href="https://www.linkedin.com/in/pragyan-paramita-pradhan-338690249" target="_blank">LinkedIn Profile</a></p>
        <p>💻 <a href="https://github.com/your-github-username" target="_blank">GitHub Profile</a></p>
      </section>

      <footer>
        <p>© 2025 Pragyan P. Pradhan | Portfolio</p>
      </footer>
    </>
  )
}

export default App
