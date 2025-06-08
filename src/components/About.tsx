'use client'

import { motion } from 'framer-motion'
import { User, Code, Coffee, Award } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Code, number: '3.78', label: 'CGPA' },
    { icon: Award, number: '1', label: 'Gold Medal' },
    { icon: Award, number: '3', label: 'Bronze Medals' },
    { icon: User, number: '5th', label: 'Batch Rank' },
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get to know more about who I am, what I do, and what skills I have
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">My Story</h3>
            <div className="space-y-4 text-gray-600">
              <p>
                I'm a passionate Full Stack Developer with a love for creating digital experiences 
                that make a difference. My journey in tech began several years ago, and since then, 
                I've been dedicated to crafting clean, efficient, and user-friendly applications.
              </p>
              <p>
                I specialize in modern web technologies including React, Node.js, and TypeScript. 
                I believe in writing clean, maintainable code and staying up-to-date with the latest 
                industry trends and best practices.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community.
              </p>
            </div>

            <div className="mt-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">What I Do</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Frontend Development (React, Next.js, Vue.js)
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Backend Development (Node.js, Express, Python)
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Database Design (MongoDB, PostgreSQL, MySQL)
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  UI/UX Design & Prototyping
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-300">
                Enthusiastic about the potential of AI, Data Science, and Web Development, I am motivated to apply my skills and
                knowledge to drive impactful insights and foster advancements in these dynamic fields.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold mb-2">Education</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    <span className="font-semibold">FAST-NUCES</span><br />
                    Bachelor of Science in Computer Science<br />
                    Magna Cum Laude, June 2024<br />
                    CGPA: 3.78/4
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold mb-2">Key Achievements</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300">
                    <li>Gold Medalist</li>
                    <li>4 Bronze Medals</li>
                    <li>3rd Rank in the Batch</li>
                    <li>Dean's List 8/8 Semesters</li>
                    <li>CODEWARS competition Winner</li>
                    <li>1st Position in Fast Problem Solving Challenge</li>
                    <li>13th Position Nationwide in ICPC Regional Asia Topi</li>
                    <li>10th Position Nationwide in Centralized Test by HEC</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl text-center hover:shadow-lg transition-shadow duration-300"
              >
                <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h4 className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</h4>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About 