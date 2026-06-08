import './App.css'

function App() {
  return (
    <main className="portfolio-shell">
      <header className="hero-panel">
        <div>
          <p className="eyebrow">Cybersecurity Portfolio</p>
          <h1>HRIDYA HARINDRAN K</h1>
          <p className="hero-text">
            Aspiring Cybersecurity professional with a strong foundation in
            networking, Linux systems, and hands-on project experience.
            Passionate about protecting digital systems and solving real-world
            security challenges.
          </p>
          <div className="contact-bar">
            <span>+91 8547213354</span>
            <span>hridyaharindrank@gmail.com</span>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card-content">
            <h2>Skills & Tools</h2>
            <div className="skill-grid">
              <span>C</span>
              <span>Python</span>
              <span>Network Fundamentals</span>
              <span>Web Security</span>
              <span>Network Security</span>
              <span>Cryptography</span>
              <span>Burp Suite</span>
              <span>Metasploit</span>
              <span>Linux</span>
              <span>Windows</span>
            </div>
          </div>
        </div>
      </header>

      <section className="section-card">
        <div className="section-heading">
          <span className="section-number">01</span>
          <h2>Education</h2>
        </div>
        <div className="timeline">
          <article>
            <h3>NMAM Institute of Technology</h3>
            <p>B.Tech in Computer Science and Engineering (Cyber Security)</p>
            <span>2023 – 2027 · Nitte, Karnataka</span>
          </article>
          <article>
            <h3>Govt. Boys Higher Secondary School</h3>
            <p>Pre-University</p>
            <span>2021 – 2023 · Payangadi, Kerala</span>
          </article>
          <article>
            <h3>St. Mary’s Girls High School</h3>
            <p>SSLC</p>
            <span>2020 – 2021 · Payyannur, Kerala</span>
          </article>
        </div>
      </section>

      <section className="section-card">
        <div className="section-heading">
          <span className="section-number">02</span>
          <h2>Projects</h2>
        </div>
        <div className="project-grid">
          <article>
            <h3>Log File Security Using IDS</h3>
            <p>
              Built a secure log monitoring solution using Python, AES, RSA, and
              chained hashing. Automated periodic integrity checks with cron
              jobs and added IDS logic for suspicious activity detection.
            </p>
          </article>
          <article>
            <h3>Secure E-Voting Web Application</h3>
            <p>
              Developed a MERN-based e-voting system with OTP authentication,
              secure vote handling, and administrator dashboards for election
              monitoring.
            </p>
          </article>
          <article>
            <h3>Firewall Rule Drift Detection</h3>
            <p>
              Created a virtualized lab with pfSense and Oracle VM to audit
              firewall rules, NAT, and network traffic for unauthorized access.
            </p>
          </article>
        </div>
      </section>

      <section className="section-card">
        <div className="section-heading">
          <span className="section-number">03</span>
          <h2>Experience & Certifications</h2>
        </div>
        <div className="content-columns">
          <div>
            <h3>Thaniya Technologies</h3>
            <p>Cybersecurity Intern</p>
            <ul>
              <li>Performed network penetration testing and web security reviews.</li>
              <li>Identified vulnerabilities and studied common attack vectors.</li>
              <li>Used Burp Suite and explored Metasploit basics.</li>
            </ul>
          </div>
          <div>
            <h3>Certifications</h3>
            <ul>
              <li>NPTEL — System and Usable Security</li>
              <li>TryHackMe — Pre-Security Path</li>
              <li>Microsoft AI Innovation</li>
              <li>Hedera Hashgraph</li>
              <li>Thaniya Technologies Internship</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-card section-inset">
        <div className="section-heading">
          <span className="section-number">04</span>
          <h2>Languages</h2>
        </div>
        <div className="language-row">
          <span>English — Fluent</span>
          <span>Malayalam — Fluent</span>
          <span>Hindi — Basic</span>
          <span>Tamil — Basic</span>
        </div>
      </section>
    </main>
  )
}

export default App
