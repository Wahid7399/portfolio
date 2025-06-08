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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(`${category.title}-${skill.name}`)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="cursor-pointer"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 font-medium">{skill.name}</span>
                      <span className={`text-sm font-semibold px-2 py-1 rounded-full text-white ${skill.color} transition-opacity duration-300 ${
                        hoveredSkill === `${category.title}-${skill.name}` ? 'opacity-100' : 'opacity-70'
                      }`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 + skillIndex * 0.1 }}
                        viewport={{ once: true }}
                        className={`h-full rounded-full ${skill.color} transition-all duration-300 ${
                          hoveredSkill === `${category.title}-${skill.name}` ? 'shadow-lg scale-y-110' : ''
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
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