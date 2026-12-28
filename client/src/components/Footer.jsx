export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="wordmark">
          John Lester <em>Camit</em>
        </p>
        <div className="footer-row">
          <span>© {new Date().getFullYear()} John Lester Camit · Calamba City, Philippines</span>
          <nav aria-label="Footer">
            <a href="mailto:johnlestercamit@gmail.com">Email</a>
            <a href="https://github.com/JohnLesterC" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/john-lester-camit" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://calendly.com/johnlestercamit/let-s-meet" target="_blank" rel="noopener noreferrer">Book a call</a>
            <a href="./john-lester-camit-resume.html" target="_blank" rel="noopener noreferrer">Resume</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
