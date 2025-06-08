'use client'

import { useState, useEffect, useMemo } from 'react'
import { ChevronDown, Download, Mail, Linkedin } from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = () => {
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)
  const [typingSpeed, setTypingSpeed] = useState(150)

  const roles = useMemo(() => [
    'AI & ML Enthusiast',
    'Software Engineer',
    'Full Stack Developer',
    'Web Developer'
  ], [])

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length
      const fullText = roles[i]

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      )

      setTypingSpeed(isDeleting ? 30 : 150)

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 500)
      } else if (isDeleting && text === '') {
        setIsDeleting(false)
        setLoopNum(loopNum + 1)
      }
    }

    const timer = setTimeout(handleTyping, typingSpeed)
    return () => clearTimeout(timer)
  }, [text, isDeleting, loopNum, typingSpeed, roles])

  const scrollToAbout = () => {
    const element = document.getElementById('about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const downloadCV = () => {
    window.open('/Resume.pdf', '_blank')
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Hi, I&apos;m{' '}
            <span className="gradient-text">
              Muhammad Wahid
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl md:text-4xl text-gray-700 mb-8 h-12"
        >
          I&apos;m a <span className="text-blue-600 font-semibold">{text}</span>
          <span className="animate-pulse">|</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto"
        >
          Enthusiastic about the potential of AI, Data Science, and Machine Learning. 
          I am motivated to apply my skills and knowledge to drive impactful insights and foster advancements in these dynamic fields.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <button
            onClick={scrollToContact}
            className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center"
          >
            <Mail className="w-5 h-5 mr-2" />
            Contact Me
          </button>
          <button
            onClick={downloadCV}
            className="w-full sm:w-auto bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-300 flex items-center justify-center border border-blue-600"
          >
            <Download className="w-5 h-5 mr-2" />
            Download CV
          </button>
          <a
            href="https://www.linkedin.com/in/muhammad-wahid-7399/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#0077B5] text-white px-8 py-3 rounded-lg hover:bg-[#006399] transition-colors duration-300 flex items-center justify-center"
          >
            <Linkedin className="w-5 h-5 mr-2" />
            LinkedIn
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          onClick={scrollToAbout}
        >
          <ChevronDown className="w-8 h-8 text-gray-600 animate-bounce" />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero 