'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', level: 90, color: 'bg-blue-500' },
        { name: 'C++', level: 85, color: 'bg-blue-600' },
        { name: 'JavaScript', level: 88, color: 'bg-yellow-500' },
        { name: 'R', level: 80, color: 'bg-blue-700' },
        { name: 'SQL', level: 85, color: 'bg-orange-500' },
        { name: 'Solidity', level: 75, color: 'bg-gray-600' },
        { name: 'Assembly', level: 70, color: 'bg-purple-500' },
      ]
    },
    {
      title: 'Libraries & Tools',
      skills: [
        { name: 'Scrapy', level: 85, color: 'bg-green-600' },
        { name: 'BigQuery', level: 80, color: 'bg-blue-500' },
        { name: 'Selenium', level: 82, color: 'bg-green-500' },
        { name: 'Beautiful Soup', level: 85, color: 'bg-yellow-600' },
        { name: 'Linux', level: 80, color: 'bg-gray-800' },
        { name: 'Git', level: 88, color: 'bg-orange-600' },
        { name: 'MERN Stack', level: 85, color: 'bg-green-700' },
      ]
    },
    {
      title: 'Generative AI',
      skills: [
        { name: 'LangChain', level: 85, color: 'bg-blue-600' },
        { name: 'Agents', level: 80, color: 'bg-purple-600' },
        { name: 'LangSmith', level: 75, color: 'bg-indigo-600' },
        { name: 'RAG', level: 82, color: 'bg-pink-600' },
        { name: 'Prompt Engineering', level: 85, color: 'bg-red-600' },
        { name: 'VectorDB', level: 80, color: 'bg-green-600' },
        { name: 'LLMs', level: 85, color: 'bg-blue-700' },
      ]
    },
    {
      title: 'Web Development',
      skills: [
        { name: 'React', level: 88, color: 'bg-blue-500' },
        { name: 'Node.js', level: 85, color: 'bg-green-600' },
        { name: 'Express.js', level: 82, color: 'bg-gray-600' },
        { name: 'MongoDB', level: 85, color: 'bg-green-700' },
        { name: 'Next.js', level: 80, color: 'bg-black' },
        { name: 'Tailwind CSS', level: 85, color: 'bg-cyan-500' },
        { name: 'TypeScript', level: 80, color: 'bg-blue-600' },
      ]
    }
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Programming Languages</h3>
            <div className="flex flex-wrap gap-2">
              {['Python', 'C++', 'JavaScript', 'R', 'SQL', 'Solidity', 'Assembly'].map((skill) => (
                <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Libraries and Tools</h3>
            <div className="flex flex-wrap gap-2">
              {['Scrapy', 'BigQuery', 'Selenium', 'Beautiful Soup', 'Linux', 'Git', 'MERN Stack', 'Power BI', 'scikit-learn'].map((skill) => (
                <span key={skill} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Generative AI</h3>
            <div className="flex flex-wrap gap-2">
              {['LangChain', 'Agents', 'LangSmith', 'RAG', 'Prompt Engineering', 'VectorDB', 'LLMs', 'Fine tuning'].map((skill) => (
                <span key={skill} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-6">
            Always learning and expanding my skill set
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Machine Learning', 'Data Science', 'Web Scraping', 'Smart Contracts', 'E-commerce Development'].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200 hover:shadow-md transition-shadow duration-300"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills 