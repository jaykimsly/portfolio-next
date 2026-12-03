import { ProjectEntry } from '../data/types';

type Props = {
  project: ProjectEntry;
};

export default function ProjectCard({ project }: Props) {
  return (
    <li className='flex flex-col rounded-xl overflow-hidden flex-shrink-0 w-[85vw] md:w-[600px] snap-center bg-surface-card
                   border border-white/5 hover:border-brand/40 transition-colors duration-200'>
      {project.image && (
        <a href={project.url} target='_blank' rel='noopener noreferrer' tabIndex={-1} aria-hidden className='block aspect-[16/10] overflow-hidden bg-black/40'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.image} alt='' loading='lazy' className='w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-300' />
        </a>
      )}
      <div className='flex flex-col flex-1 p-6 md:p-8'>
        <div className='flex items-baseline justify-between gap-4'>
          <h3 className='text-2xl md:text-3xl font-semibold'>{project.name}</h3>
          <span className='text-sm text-gray-400 shrink-0'>{project.language}</span>
        </div>
        <p className='mt-3 text-gray-300 leading-relaxed'>{project.description}</p>
        {project.highlights && project.highlights.length > 0 && (
          <ul className='mt-4 space-y-1.5 text-sm text-gray-300'>
            {project.highlights.map((h) => (
              <li key={h} className='flex gap-2'><span aria-hidden className='text-brand'>▸</span>{h}</li>
            ))}
          </ul>
        )}
        <ul className='flex flex-wrap gap-2 mt-5' aria-label='Built with'>
          {(project.stack ?? project.tags).map((t) => (
            <li key={t} className='bg-brand/15 text-brand px-2.5 py-1 rounded-full text-xs font-medium'>{t}</li>
          ))}
        </ul>
        <div className='flex gap-3 items-center mt-auto pt-6'>
          <a href={project.url} target='_blank' rel='noopener noreferrer'
            className='rounded-lg bg-brand text-black font-semibold px-4 py-2 text-sm hover:opacity-90'>
            Live site<span className='sr-only'> for {project.name}</span>
          </a>
          {project.repo && (
            <a href={project.repo} target='_blank' rel='noopener noreferrer'
              className='rounded-lg border border-white/20 px-4 py-2 text-sm hover:border-brand hover:text-brand'>
              Code<span className='sr-only'> for {project.name}</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
