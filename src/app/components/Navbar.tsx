import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" href="/">
          My Portfolio
        </Link>

        <div className="d-flex gap-3">
          <Link className="nav-link text-white" href="/">Home</Link>
          <Link className="nav-link text-white" href="/projects">Projects</Link>
          <Link className="nav-link text-white" href="/about">About</Link>
          <Link className="nav-link text-white" href="/contact">Contact</Link>
          <Link className="btn btn-warning btn-sm" href="/login">Admin Login</Link>
        </div>
      </div>
    </nav>
  );
}