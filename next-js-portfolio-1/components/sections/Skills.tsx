"use client"
import React from 'react'
import {motion} from "framer-motion"
import { skillGroups } from '@/constants'
import { Card } from '../ui/card'

const Skills = () => {
  
  return (
    <section id='skills' className='container mx-auto px-4 py-20 scroll-mt-20'>
      <h2 className='text-3xl font-bold mb-12 text-center'><span className='text-primary'>Skills</span> & Technologies</h2>
      <motion.div
      initial={{opacity:0 , y:20}}
      animate={{opacity:1 , y:0}}
      transition={{duration:0.5}}
      className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
      >
        {
          skillGroups.map((group)=>(
            <Card
            key={group.name}
            className='p-6 hover:border-primary transition-colors'
            >
              <h3 className='font-semibold mb-4'>{group.name}</h3>
              <div className='flex flex-wrap gap-2'>
                {group.skills.map((skill) => (
                  <span key={skill} className='rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground'>
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          ))
        }
      </motion.div>
    </section>
  )
}

export default Skills
