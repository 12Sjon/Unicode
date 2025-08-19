import React from 'react';
import { ExternalLink, Calendar, Users } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: 'Federal Data Management System',
      description: 'Comprehensive data management platform for a major federal agency, handling sensitive information with advanced security protocols.',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Government',
      duration: '18 months',
      team: '12 developers',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS']
    },
    {
      title: 'Enterprise Resource Planning',
      description: 'Custom ERP solution for a Fortune 500 company, integrating multiple departments and streamlining operations.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Enterprise',
      duration: '24 months',
      team: '15 developers',
      technologies: ['Angular', 'Java Spring', 'Oracle', 'Azure']
    },
    {
      title: 'Healthcare Management Portal',
      description: 'HIPAA-compliant healthcare management system serving multiple hospitals and clinics across the region.',
      image: 'https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Healthcare',
      duration: '15 months',
      team: '10 developers',
      technologies: ['Vue.js', '.NET Core', 'SQL Server', 'Docker']
    },
    {
      title: 'Defense Logistics Platform',
      description: 'Mission-critical logistics and supply chain management system for defense contractors.',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Defense',
      duration: '20 months',
      team: '18 developers',
      technologies: ['React', 'Python', 'MongoDB', 'Kubernetes']
    },
    {
      title: 'Financial Analytics Dashboard',
      description: 'Real-time financial analytics and reporting platform for investment management firm.',
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Finance',
      duration: '12 months',
      team: '8 developers',
      technologies: ['React', 'Python', 'Redis', 'AWS Lambda']
    },
    {
      title: 'Education Management System',
      description: 'Comprehensive student information system for large university with 50,000+ students.',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Education',
      duration: '16 months',
      team: '14 developers',
      technologies: ['Angular', 'Node.js', 'MySQL', 'Google Cloud']
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Portfolio</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing our expertise through successful projects across government, enterprise, and specialized sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200">
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    {project.category}
                  </span>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors cursor-pointer" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-2" />
                    Duration: {project.duration}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="w-4 h-4 mr-2" />
                    Team size: {project.team}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;