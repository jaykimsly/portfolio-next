import { SkillEntry } from '../data/types';

type Props = {
    skill: SkillEntry;
};

// No per-icon slide-in: icons that start off-screen on a phone never register as "in view" and stay hidden.
export default function Skill({ skill }: Props) {
  return (
    <li className='group flex flex-col items-center gap-2' tabIndex={0} aria-label={`${skill.name}, ${skill.proficiency}%`}>
        <div className='relative'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={skill.icon}
                alt=""
                loading='lazy'
                className='rounded-full border border-gray-500 object-cover w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 xl:w-28 xl:h-28
                 filter group-hover:grayscale group-focus:grayscale transition duration-300 ease-in-out'
            />
            <div aria-hidden className='absolute inset-0 opacity-0 group-hover:opacity-80 group-focus:opacity-80 transition duration-300
                            ease-in-out group-hover:bg-white group-focus:bg-white rounded-full'>
                <div className='flex items-center justify-center h-full text-black'>
                    <p className='text-base sm:text-2xl font-bold'>{skill.proficiency}%</p>
                </div>
            </div>
        </div>
        <div aria-hidden className='w-16 sm:w-20 md:w-24 xl:w-28'>
            <p className='text-[10px] sm:text-xs text-gray-300 leading-tight break-words min-h-[2.5em] sm:min-h-0'>{skill.name}</p>
            <div className='mt-1 h-1 rounded-full bg-gray-700 overflow-hidden'>
                <div className='h-full bg-[#F7AB0A]/80' style={{ width: `${skill.proficiency}%` }} />
            </div>
        </div>
    </li>
  )
}
