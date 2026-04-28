// src/components/ProjectCard.tsx
import Image from "next/image";

export default function ProjectCard({ project, isHome }: any) {
  const boxHeight = isHome ? '200px' : '450px';
  const isVideo = project.image.endsWith('.mp4');

  return (
    <div className={`card h-100 shadow-sm border-0 dark-card ${isHome ? 'p-3' : 'p-4'}`}>
      
      <div style={{ 
        position: 'relative', 
        height: boxHeight, 
        width: '100%',
        backgroundColor: '#2c3e50',
        overflow: 'hidden',
      }}>

 {isVideo ? (
  <video 
    src={project.image} 
    autoPlay 
    loop 
    muted 
    playsInline
    className="rounded shadow-sm w-100 h-100"
    style={{ objectFit: isHome ? 'cover' : 'contain' }} 
  />
) : (
  <Image
    src={project.image}
    alt={project.title}
    fill
    className="rounded shadow-sm"
    style={{ objectFit: isHome ? 'cover' : 'contain' }} 
  />
)}
      </div>

      <div className="card-body px-0 pt-3 d-flex flex-column">
        <div className="mb-2">
          <span className="badge bg-primary" style={{ fontSize: isHome ? '0.65rem' : '0.8rem' }}>
            {project.tech}
          </span>
        </div>
        
        <h5 className={`fw-bold text-white ${isHome ? 'h6' : 'h3'}`}>
          {project.title}
        </h5>
        
        <p className="card-text text-light opacity-75 mb-3" 
           style={{ fontSize: isHome ? '0.8rem' : '1.1rem' }}>
          {project.description}
        </p>
        
        <button className={`btn btn-outline-light mt-auto w-100 ${isHome ? 'btn-sm' : 'btn-md'}`}>
          {isHome ? 'Details' : 'View Full Project Details'}
        </button>
      </div>
    </div>
  );
}