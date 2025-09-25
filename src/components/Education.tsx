import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Higher Diploma in Science in Computing',
      institution: 'CCT College',
      location: 'Dublin',
      period: '2023 - 2024',
      description: 'Advanced computing program focusing on modern software development practices and technologies.',
      highlights: [
        'Rugby Database: Console app with CRUD operations for Rugby players and teams (Java)',
        'Advanced software engineering principles',
        'Modern development methodologies',
        'Database design and management'
      ]
    },
    {
      degree: 'Bachelor\'s Degree in Software Engineering',
      institution: 'Celal Bayar University',
      location: 'Manisa',
      period: '2014 - 2019',
      description: 'Comprehensive software engineering program covering fundamental computer science concepts and practical application development.',
      highlights: [
        'Object-oriented programming and design patterns',
        'Software development lifecycle',
        'Database systems and data structures',
        'Web development technologies'
      ]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Strong academic foundation in software engineering and computing
          </p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                        <GraduationCap className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{edu.degree}</h3>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 text-gray-600 mb-4">
                      <div className="flex items-center space-x-1 mb-2 sm:mb-0">
                        <Award className="w-4 h-4" />
                        <span className="font-semibold">{edu.institution}</span>
                      </div>
                      <div className="flex items-center space-x-1 mb-2 sm:mb-0">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">{edu.description}</p>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Highlights:</h4>
                  <ul className="space-y-2">
                    {edu.highlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;