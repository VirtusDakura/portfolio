import React, { useMemo, useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaDownload, FaArrowDown, FaTwitter, FaEnvelope, FaMapMarkerAlt, FaCode } from 'react-icons/fa';
import { urlFor } from '../utils/sanity';
import { usePortfolioData, DEFAULT_CONTACT } from '../hooks/usePortfolioData';

const Hero = () => {
    const { data: portfolio, isLoading: loading } = usePortfolioData();
    const heroData = portfolio?.hero;

    const roles = useMemo(() => {
        return heroData?.roles?.length > 0 ? heroData.roles : ['Full-Stack Software Engineer'];
    }, [heroData]);

    const [reducedMotion, setReducedMotion] = useState(() =>
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    );

    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return;
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = (e) => setReducedMotion(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    // Typewriter effect
    const [displayText, setDisplayText] = useState('');
    const [roleIndex, setRoleIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    const typeSpeed = 80;
    const deleteSpeed = 40;
    const pauseTime = 2000;

    useEffect(() => {
        if (roles.length === 0 || reducedMotion) return;

        const currentRole = roles[roleIndex % roles.length];
        let timeout;

        if (!isDeleting && displayText === currentRole) {
            // Pause before deleting
            timeout = setTimeout(() => setIsDeleting(true), pauseTime);
        } else if (isDeleting && displayText === '') {
            // Move to next role
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
        } else if (isDeleting) {
            // Delete characters
            timeout = setTimeout(() => {
                setDisplayText(currentRole.substring(0, displayText.length - 1));
            }, deleteSpeed);
        } else {
            // Type characters
            timeout = setTimeout(() => {
                setDisplayText(currentRole.substring(0, displayText.length + 1));
            }, typeSpeed);
        }

        return () => clearTimeout(timeout);
    }, [displayText, roleIndex, isDeleting, roles, reducedMotion]);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const name = heroData?.name || DEFAULT_CONTACT.name;
    const greeting = heroData?.greeting || '';
    const location = heroData?.location || DEFAULT_CONTACT.location;
    const bio = heroData?.bio || 'Passionate software engineer building high-performance web applications, scalable backend APIs, and modern user interfaces.';
    const socialLinks = {
        github: heroData?.socialLinks?.github || DEFAULT_CONTACT.github,
        linkedin: heroData?.socialLinks?.linkedin || DEFAULT_CONTACT.linkedin,
        twitter: heroData?.socialLinks?.twitter || '',
        email: heroData?.socialLinks?.email || DEFAULT_CONTACT.email,
    };
    const rawResumeUrl = heroData?.resumeFile?.asset?.url || null;
    const resumeDownloadUrl = rawResumeUrl
        ? `${rawResumeUrl}${rawResumeUrl.includes('?') ? '&' : '?'}dl=Virtus_Dakura_Resume.pdf`
        : null;

    const profileImageUrl = heroData?.profileImage
        ? urlFor(heroData.profileImage).width(600).auto('format').quality(80).url()
        : '/Profile.webp';

    if (loading) {
        return (
            <section id="home" className='min-h-screen text-white flex items-center justify-center relative pt-24 pb-16'>
                <div className='container mx-auto px-4 text-center'>
                    <div className='animate-pulse flex flex-col lg:flex-row items-center justify-center gap-8'>
                        <div className='lg:w-7/12 text-left'>
                            <div className='h-6 bg-zinc-800 rounded w-48 mb-4'></div>
                            <div className='h-12 bg-zinc-800 rounded w-96 mb-4'></div>
                            <div className='h-6 bg-zinc-800 rounded w-64 mb-6'></div>
                            <div className='h-20 bg-zinc-800 rounded w-full max-w-xl'></div>
                        </div>
                        <div className='lg:w-5/12 flex justify-center'>
                            <div className='w-72 h-80 bg-zinc-800 rounded-2xl'></div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="home" className='min-h-[85vh] sm:min-h-screen text-white flex items-center justify-center relative pt-20 sm:pt-24 pb-10 sm:pb-16'>
            <div className='container mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 2xl:px-28 relative z-10'>
                <div className='flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-14'>
                    {/* Left Column: Intro & Headline */}
                    <div className='w-full lg:w-7/12 text-left order-2 lg:order-1'>


                        {/* Title & Headline */}
                        <div className='mb-4 sm:mb-6'>
                            {greeting && (
                                <p className='text-xs sm:text-sm font-mono uppercase tracking-widest text-indigo-400/90 mb-1.5'>
                                    {greeting}
                                </p>
                            )}
                            <h1 className='text-3xl sm:text-5xl lg:text-6xl font-extrabold mb-2 leading-tight text-white tracking-tight'>
                                {name}
                            </h1>
                            <p className='text-base sm:text-xl font-medium text-indigo-400 tracking-tight h-7 sm:h-8'>
                                <span className='sr-only'>{roles.join(', ')}</span>
                                <span aria-hidden="true">
                                    {reducedMotion ? roles[0] : displayText}
                                </span>
                                {!reducedMotion && (
                                    <span
                                        aria-hidden="true"
                                        className='inline-block w-[2px] h-[1em] bg-indigo-400 ml-0.5 align-middle animate-pulse'
                                    ></span>
                                )}
                            </p>
                        </div>

                        {/* Brief Bio */}
                        <p className='text-sm sm:text-base text-zinc-400 mb-6 max-w-xl leading-relaxed'>
                            {bio}
                        </p>

                        {/* Primary CTAs */}
                        <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8'>
                            <button
                                onClick={() => scrollToSection('projects')}
                                className='bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-lg font-medium shadow-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base'
                            >
                                <FaCode />
                                View Featured Work
                            </button>
                            {resumeDownloadUrl && (
                                <a
                                    href={resumeDownloadUrl}
                                    download="Virtus_Dakura_Resume.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className='bg-zinc-900/90 border border-zinc-800 text-zinc-200 hover:border-zinc-700 hover:text-white hover:bg-zinc-800 px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base'
                                >
                                    <FaDownload />
                                    Download Resume
                                </a>
                            )}
                        </div>

                        {/* Social Links */}
                        <div className='flex items-center space-x-5 text-zinc-400 pt-2 border-t border-zinc-800/60 w-fit'>
                            <span className='text-xs uppercase tracking-wider text-zinc-400 font-semibold mr-2'>Connect</span>
                            {socialLinks?.github && (
                                <a href={socialLinks.github} target='_blank' rel='noopener noreferrer'
                                    className='hover:text-indigo-400 text-lg transition-colors duration-200'
                                    aria-label="GitHub Profile">
                                    <FaGithub />
                                </a>
                            )}
                            {socialLinks?.linkedin && (
                                <a href={socialLinks.linkedin} target='_blank' rel='noopener noreferrer'
                                    className='hover:text-indigo-400 text-lg transition-colors duration-200'
                                    aria-label="LinkedIn Profile">
                                    <FaLinkedin />
                                </a>
                            )}
                            {socialLinks?.twitter && (
                                <a href={socialLinks.twitter} target='_blank' rel='noopener noreferrer'
                                    className='hover:text-indigo-400 text-lg transition-colors duration-200'
                                    aria-label="Twitter Profile">
                                    <FaTwitter />
                                </a>
                            )}
                            {socialLinks?.email && (
                                <a href={`mailto:${socialLinks.email}`}
                                    className='hover:text-indigo-400 text-lg transition-colors duration-200'
                                    aria-label="Email Contact">
                                    <FaEnvelope />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Profile Portrait */}
                    <div className='w-full lg:w-5/12 flex items-center justify-center order-1 lg:order-2'>
                        <div className='relative group flex items-center justify-center'>
                            {/* Outer ambient glow */}
                            <div className='absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-indigo-500/15 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none'></div>
                            
                            {/* Portrait */}
                            <div className='relative max-w-[280px] sm:max-w-[460px] lg:max-w-[540px] xl:max-w-[580px] w-full'>
                                <img
                                    src={profileImageUrl}
                                    alt={name}
                                    fetchPriority="high"
                                    decoding="async"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = '/Profile.webp';
                                    }}
                                    className='relative w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]'
                                    style={{
                                        maskImage: 'linear-gradient(to bottom, black 0%, black 65%, transparent 90%), linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
                                        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 65%, transparent 90%), linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
                                        maskComposite: 'intersect',
                                        WebkitMaskComposite: 'source-in'
                                    }}
                                />
                            </div>

                            {/* Floating Location Pill */}
                            <div className='absolute bottom-6 sm:bottom-8 z-20'>
                                <span className='inline-flex items-center gap-1.5 px-3.5 py-2 bg-zinc-900/95 border border-zinc-700/80 rounded-full shadow-xl backdrop-blur-md text-xs font-medium text-zinc-300'>
                                    <FaMapMarkerAlt className='text-indigo-400' aria-hidden="true" /> {location}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className='mt-16 sm:mt-20 flex justify-center'>
                    <button
                        onClick={() => scrollToSection('about')}
                        className='text-zinc-500 hover:text-white transition-colors duration-200 cursor-pointer p-2'
                        aria-label="Scroll to about section"
                    >
                        <FaArrowDown size={20} className='animate-bounce' />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;