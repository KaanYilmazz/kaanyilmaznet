import React from 'react';
import { Calendar, MapPin, Building } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Web Developer (Part-time)',
      company: 'SHA Yazilim',
      location: 'Izmir',
      period: 'October 2024 - April 2025',
      description: 'SHA Software, founded in 2014, is an IT company operating in Izmir that has channeled the synergy created by the combination of experts in the fields of Law and Software to produce advanced, effective and solution-oriented projects.',
      achievements: [
        'Redesigned and recoded the main company website and subsidiary websites to improve functionality, aesthetics, and user experience',
        'Utilized .NET technologies for development, ensuring robust and scalable solutions'
      ],
      technologies: ['.NET', 'Web Development', 'UI/UX Design']
    },
    {
      title: 'Fullstack .NET Developer',
      company: 'UNIVERA',
      location: 'Izmir',
      period: 'October 2021 - November 2022',
      description: 'Univera is a software company that offers solutions to companies from the production stage to after-sales services. Developer member of the successfully implemented Scrum system where Analysis, Development and Testing teams are divided into departments.',
      achievements: [
        'Maintained the company\'s main application, which supports over 50,000 daily users',
        'Achieved 85% success rate in development tests and excelled in quarterly KPI reviews',
        'Utilized Azure DevOps and TFS for project management and collaboration within an Agile Scrum team',
        'Contributed to cross-functional development teams focused on analysis, development, and testing'
      ],
      technologies: ['C#', 'VB', 'WebForms', 'JavaScript', 'HTML', 'CSS', 'AJAX', 'jQuery', 'Bootstrap', 'Azure DevOps', 'TFS']
    },
    {
      title: 'Fullstack .NET Developer',
      company: 'Teleperformance',
      location: 'Istanbul',
      period: 'December 2020 - October 2021',
      description: 'Teleperformance is a multichannel company headquartered in France. The company provides customer acquisition management, customer care, technical support, debt collection, social media services, and other services.',
      achievements: [
        'Designed, developed and maintained applications serving 400,000 users',
        'Engineered web applications increasing user engagement by 50% and reducing bounce rates by 20%',
        'Collaborated on Web API and Windows Services for private clients',
        'Reviewed Figma designs with the software team for implementation'
      ],
      technologies: ['C#', '.NET Framework Core', 'MVC', 'Entity Framework', 'Web API', 'Vue.js', 'KendoUI', 'ASP Boilerplate IO', 'MongoDB', 'REST', 'SOAP']
    },
    {
      title: 'C# Integration Developer',
      company: 'Zirve',
      location: 'Izmir',
      period: 'February 2019 - December 2020',
      description: 'Zirve is a software company specialized in juristic applications since 1994. Part of the software team of a large company managed with a startup mentality.',
      achievements: [
        'Designed, developed and maintained WPF and Windows Form applications',
        'Participated in frontend development of a large project connecting UYAP, the Turkish State Portal for Lawyers',
        'Used Git and Jira for project management and tracking'
      ],
      technologies: ['C#', 'WPF', 'Windows Forms', 'MySQL', 'TypeScript', 'Vue.js', 'Vuetify', 'REST', 'SOAP']
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Over 5 years of experience building scalable applications and working with diverse teams
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                    <div className="flex items-center space-x-4 text-gray-600 mb-4">
                      <div className="flex items-center space-x-1">
                        <Building className="w-4 h-4" />
                        <span className="font-semibold">{exp.company}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">{exp.description}</p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Achievements:</h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 text-sm rounded-full border border-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;