
"use client";

export default function ContactPage() {
  return (
    <main className="container py-5">
      <div className="row justify-content-center g-5">
        
        {/* LEFT SIDE: Social Media & Contact Info */}
<div className="col-lg-4">
  <div className="mb-4">
    <h1 className="fw-bold text-primary display-5">Let's Connect</h1>
    <p className="text-muted">
      Follow me on my social media platforms or check out my repositories on GitHub.
    </p>
  </div>

  <div className="d-flex flex-column gap-3">
    {/* GITHUB */}
    <a href="https://github.com/yourusername" target="_blank" className="text-decoration-none">
      <div className="card border-0 shadow-sm p-3 bg-dark text-white d-flex flex-row align-items-center gap-3 shadow-hover">
        <div style={{ fontSize: '1.5rem' }}>github</div>
        <div>
          <h6 className="mb-0 fw-bold">GitHub</h6>
          <p className="mb-0 small opacity-75">Check my code repositories</p>
        </div>
      </div>
    </a>

    {/* FACEBOOK */}
    <a href="https://facebook.com/yourusername" target="_blank" className="text-decoration-none">
      <div className="card border-0 shadow-sm p-3 text-white d-flex flex-row align-items-center gap-3" style={{ backgroundColor: '#1877F2' }}>
        <div style={{ fontSize: '1.5rem' }}>facebook</div>
        <div>
          <h6 className="mb-0 fw-bold">Facebook</h6>
          <p className="mb-0 small opacity-75">Connect with me</p>
        </div>
      </div>
    </a>

    {/* INSTAGRAM */}
    <a href="https://instagram.com/yourusername" target="_blank" className="text-decoration-none">
      <div className="card border-0 shadow-sm p-3 text-white d-flex flex-row align-items-center gap-3" style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}>
        <div style={{ fontSize: '1.5rem' }}>instagram</div>
        <div>
          <h6 className="mb-0 fw-bold">Instagram</h6>
          <p className="mb-0 small opacity-75">Life updates</p>
        </div>
      </div>
    </a>

    {/* YOUTUBE */}
    <a href="https://youtube.com/yourchannel" target="_blank" className="text-decoration-none">
      <div className="card border-0 shadow-sm p-3 text-white d-flex flex-row align-items-center gap-3" style={{ backgroundColor: '#FF0000' }}>
        <div style={{ fontSize: '1.5rem' }}>YouTube</div>
        <div>
          <h6 className="mb-0 fw-bold">YouTube</h6>
          <p className="mb-0 small opacity-75">Watch my tech videos</p>
        </div>
      </div>
    </a>
  </div>
</div>

        {/* RIGHT SIDE: The Form */}
        <div className="col-lg-6">
          <form className="card p-4 shadow-lg border-0 dark-card text-white">
            <h3 className="mb-4 fw-bold">Send me a message</h3>
            
            <div className="mb-3">
              <label className="form-label small opacity-75">Your Name</label>
              <input 
                className="form-control bg-dark border-secondary text-white" 
                style={{ backgroundColor: '#2d3436 !important' }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small opacity-75">Email Address</label>
              <input 
                type="email"
                className="form-control bg-dark border-secondary text-white" 
                placeholder="juan@example.com"
              />
            </div>

            <div className="mb-3">
              <label className="form-label small opacity-75">Message</label>
              <textarea 
                className="form-control bg-dark border-secondary text-white" 
                rows={5}
                placeholder="What's on your mind?"
              ></textarea>
            </div>

              <button 
                className="btn btn-primary btn-lg w-100 shadow-sm mt-3 fw-bold" 
                type="button"
                onClick={() => alert("Thank you! Your message has been received. I'll get back to you soon! 🚀")}
              >
                Send Message 🚀
              </button>
          </form>
        </div>

      </div>
    </main>
  );
}