const Projects = () => {
    const projects = [
      { name: "Taste Traverse...", link: "https://github.com/Abhishek1158" },
      { name: "Rock-Paper-Scissor...", link: "https://github.com/Abhishek1158" },
    ];
  
    return (
      <section id="projects" className="py-20 px-10 bg-gradient-to-r from-blue-500 to-purple-600">
        <h2 className="text-3xl font-bold text-center">Projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6 ">
          {projects.map((project, index) => (
            <a key={index} href={project.link} target="_blank" rel="noopener noreferrer" className="block bg-black p-6 shadow-md rounded-lg text-center hover:bg-purple-500">
              {project.name}
            </a>
          ))}
        </div>
      </section>
    );
  };
  
  export default Projects;
  