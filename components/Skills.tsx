import { motion } from 'framer-motion'
import Skill from './Skill'
import { content } from '../lib/content';

export default function Skills() {
  const { skills } = content;

  return (
    <motion.div
    initial = {{opacity:0}}
    whileInView={{opacity:1}}
    viewport={{ once: true }}
    transition={{duration:1.5}}
    className='flex relative flex-col text-center max-w-[2000px] xl:px-10 min-h-screen pt-48 pb-10 justify-center mx-auto items-center'>
      <h2 className='absolute top-24 uppercase tracking-[20px] text-gray-500 text-2xl'>
        Skills
      </h2>

      <p className='absolute top-36 uppercase tracking-[3px] text-gray-500 text-sm px-5'>
        Tools I build with, and how well I know them
      </p>

      <ul className='grid grid-cols-4 gap-x-3 gap-y-4 sm:gap-x-6 sm:gap-y-6'>
        {skills.map((skill) => (
          <Skill key={skill.name} skill={skill} />
        ))}
      </ul>
    </motion.div>
  )
}
