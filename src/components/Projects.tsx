'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ExternalLink, Github, Eye } from 'lucide-react'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All')

  const projects = [
    {
      id: 1,
      title: 'AI Incubator Pedagogical Partnership',
      description: 'Created an application auto-lab grader to automate the process of grading lab tasks and compared this approach with human grading. This project was developed in collaboration with LLI, LUMS.',
      image: '/images/projects/ai-grader.jpg',
      imageAlt: 'AI Lab Grader Interface',
      technologies: ['AI', 'Automation', 'Education Technology', 'Machine Learning'],
      category: 'AI/ML',
      github: 'https://github.com/Wahid7399',
      live: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Automated Smart Contract Testing using LLMs',
      description: 'Conducting pioneering research and development to establish an innovative methodology for generating test invariants for Solidity smart contracts using Large Language Models, with a specific emphasis on efficiently generating effective and executable test invariants. The project involves an intensive focus on optimizing large language models to yield superior results in identifying and addressing vulnerabilities within code.',
      image: '/images/projects/smart-contract.jpg',
      imageAlt: 'Smart Contract Testing Interface',
      technologies: ['LLMs', 'Solidity', 'Smart Contracts', 'Testing'],
      category: 'AI/ML',
      github: 'https://github.com/Wahid7399',
      live: '#',
      featured: true
    },
    {
      id: 3,
      title: 'E-commerce Website',
      description: 'Crafted an E-commerce website using the MERN Stack, blending powerful backend capabilities with a dynamic frontend interface. Efficiently managing product listings and user accounts, it promises a seamless shopping journey for customers.',
      image: '/images/projects/ecommerce.jpg',
      imageAlt: 'E-commerce Website Interface',
      technologies: ['MERN Stack', 'Node.js', 'React', 'MongoDB'],
      category: 'Full Stack',
      github: 'https://github.com/Wahid7399',
      live: '#',
      featured: true
    },
    {
      id: 4,
      title: 'Decentralized Autonomous Organization',
      description: 'Built with Next.js and Solidity, Users can create proposals, which are then voted on by others. Smart contract automates NFT purchase upon consensus.',
      image: '/images/projects/dao.jpg',
      imageAlt: 'DAO Interface with Voting System',
      technologies: ['Next.js', 'Solidity', 'Smart Contracts', 'NFTs'],
      category: 'Blockchain',
      github: 'https://github.com/Wahid7399',
      live: '#',
      featured: false
    },
    {
      id: 5,
      title: 'Heart Attack Analysis and Prediction',
      description: 'Developed a heart attack prediction model in R and utilized Node.js with EJS interface for proactive healthcare measures, ensuring accurate risk assessment and interventions.',
      image: '/images/projects/heart-prediction.jpg',
      imageAlt: 'Heart Attack Prediction Dashboard',
      technologies: ['R', 'Node.js', 'EJS', 'Machine Learning'],
      category: 'AI/ML',
      github: 'https://github.com/Wahid7399',
      live: '#',
      featured: false
    }
  ]

  const categories = ['All', 'AI/ML', 'Full Stack', 'Blockchain']

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            A showcase of my work and the technologies I love to use
          </p>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 border border-gray-300 hover:border-blue-600 hover:text-blue-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              layout
              className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group ${
                project.featured ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Project image */}
              <div className="relative overflow-hidden">
                <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                  <Eye className="w-16 h-16 text-gray-400" />
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white rounded-full text-gray-900 hover:bg-gray-100 transition-colors duration-300"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white rounded-full text-gray-900 hover:bg-gray-100 transition-colors duration-300"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                {project.featured && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </div>
                )}
              </div>

              {/* Project content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-300"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-blue-600 hover:text-blue-700 transition-colors duration-300"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-6">
            Want to see more of my work?
          </p>
          <a
            href="https://github.com/Wahid7399"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
          >
            <Github className="w-5 h-5 mr-2" />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects 