import React from 'react';
import { Code2, Database, Globe, Zap } from 'lucide-react';

const About = () => {
  const skills = [
    {
      category: 'Frontend',
      icon: Globe,
      technologies: ['React', 'Vue.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap', 'Vuetify', 'jQuery']
    },
    {
      category: 'Backend',
      icon: Code2,
      technologies: ['C#', '.NET Core', 'ASP.NET MVC', 'Web API', 'Entity Framework', 'SOAP', 'REST']
    },
    {
      category: 'Database',
      icon: Database,
      technologies: ['SQL Server', 'MySQL', 'MongoDB', 'Dapper', 'LINQ']
    },
    {
      category: 'Tools & Others',
      icon: Zap,
      technologies: ['Azure DevOps', 'Git', 'Jira', 'Visual Studio', 'VS Code', 'Docker', 'Unity']
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate Full Stack .NET Developer with over 5 years of experience building 
            scalable web applications. I specialize in creating robust solutions that serve 
            thousands of users daily, with expertise in both frontend and backend technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">My Journey</h3>
            <div className="space-y-4 text-gray-700">
              <p>
                With a Bachelor's degree in Software Engineering and a Higher Diploma in Computing, 
                I've built a strong foundation in software development principles and modern technologies.
              </p>
              <p>
                Throughout my career, I've worked with companies ranging from startups to large enterprises, 
                contributing to applications that serve hundreds of thousands of users. I'm particularly 
                passionate about creating efficient, scalable solutions using .NET technologies.
              </p>
              <p>
                I thrive in Agile environments and have experience working with cross-functional teams, 
                consistently achieving high success rates in development tests and KPI reviews.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Facts</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">5+ years of professional experience</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                <span className="text-gray-700">Applications serving 400,000+ users</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-gray-700">85% success rate in development tests</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                <span className="text-gray-700">Fluent in English & Turkish</span>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900">{skill.category}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {skill.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;