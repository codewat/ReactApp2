import Link from "next/link";
import ProjectCard from "./components/ProjectCard"; 


const projects = [
  {
    id: 1,
    title: "Massage Therapy Clinic Website",
    description: "A professional booking platform with a Zen-inspired design, service gallery, and admin dashboard for client management.",
    image: "/images/massage.jpg",
    tech: "Angular, PHP, MySQL"
  },
  {
    id: 2,
    title: "Workout Tracker App",
    description: "A fitness application focused on hypertrophy, allowing users to track 3-day superset routines, sets, and reps.",
    image: "/images/workout.jpg",
    tech: "Angular, TypeScript"
  },
  {
    id: 3,
    title: "Student Management API",
    description: "A full-stack CRUD application connecting a Next.js frontend to a custom PHP backend for student record management.",
    image: "/images/student-api.jpg",
    tech: "Next.js, PHP, Axios"
  },
  {
    id: 4,
    title: "Coffee Shop POS System",
    description: "An intuitive ordering system for a coffee shop, managing menu items and daily transactions.",
    image: "/images/coffee.jpg",
    tech: "React, Bootstrap"
  },
  {
    id: 5,
    title: "Tech Meetup Event Planner",
    description: "An management tool for tech meetups using Angular Material components and a JSON server for mock data.",
    image: "/images/events.jpg",
    tech: "Angular, JSON Server"
  },
  {
    id: 6,
    title: "Audio Gear Configurator",
    description: "A tool for audio engineers to map out mixer inputs, DI boxes, and PA system connectivity for live sound.",
    image: "/images/audio.jpg",
    tech: "React, TypeScript"
  }
];

/* homepage component  */
export default function HomePage() {
  return (
    <main className="container py-5">
      
{/* HERO SECTION */}
<div className="position-relative p-5 mb-5 rounded-4 shadow-lg text-center text-white overflow-hidden" 
     style={{ 
       background: 'linear-gradient(135deg, #2f3640 0%, #1e272e 100%)',
       border: '1px solid rgba(255,255,255,0.1)'
     }}>
  
  {/* Decorative Background Glow (Optional: para naay depth) */}
  <div className="position-absolute top-0 start-0 w-100 h-100" 
       style={{ 
         background: 'radial-gradient(circle at 50% 50%, rgba(52, 152, 219, 0.1) 0%, transparent 70%)',
         zIndex: 0
       }}></div>

  <div className="position-relative" style={{ zIndex: 1 }}>
    {/* Profile Badge / Intro */}
    <span className="badge rounded-pill bg-primary mb-3 px-3 py-2 text-uppercase tracking-wider" 
          style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>
      Available for Projects
    </span>

    <h1 className="display-3 fw-bold mb-3">
      Hello, I am <span className="text-primary">Cemar Watin</span>
    </h1>

    <div className="mx-auto bg-primary mb-4" style={{ height: '5px', width: '80px', borderRadius: '10px' }}></div>

    <p className="lead mx-auto mb-4 opacity-75" style={{ maxWidth: '700px', fontSize: '1.25rem' }}>
      A passionate <span className="text-white fw-semibold">Web Developer</span> specializing in 
      React, Next.js, and Full-Stack applications. I build clean, scalable, and database-driven solutions.
    </p>

    <div className="d-flex justify-content-center gap-3 mt-2">
      <Link href="/projects" className="btn btn-outline-light btn-lg px-5 py-3 shadow-sm fw-bold">
        View My Work
      </Link>
      <Link href="/contact" className="btn btn-outline-light btn-lg px-5 py-3 fw-bold">
        Let's Talk
      </Link>
    </div>
  </div>
</div>

      {/* FEATURED PROJECTS SECTION */}
      <h2 className="mb-4 text-primary">Featured Projects</h2>

<div className="row g-4">
{projects.slice(0, 3).map((project) => (
  <div className="col-md-6 col-lg-4" key={project.id}>
    <ProjectCard project={project} isHome={true} /> {/* Added isHome={true} */}
  </div>
))}
</div>

    </main>
  );
}