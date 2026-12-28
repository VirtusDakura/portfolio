import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FaTimes, FaGithub, FaExternalLinkAlt, FaCode, FaCheckCircle, FaUserTie, FaCalendarAlt } from 'react-icons/fa';
import { getIcon, getIconColor, normalizeTechItems } from '../utils/iconMap';
import { urlFor } from '../utils/sanity';

const ProjectModal = ({ project, onClose }) => {
    const closeButtonRef = useRef(null);

    useEffect(() => {
        if (!project) return;

        const prevOverflowY = document.body.style.overflowY;
        document.body.style.overflowY = 'hidden';
        closeButtonRef.current?.focus();

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflowY = prevOverflowY;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [project, onClose]);

    if (!project || typeof document === 'undefined') return null;

    let imageUrl = project.imageUrl || null;
    if (project.image) {
        try {
            imageUrl = urlFor(project.image).width(1200).auto('format').quality(85).url();
        } catch {
            imageUrl = project.imageUrl || null;
        }
    }

    const techItems = normalizeTechItems(project.technologies);
    const hasCaseStudy = Boolean(project.problem || project.solution || project.impact?.length);

    return createPortal(
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-4xl max-h-[90dvh] bg-[#0c0c10] border border-zinc-800/90 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Top gradient bar */}
                <div className="h-[2px] w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 shrink-0" />

                {/* Sticky Top Header Bar */}
                <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-zinc-800/80 bg-zinc-950/95 shrink-0">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                            {project.featured && (
                                <span className="inline-flex items-center bg-indigo-500/15 border border-indigo-500/40 text-indigo-300 px-2 py-0.5 rounded-full text-[11px] font-semibold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5" />
                                    Featured
                                </span>
                            )}
                            {project.category && (
                                <span className="bg-zinc-900 text-zinc-300 border border-zinc-800 px-2 py-0.5 rounded-md text-[11px] font-mono">
                                    {project.category}
                                </span>
                            )}
                            {project.role && (
                                <span className="hidden sm:inline-flex items-center gap-1.5 bg-zinc-900 text-zinc-300 border border-zinc-800 px-2 py-0.5 rounded-md text-[11px]">
                                    <FaUserTie className="text-indigo-400" size={10} aria-hidden="true" />
                                    {project.role}
                                </span>
                            )}
                            {project.timeline && (
                                <span className="hidden sm:inline-flex items-center gap-1.5 bg-zinc-900 text-zinc-300 border border-zinc-800 px-2 py-0.5 rounded-md text-[11px]">
                                    <FaCalendarAlt className="text-indigo-400" size={10} aria-hidden="true" />
                                    {project.timeline}
                                </span>
                            )}
                        </div>
                        <h3
                            id="project-modal-title"
                            className="text-lg sm:text-2xl font-extrabold text-white tracking-tight truncate"
                        >
                            {project.name}
                        </h3>
                    </div>

                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={onClose}
                        aria-label="Close project details"
                        className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                        <FaTimes size={15} />
                    </button>
                </div>

                {/* Scrollable Body */}
                <div className="overflow-y-auto flex-1">
                    {/* Compact Preview Banner */}
                    <div className="relative h-48 sm:h-64 md:h-72 bg-zinc-950 border-b border-zinc-800/80 flex items-center justify-center overflow-hidden">
                        {imageUrl ? (
                            <img
                                src={imageUrl}
                                alt={project.name}
                                decoding="async"
                                className="w-full h-full object-cover object-top"
                            />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-zinc-900 via-zinc-950 to-indigo-950/30 text-center">
                                <div className="w-14 h-14 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-2xl mb-3">
                                    <FaCode />
                                </div>
                                <span className="text-xs font-mono text-zinc-400">
                                    {project.category || 'Engineering Project'}
                                </span>
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-transparent to-transparent opacity-60 pointer-events-none" />
                    </div>

                    {/* Content */}
                    <div className="p-5 sm:p-7 space-y-6">
                        {/* Mobile-only Role & Timeline */}
                        {(project.role || project.timeline) && (
                            <div className="flex sm:hidden flex-wrap items-center gap-2">
                                {project.role && (
                                    <span className="inline-flex items-center gap-1.5 bg-zinc-900 text-zinc-300 border border-zinc-800 px-2.5 py-1 rounded-md text-[11px]">
                                        <FaUserTie className="text-indigo-400" size={10} aria-hidden="true" />
                                        {project.role}
                                    </span>
                                )}
                                {project.timeline && (
                                    <span className="inline-flex items-center gap-1.5 bg-zinc-900 text-zinc-300 border border-zinc-800 px-2.5 py-1 rounded-md text-[11px]">
                                        <FaCalendarAlt className="text-indigo-400" size={10} aria-hidden="true" />
                                        {project.timeline}
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Overview */}
                        <div>
                            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                                Overview
                            </h4>
                            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                                {project.longDescription || project.description}
                            </p>
                        </div>

                        {/* Case Study Details */}
                        {hasCaseStudy && (
                            <div className="space-y-4">
                                {(project.problem || project.solution) && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {project.problem && (
                                            <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4">
                                                <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-2">
                                                    The Challenge
                                                </h4>
                                                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                                                    {project.problem}
                                                </p>
                                            </div>
                                        )}
                                        {project.solution && (
                                            <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4">
                                                <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                                                    Architecture &amp; Solution
                                                </h4>
                                                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                                                    {project.solution}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {project.impact && project.impact.length > 0 && (
                                    <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4">
                                        <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2.5">
                                            Key Outcomes
                                        </h4>
                                        <ul className="space-y-2">
                                            {project.impact.map((item, idx) => (
                                                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                                                    <FaCheckCircle className="text-emerald-400 mt-0.5 shrink-0" size={13} aria-hidden="true" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Tech Stack */}
                        {techItems.length > 0 && (
                            <div>
                                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2.5">
                                    Tech Stack
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {techItems.map((tech, index) => (
                                        <span
                                            key={tech.name || index}
                                            className="inline-flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg text-xs text-zinc-200 font-medium"
                                        >
                                            <span className="text-sm flex justify-center">
                                                {getIcon(tech.icon, tech.color || getIconColor(tech.icon))}
                                            </span>
                                            <span>{tech.name}</span>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sticky Footer Actions */}
                {(project.demo || project.github) && (
                    <div className="p-4 sm:px-7 sm:py-4 border-t border-zinc-800/80 bg-zinc-950/95 flex items-center justify-end gap-3 shrink-0">
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-white py-2.5 px-4 rounded-xl text-xs sm:text-sm font-medium transition-all"
                            >
                                <FaGithub size={15} />
                                <span>Source Code</span>
                            </a>
                        )}
                        {project.demo && (
                            <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 px-5 rounded-xl text-xs sm:text-sm font-medium transition-all shadow-[0_0_15px_rgba(99,102,241,0.35)]"
                            >
                                <FaExternalLinkAlt size={12} />
                                <span>Live Demo</span>
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>,
        document.body
    );
};

export default ProjectModal;
