import ProjectCard from "../components/ProjectCard";

/* ProjectsPage Component displays the complete gallery of 6 projects  */
export default function ProjectsPage() {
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

  return (
    <main className="container py-5">
      <div className="border-bottom pb-3 mb-5">
        <h1 className="display-5 fw-bold">My Project Gallery</h1>
        <p className="text-muted">A collection of my work in web development and API integration.</p>
      </div>

<div className="row g-5"> 
{projects.map((project) => (
  <div className="col-12 mb-5" key={project.id}>
    <ProjectCard project={project} isHome={false} />
  </div>
))}
</div>
    </main>
  );
}