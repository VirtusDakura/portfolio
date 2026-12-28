import React, { useState } from 'react';
import { FaBriefcase, FaGraduationCap, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import ScrollAnimation from './ScrollAnimation';
import { getIcon, getIconColor, normalizeTechItems } from '../utils/iconMap';
import { usePortfolioData } from '../hooks/usePortfolioData';

const Experience = () => {
    const [activeTab, setActiveTab] = useState('All');
    const { data: portfolio, isLoading: loading } = usePortfolioData();
    const experiences = portfolio?.experiences || [];

    // Do not render placeholder work/education history before real entries are published in Sanity
    if (loading || experiences.length === 0) {
        return null;
    }

    const hasWork = experiences.some((item) => item.type !== 'education');
    const hasEducation = experiences.some((item) => item.type === 'education');
    const tabs = [
        'All',
        ...(hasWork ? ['Work'] : []),
        ...(hasEducation ? ['Education'] : []),
    ];

    const filteredItems =
        activeTab === 'All'
            ? experiences
            : experiences.filter((item) =>
                  activeTab === 'Education' ? item.type === 'education' : item.type !== 'education'
              );

    return (
        <section id='experience' className='scroll-mt-20 text-white py-10 sm:py-16 border-t border-zinc-800/60'>
            <div className='container mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 2xl:px-28'>
                {/* Section Header */}
                <ScrollAnimation direction="up">
                    <div className='flex flex-col sm:flex-row sm:items-center justify-between mb-8 sm:mb-10 gap-4'>
                        <div>
                            <h2 className='text-2xl sm:text-4xl font-extrabold text-white tracking-tight'>
                                Experience &amp; Education
                            </h2>
                            <p className='text-zinc-400 text-sm sm:text-base max-w-2xl mt-1.5 leading-relaxed'>
                                Professional roles, engineering milestones, and academic background.
                            </p>
                        </div>

                        {tabs.length > 2 && (
                            <div className='inline-flex items-center gap-1 bg-zinc-900/90 p-1 rounded-lg border border-zinc-800/80 backdrop-blur-md self-start sm:self-auto'>
                                {tabs.map((tab) => {
                                    const isActive = activeTab === tab;
                                    return (
                                        <button
                                            key={tab}
                                            type="button"
                                            onClick={() => setActiveTab(tab)}
                                            className={`text-xs font-medium px-3 py-1 h-7 rounded-md transition-all duration-200 cursor-pointer select-none active:scale-95 ${
                                                isActive
                                                    ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                                                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                                            }`}
                                        >
                                            {tab}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </ScrollAnimation>

                {/* Vertical Timeline */}
                <div className='relative pl-6 sm:pl-8 border-l border-zinc-800/90 space-y-6'>
                    {filteredItems.map((entry, idx) => {
                        const isEdu = entry.type === 'education';
                        const techItems = normalizeTechItems(entry.technologies);

                        return (
                            <ScrollAnimation key={entry._id || idx} direction="up" delay={idx * 80}>
                                <div className='relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/80 hover:border-indigo-500/40 rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-lg'>
                                    {/* Timeline Node */}
                                    <span
                                        className={`absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full border-2 border-[#09090b] flex items-center justify-center ${
                                            entry.current
                                                ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]'
                                                : isEdu
                                                  ? 'bg-cyan-400'
                                                  : 'bg-indigo-500'
                                        }`}
                                        aria-hidden="true"
                                    />

                                    {/* Header Row */}
                                    <div className='flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3'>
                                        <div className='flex items-start gap-3'>
                                            <div
                                                className={`w-9 h-9 rounded-xl border flex items-center justify-center text-sm shrink-0 mt-0.5 ${
                                                    isEdu
                                                        ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
                                                        : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                                                }`}
                                            >
                                                {isEdu ? <FaGraduationCap aria-hidden="true" /> : <FaBriefcase aria-hidden="true" />}
                                            </div>
                                            <div>
                                                <h3 className='text-base sm:text-lg font-bold text-white tracking-tight leading-snug'>
                                                    {entry.role}
                                                </h3>
                                                <div className='flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-zinc-300 mt-0.5'>
                                                    <span className='font-medium text-indigo-300'>{entry.organization}</span>
                                                    {entry.location && (
                                                        <span className='inline-flex items-center gap-1 text-zinc-400 text-xs'>
                                                            <FaMapMarkerAlt className='text-zinc-500' size={10} aria-hidden="true" />
                                                            {entry.location}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className='flex items-center gap-2 self-start'>
                                            {entry.current && (
                                                <span className='inline-flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 px-2.5 py-0.5 rounded-full text-[11px] font-medium'>
                                                    <span className='w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse' />
                                                    Current
                                                </span>
                                            )}
                                            <span className='font-mono text-xs text-zinc-300 bg-zinc-950/90 border border-zinc-800 px-2.5 py-1 rounded-lg whitespace-nowrap'>
                                                {entry.period}
                                            </span>
                                        </div>
                                    </div>

                                    {entry.summary && (
                                        <p className='text-zinc-400 text-xs sm:text-sm leading-relaxed mb-4'>
                                            {entry.summary}
                                        </p>
                                    )}

                                    {entry.highlights && entry.highlights.length > 0 && (
                                        <ul className='space-y-1.5 mb-4'>
                                            {entry.highlights.map((item, hIdx) => (
                                                <li key={hIdx} className='flex items-start gap-2 text-xs sm:text-sm text-zinc-300'>
                                                    <FaCheckCircle className='text-indigo-400 mt-1 shrink-0' size={11} aria-hidden="true" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {techItems.length > 0 && (
                                        <div className='flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800/60'>
                                            {techItems.map((tech, tIdx) => (
                                                <span
                                                    key={tech.name || tIdx}
                                                    className='inline-flex items-center gap-1.5 bg-zinc-950/80 border border-zinc-800/80 px-2.5 py-1 rounded-md text-[11px] text-zinc-300 font-medium'
                                                >
                                                    <span className='text-xs flex justify-center'>
                                                        {getIcon(tech.icon, getIconColor(tech.icon))}
                                                    </span>
                                                    <span>{tech.name}</span>
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </ScrollAnimation>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Experience;
