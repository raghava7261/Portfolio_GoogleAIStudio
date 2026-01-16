
import React from 'react';
import { resumeData } from '../data/resumeData';

const SkillsBento: React.FC = () => {
  return (
    <div className="h-full">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Core Stack</h3>
      <div className="flex flex-wrap gap-2">
        {resumeData.skills.map((skill, i) => (
          <div 
            key={i} 
            className="group relative flex flex-col gap-1 px-3 py-2 rounded-lg glass hover:border-blue-500/50 transition-all cursor-default overflow-hidden"
          >
            <div className="flex justify-between items-center w-full min-w-[100px]">
              <span className="text-sm font-medium">{skill.name}</span>
              <span className={`text-[8px] uppercase px-1.5 py-0.5 rounded-full border ${
                skill.level === 'Expert' ? 'border-emerald-500/50 text-emerald-400' : 'border-blue-500/50 text-blue-400'
              }`}>
                {skill.level}
              </span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  skill.level === 'Expert' ? 'bg-emerald-500 w-[95%]' : 'bg-blue-500 w-[80%]'
                }`}
              />
            </div>
            {/* Background pattern */}
            <div className="absolute top-0 right-0 p-1 opacity-10 group-hover:opacity-30 transition-opacity">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsBento;
