export default function AboutPage() {
  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          
          {/* HEADER SECTION */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary">About Me</h1>
            <div className="mx-auto bg-primary" style={{ height: '4px', width: '60px' }}></div>
          </div>

          <div className="row g-4">
            {/* BIO SECTION */}
            <div className="col-md-7">
              <div className="card h-100 border-0 shadow-sm p-4 bg-light">
                <h3 className="h4 mb-3">🚀 My Journey</h3>
                <p className="lead text-muted" style={{ fontSize: '1.1rem' }}>
                  I am a passionate aspiring developer currently mastering <strong>Full-Stack Web Development</strong>. 
                </p>
                <p>
                  My main focus is building robust applications that seamlessly integrate modern 
                  frontends with secure backend APIs and databases. I love solving problems through 
                  clean code and intuitive user interfaces.
                </p>
                <p>
                  Current Goal: To master <strong>Next.js</strong> and <strong>PHP/MySQL</strong> to create 
                  scalable, database-driven applications.
                </p>
              </div>
            </div>

            {/* SKILLS SECTION */}
            <div className="col-md-5">
              <div className="card h-100 border-0 shadow-sm p-4">
                <h3 className="h4 mb-3">🛠️ Technical Skills</h3>
                
                <div className="mb-3">
                  <h6 className="fw-bold mb-1">Frontend</h6>
                  <p className="text-muted">React, Next.js, Angular, TypeScript, Bootstrap</p>
                </div>

                <div className="mb-3">
                  <h6 className="fw-bold mb-1">Backend & Database</h6>
                  <p className="text-muted">PHP, MySQL, REST APIs, JSON Server</p>
                </div>

                <div>
                  <h6 className="fw-bold mb-1">Tools</h6>
                  <p className="text-muted">Git, GitHub, VS Code, Postman</p>
                </div>
              </div>
            </div>
          </div>

          {/* QUOTE OR CALL TO ACTION */}
          <div className="text-center mt-5 p-4 bg-dark text-white rounded shadow">
            <p className="mb-0 fst-italic">
              "Building the web, one component at a time."
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}