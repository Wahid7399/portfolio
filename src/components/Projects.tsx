'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ExternalLink, Github, Eye } from 'lucide-react'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All')

  const projects = [
    {
      id: 1,
      title: 'Automated Smart Contract Testing using LLMs',
      description: 'Conducting pioneering research and development to establish an innovative methodology for generating test invariants for Solidity smart contracts using Large Language Models, with a specific emphasis on efficiently generating effective and executable test invariants. The project involves an intensive focus on optimizing large language models to yield superior results in identifying and addressing vulnerabilities within code.',
      image: '/api/placeholder/400/250',
      technologies: ['LLMs', 'Solidity', 'Smart Contracts', 'Testing'],
      category: 'AI/ML',
      github: 'https://github.com/Wahid7399',
      live: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Automated Quiz Generation App',
      description: 'Developed app using Python, Streamlit, LangChain, Supabase, and OpenAI. It converts PDFs into interactive quizzes. The integrated chatbot offers real-time assistance, enhancing user engagement while providing instant clarification on quiz queries.',
      image: '/api/placeholder/400/250',
      technologies: ['Python', 'Streamlit', 'LangChain', 'Supabase', 'OpenAI'],
      category: 'AI/ML',
      github: 'https://github.com/Wahid7399',
      live: '#',
      featured: true
    },
    {
      id: 3,
      title: 'E-commerce Website',
      description: 'Crafted an E-commerce website using the MERN Stack, blending powerful backend capabilities with a dynamic frontend interface. Efficiently managing product listings and user accounts, it promises a seamless shopping journey for customers.',
      image: '/api/placeholder/400/250',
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
      image: '/api/placeholder/400/250',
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
      image: '/api/placeholder/400/250',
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">AI Incubator Pedagogical Partnership (LLI, LUMS)</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Created an application auto-lab grader to automate the process of grading lab tasks and compared this approach with human grading.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Automated Smart Contract Testing using LLMs (R&D)</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Conducting pioneering research to establish an innovative methodology for generating test invariants for Solidity smart contracts using Large Language Models, with a specific emphasis on efficiently generating effective and executable test invariants.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Automated Quiz Generation App</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Developed app using Python, Streamlit, LangChain, Supabase, and OpenAI. It converts PDFs into interactive quizzes. The integrated chatbot offers real-time assistance, enhancing user engagement while providing instant clarification on quiz queries.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">ECG Data Analysis</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Undertook a comprehensive analysis of a large-scale 12-lead electrocardiogram (ECG) database aimed at arrhythmia study. The project involved various stages including data extraction, data cleaning, dimensionality reduction, and data visualization.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Heart Attack Analysis and Prediction</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Developed a heart attack prediction model in R and utilized Node.js with EJS interface for proactive healthcare measures, ensuring accurate risk assessment and interventions.
            </p>
          </motion.div>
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