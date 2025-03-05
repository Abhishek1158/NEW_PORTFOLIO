const Skills = () => {
  const skills = [
    "HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "C", "C++", "Java", "Node.js", "MongoDB"
  ];

  return (
    <section id="skills" className="py-20 px-8 bg-gradient-to-r from-blue-500 to-purple-600">
      <h2 className="text-4xl font-bold text-center text-gray-800">My Skills</h2>
      <p className="text-center text-lg text-gray-600 mt-2">Technologies I've worked with</p>
      
      <div className="flex flex-wrap justify-center gap-6 mt-6">
        {skills.map((skill, index) => (
          <div key={index} className="px-6 py-3 bg-white text-gray-900 font-semibold text-lg rounded-lg shadow-lg border border-gray-300 hover:scale-110 transition-transform duration-300 flex items-center gap-2 hover:bg-purple-500">
            <i className={`bx bxl-${skill.toLowerCase()} text-2xl text-blue-500`}></i>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
