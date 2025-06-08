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
        '**Magna Cum Laude**',
        'Gold Medalist',
        '4 Bronze Medals',
        '3rd Rank in the Batch',
        'Dean\'s List 8/8 Semesters',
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

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`w-full max-w-md ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 relative">
                    {/* Timeline dot */}
                    <div className={`absolute top-8 w-4 h-4 rounded-full ${
                      exp.type === 'work' ? 'bg-blue-500' : 'bg-purple-500'
                    } border-4 border-white shadow-lg ${
                      index % 2 === 0 ? '-right-10' : '-left-10'
                    }`}></div>

                    {/* Content */}
                    <div className="flex items-start mb-4">
                      <div className={`p-2 rounded-lg mr-3 ${
                        exp.type === 'work' ? 'bg-blue-100' : 'bg-purple-100'
                      }`}>
                        {exp.type === 'work' ? (
                          <Briefcase className={`w-5 h-5 ${exp.type === 'work' ? 'text-blue-600' : 'text-purple-600'}`} />
                        ) : (
                          <GraduationCap className={`w-5 h-5 ${exp.type === 'work' ? 'text-blue-600' : 'text-purple-600'}`} />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{exp.title}</h3>
                        <p className="text-lg font-semibold text-gray-700 mb-2">{exp.company}</p>
                        <div className="flex items-center text-sm text-gray-500 mb-3">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span className="mr-4">{exp.period}</span>
                          <MapPin className="w-4 h-4 mr-1" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-start">
                          <span className="w-2 h-2 bg-gray-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className={`px-3 py-1 text-xs font-medium rounded-full ${
                            exp.type === 'work' 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-purple-100 text-purple-800'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience 