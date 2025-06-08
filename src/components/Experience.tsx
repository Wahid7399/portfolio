'use client'

import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      type: 'work',
      title: 'Teaching Fellow',
      company: 'Lahore University of Management Sciences (LUMS)',
      location: 'Lahore',
      period: 'July 2024 - Current',
      description: [
        'Instructed the Computational Problem Solving course to over 470 students',
        'Designed and conducted comprehensive assessments, providing detailed evaluations and feedback',
        'Instructed Introduction to Programming to 350 students'
      ],
      technologies: ['Teaching', 'Problem Solving', 'Programming', 'Assessment']
    },
    {
      type: 'work',
      title: 'Software Engineer Intern',
      company: 'Qbatch',
      location: 'Faisalabad',
      period: 'June 2023 - July 2023',
      description: [
        'Completed Intern, specializing in Web Scraping and MERN stack, with Git skills for code management',
        'Developed and implemented web scraping solutions for real time projects using Scrapy and Scrapy Redis'
      ],
      technologies: ['Scrapy', 'Scrapy Redis', 'MERN Stack', 'Git']
    },
    {
      type: 'work',
      title: 'MERN Stack Intern',
      company: 'NETIXSOL',
      location: 'Faisalabad',
      period: 'July 2022 - August 2022',
      description: [
        'Completed MERN stack internship, developed scalable Node.js and Express.js backend systems for efficient APIs',
        'Designed MongoDB databases, demonstrating proficiency in NoSQL structures',
        'Executed end-to-end development for e-commerce projects using MERN Stack'
      ],
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'React']
    },
    {
      type: 'work',
      title: 'Teacher Assistant',
      company: 'National University of Computer and Emerging Sciences',
      location: 'Faisalabad',
      period: 'August 2021 - January 2022',
      description: [
        'Assisted in teaching Digital Logic Design, conducted reviews, facilitated problem-solving, and aided exam prep',
        'Provided assignment guidance, evaluated student performance, and fostered a supportive learning environment'
      ],
      technologies: ['Digital Logic Design', 'Teaching', 'Problem Solving']
    },
    {
      type: 'education',
      title: 'Bachelor of Science in Computer Science',
      company: 'FAST-NUCES Chiniot - Faisalabad Campus',
      location: 'Faisalabad',
      period: 'August 2020 - June 2024',
      description: [
        'CGPA: 3.78/4',
        'Gold Medalist',
        '3 Bronze Medals',
        '5th Rank in the Batch',
        'Dean\'s List 7/7 Semesters',
        'CODEWARS competition Winner',
        '1st Position in Fast Problem Solving Challenge',
        '13th Position Nationwide in ICPC Regional Asia Topi',
        '10th Position Nationwide in Centralized Test by HEC'
      ],
      technologies: ['Computer Science', 'Problem Solving', 'Data Structures', 'Algorithms']
    }
  ]

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional experience and educational background that shaped my career
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Teaching Fellow</h3>
                  <p className="text-blue-600 dark:text-blue-400">Lahore University of Management Sciences (LUMS)</p>
                </div>
                <p className="text-gray-600 dark:text-gray-400">July 2024 - Current</p>
              </div>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                <li>Instructed the Computational Problem Solving course to over 470 students</li>
                <li>Designed and conducted comprehensive assessments, providing detailed evaluations and feedback</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Software Engineer Intern</h3>
                  <p className="text-blue-600 dark:text-blue-400">Qbatch, Faisalabad</p>
                </div>
                <p className="text-gray-600 dark:text-gray-400">June 2023 - July 2023</p>
              </div>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                <li>Completed Intern, specializing in Web Scraping and MERN stack, with Git skills for code management</li>
                <li>Developed and implemented web scraping solutions for real time projects using Scrapy and Scrapy Redis</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">MERN Stack Intern</h3>
                  <p className="text-blue-600 dark:text-blue-400">NETIXSOL, Faisalabad</p>
                </div>
                <p className="text-gray-600 dark:text-gray-400">July 2022 - August 2022</p>
              </div>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                <li>Completed MERN stack internship, developed scalable Node.js and Express.js backend systems for efficient APIs</li>
                <li>Designed MongoDB databases, demonstrating proficiency in NoSQL structures</li>
                <li>Executed end-to-end development for e-commerce projects using MERN Stack</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience 