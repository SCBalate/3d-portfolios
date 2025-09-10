import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);

 
  const projects = [
    {
      ref: rydeRef,
      title: 'Photographer Portfolio',
      description: 'An elegant, user-friendly Photographer Portfolio built with React & TailwindCSS to highlight creativity and style.',
      image: '/images/coollens.png',
      bgColor: '#FFD8A8',
      link: 'https://coollens.netlify.app' 
    },
    {
      ref: libraryRef,
      title: 'Coming soon...',
      description: 'Project under development',
      image: '/images/project2.png',
      bgColor: '#FFEFDB',
      link: ''
    },
    {
      ref: ycDirectoryRef,
      title: 'Coming soon...',
      description: 'Project under development',
      image: '/images/project3.png',
      bgColor: '#FFE7EB',
      link: ''
    }
  ];

  const handleProjectClick = (link) => {
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    const cards = projects.map(project => project.ref.current);

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          {/* First Project (Featured) */}
          <div 
            ref={projects[0].ref} 
            className={`first-project-wrapper group ${projects[0].link ? 'cursor-pointer' : 'cursor-default'}`}
            onClick={() => handleProjectClick(projects[0].link)}
          >
            <div 
              className="image-wrapper rounded-xl transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1"
              style={{ backgroundColor: projects[0].bgColor }}
            >
              <img
                src={projects[0].image}
                alt={projects[0].title}
                className="p-3.5 rounded-md transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="text-content">
              <h2 className="transition-colors duration-300 group-hover:text-primary-400">
                {projects[0].description}
              </h2>
              {projects[0].link && (
                <div className="mt-2 text-sm text-primary-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Click to view project →
                </div>
              )}
            </div>
          </div>

         
          <div className="project-list-wrapper overflow-hidden">
            {projects.slice(1).map((project, index) => (
              <div 
                key={index} 
                ref={project.ref} 
                className={`project group ${project.link ? 'cursor-pointer' : 'cursor-default'}`}
                onClick={() => handleProjectClick(project.link)}
              >
                <div 
                  className="image-wrapper transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1"
                  style={{ backgroundColor: project.bgColor }}
                >
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h2 className="transition-colors duration-300 group-hover:text-primary-400">
                  {project.title}
                </h2>
                {project.link && (
                  <div className="mt-1 text-xs text-primary-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View Project →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
