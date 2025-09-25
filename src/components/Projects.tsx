import React from 'react';
import { ExternalLink, Github, Globe } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Quicker Than Mail',
      description: 'A practical chat application that allows you to share files without logging in. Built with .NET and HTML, focusing on simplicity and user experience.',
      technologies: ['.NET', 'HTML', 'CSS', 'JavaScript', 'File Sharing'],
      liveUrl: 'http://quickerthanmail.com/',
      features: [
        'Real-time messaging without registration',
        'Secure file sharing capabilities',
        'Clean and intuitive user interface',
        'Cross-platform compatibility'
      ]
    },
    {
      title: 'Kremma Roster Maker',
      description: 'A comprehensive website that helps managers in small businesses create and manage employee rosters efficiently. Built with modern React and Firebase.',
      technologies: ['React', 'Vite', 'HTML', 'Firebase', 'CSS', 'JavaScript'],
      liveUrl: 'https://kremmarostermaker.com/',
      features: [
        'Drag-and-drop roster creation',
        'Employee availability tracking',
        'Automated scheduling algorithms',
        'Real-time collaboration features'
      ]
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio website showcasing my professional experience, skills, and projects. Built with modern web technologies for optimal performance.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive Design'],
      liveUrl: 'https://kaanyilmaz.net', 
      features: [
        'Responsive design for all devices',
        'Modern UI/UX with smooth animations',
        'SEO optimized structure',
        'Fast loading performance'
      ]
    },
    {
      title: 'Rugby Database',
      description: 'Console application for managing rugby players and teams with full CRUD operations. Developed as part of Higher Diploma coursework.',
      technologies: ['Java', 'Database Management', 'CRUD Operations'],
      features: [
        'Complete player management system',
        'Team organization and statistics',
        'Data persistence and retrieval',
        'Command-line interface'
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of my recent work, demonstrating expertise in full-stack development and modern web technologies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <div className="flex space-x-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors duration-200"
                        title="View Live Project"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 text-sm rounded-full hover:from-blue-100 hover:to-purple-100 hover:text-blue-700 transition-all duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.liveUrl && (
                  <div className="mt-6">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      <Globe className="w-4 h-4" />
                      <span>View Live Project</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Want to see more of my work or discuss a potential collaboration?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <span>Let's Work Together</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;