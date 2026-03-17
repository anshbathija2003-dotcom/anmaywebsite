/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
    ArrowRight,
    Box,
    Layers,
    Cpu,
    Eye,
    Menu,
    X,
    ChevronDown,
    Github,
    Linkedin,
    Instagram,
    Mail,
    Phone,
    ExternalLink
} from 'lucide-react';
import anshPhoto from '../assets/Ansh Founder Photo.jpeg';
import mayurPhoto from '../assets/Mayur Founder Photo.png';
import bunkerImage from '../assets/Bunker.jpg';
import sprintSyncImage from '../assets/Sprintsync.jpg';
import oneBandImage from '../assets/Oneband.png';
import anmayLogo from '../assets/ANMAY logo.png';

// --- Components ---

const CustomScroller = () => {
    const { scrollYProgress } = useScroll();
    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div className="scroller-indicator hidden xl:flex">
            <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 rotate-90 mb-12">Progress</span>
            <div className="scroller-dial">
                <motion.div
                    className="scroller-thumb"
                    style={{ height: '100%', scaleY, originY: 0 }}
                />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 rotate-90 mt-12">Scroll</span>
        </div>
    );
};

const Navbar = ({ currentPage, onNavigate }: { currentPage: string, onNavigate: (page: string) => void }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent, section: string) => {
        e.preventDefault();
        setIsMenuOpen(false);
        if (currentPage !== 'home') {
            onNavigate('home');
            setTimeout(() => {
                document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 bg-gradient-to-b from-black/60 to-transparent ${isScrolled ? 'py-4 backdrop-blur-sm' : 'py-8'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center mix-blend-difference text-white">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
                    <div className="w-8 h-8 flex items-center justify-center rounded-sm overflow-hidden bg-white">
                        <img src={anmayLogo} alt="ANMAY Logo" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <span className="font-mono font-bold tracking-tighter text-xl uppercase">ANMAY</span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {['Work', 'Services', 'About', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            onClick={(e) => handleNavClick(e, item.toLowerCase())}
                            className="font-mono text-xs uppercase tracking-widest hover:text-industrial-accent transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={(e) => handleNavClick(e, 'contact')}
                        className="bg-white text-black px-6 py-2 rounded-full font-mono text-xs uppercase tracking-widest hover:bg-industrial-accent hover:text-white transition-all"
                    >
                        Start a Project
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 w-full bg-industrial-bg border-b border-industrial-ink/10 p-6 flex flex-col gap-4 md:hidden text-industrial-ink"
                >
                    {['Work', 'Services', 'About', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            onClick={(e) => handleNavClick(e, item.toLowerCase())}
                            className="font-mono text-sm uppercase tracking-widest block"
                        >
                            {item}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={(e) => handleNavClick(e, 'contact')}
                        className="font-mono text-sm uppercase tracking-widest text-industrial-accent block mt-4"
                    >
                        Start a Project
                    </a>
                </motion.div>
            )}
        </nav>
    );
};

const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden perforated-pattern pt-20">
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-industrial-accent mb-6">
                            Industrial Design & Product Development
                        </span>
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8 uppercase">
                            Precision <br />
                            <span className="text-industrial-ink/40 italic font-light">meets</span> <br />
                            Purpose.
                        </h1>
                        <p className="text-lg md:text-xl text-industrial-ink/60 max-w-xl mb-10 leading-relaxed">
                            We bridge the gap between visionary concepts and production-ready reality.
                            Engineering excellence through the lens of industrial design.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a href="#work" className="group flex items-center gap-3 bg-industrial-ink text-white px-8 py-4 rounded-full font-mono text-xs uppercase tracking-widest hover:bg-industrial-accent transition-all">
                                View Our Work
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a href="#services" className="flex items-center gap-3 border border-industrial-ink/20 px-8 py-4 rounded-full font-mono text-xs uppercase tracking-widest hover:border-industrial-ink transition-all">
                                Our Services
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
                <span className="font-mono text-[10px] uppercase tracking-widest">Scroll to explore</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <ChevronDown className="w-4 h-4" />
                </motion.div>
            </div>

            {/* Large background text */}
            <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none hidden lg:block">
                <span className="text-[40vw] font-bold tracking-tighter uppercase leading-none">ANMAY</span>
            </div>
        </section>
    );
};

const Portfolio = ({ onViewAll }: { onViewAll: () => void }) => {
    const projects = [
        {
            id: '01',
            title: 'Urban Mobility EV',
            category: 'Transportation',
            image: 'https://picsum.photos/seed/industrial4/1200/800',
        },
        {
            id: '02',
            title: 'KAVACH',
            category: 'Defense',
            image: bunkerImage,
        },
        {
            id: '03',
            title: 'Sprint Timing System',
            category: 'Consumer Electronics',
            image: sprintSyncImage,
        },
        {
            id: '04',
            title: 'Neural Band',
            category: 'Wearable Tech',
            image: oneBandImage,
        }
    ];

    return (
        <section id="work" className="py-24 bg-industrial-ink text-white relative overflow-hidden">
            <div className="absolute inset-0 perforated-pattern-dark opacity-20"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-industrial-accent mb-4 block">Portfolio</span>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase">Selected Work</h2>
                    </div>
                    <button onClick={onViewAll} className="hidden md:flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">
                        View All Projects <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[16/10] overflow-hidden rounded-lg mb-6">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-industrial-ink/20 group-hover:bg-transparent transition-colors"></div>
                            </div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-2 block">{project.id} / {project.category}</span>
                                    <h3 className="text-2xl font-bold tracking-tight uppercase group-hover:text-industrial-accent transition-colors">{project.title}</h3>
                                </div>
                                <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-industrial-ink transition-all">
                                    <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Services = () => {
    const services = [
        {
            icon: <Layers className="w-8 h-8" />,
            title: 'DFM',
            subtitle: 'Design for Manufacturing',
            desc: 'Optimizing products for efficient production without compromising design integrity.',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
        },
        {
            icon: <Box className="w-8 h-8" />,
            title: 'CAD',
            subtitle: 'Advanced Modeling',
            desc: 'High-precision surface modeling and mechanical engineering for complex assemblies.',
            image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800'
        },
        {
            icon: <Cpu className="w-8 h-8" />,
            title: 'DEV',
            subtitle: 'Product Development',
            desc: 'End-to-end development from initial sketch to final production-ready documentation.',
            image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&q=80&w=800'
        },
        {
            icon: <Eye className="w-8 h-8" />,
            title: 'VIS',
            subtitle: 'Visualization',
            desc: 'Photorealistic rendering and immersive experiences to communicate design intent.',
            image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800'
        }
    ];

    return (
        <section id="services" className="py-24 bg-industrial-bg relative">
            <div className="container mx-auto px-6">
                <div className="max-w-2xl mb-20">
                    <span className="font-mono text-xs uppercase tracking-widest text-industrial-accent mb-4 block">Capabilities</span>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">Technical Expertise</h2>
                    <p className="text-industrial-ink/60 leading-relaxed">
                        Our multidisciplinary approach ensures that every detail is considered,
                        from the tactile quality of a surface to the internal mechanical constraints.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-industrial-ink/10 border border-industrial-ink/10">
                    {services.map((s, i) => (
                        <div key={i} className="bg-industrial-bg p-10 hover:bg-white transition-all duration-500 group relative overflow-hidden">
                            {/* Hover Background Image */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none">
                                <img
                                    src={s.image}
                                    alt={s.title}
                                    className="w-full h-full object-cover grayscale"
                                    referrerPolicy="no-referrer"
                                />
                            </div>

                            <div className="relative z-10">
                                <div className="text-industrial-ink/40 group-hover:text-industrial-accent transition-colors mb-8">
                                    {s.icon}
                                </div>
                                <h3 className="text-4xl font-bold tracking-tighter mb-1 uppercase">{s.title}</h3>
                                <p className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-6">{s.subtitle}</p>
                                <p className="text-sm text-industrial-ink/60 leading-relaxed group-hover:text-industrial-ink transition-colors">{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const About = () => {
    const [selectedDesigner, setSelectedDesigner] = useState<null | typeof designers[0]>(null);

    const designers = [
        {
            name: 'Ansh Bathija',
            role: 'Principal Industrial Designer',
            bio: 'With experience in consumer electronics and automotive design, Ansh leads the creative vision at ANMAY. His work focuses on the intersection of ergonomic perfection and manufacturing efficiency.',
            image: anshPhoto,
            socials: { linkedin: 'https://www.linkedin.com/in/anshbathija/', instagram: 'https://www.instagram.com/anshbathijaaa?igsh=MWRraGhteDBwMGJrNg==', twitter: '#' },
            specialty: 'Mechanical Engineering & Ergonomics'
        },
        {
            name: 'Mayur Kumar',
            role: 'Lead Product Strategist',
            bio: 'Mayur specializes in human-centered design and sustainable material innovation. He ensures that every product ANMAY develops not only looks beautiful but solves real-world problems for the end user.',
            image: mayurPhoto,
            socials: { linkedin: 'https://www.linkedin.com/in/mayurrkr/', instagram: 'https://www.instagram.com/mayurrkvijay?igsh=NGxoeWJmN3Z1Y3E2', twitter: '#' },
            specialty: 'Material Science & UX Strategy'
        }
    ];

    return (
        <section id="about" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
                    <div className="max-w-2xl">
                        <span className="font-mono text-xs uppercase tracking-widest text-industrial-accent mb-4 block">Our Team</span>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">The Minds Behind ANMAY</h2>
                        <p className="text-industrial-ink/60 leading-relaxed">
                            Founded by two industry veterans, ANMAY is built on the belief that great design is a balance of technical rigor and artistic intuition.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
                    {designers.map((designer, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group"
                        >
                            <div
                                className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-8 cursor-pointer"
                                onClick={() => setSelectedDesigner(designer)}
                            >
                                <img
                                    src={designer.image}
                                    alt={designer.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-industrial-ink/10 group-hover:bg-transparent transition-colors"></div>
                                <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <div className="glass-pill px-6 py-3 flex items-center justify-between text-white">
                                        <span className="font-mono text-[10px] uppercase tracking-widest">View Profile</span>
                                        <ExternalLink className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-between items-end">
                                <div>
                                    <h3 className="text-3xl font-bold tracking-tighter uppercase mb-1">{designer.name}</h3>
                                    <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">{designer.role}</p>
                                </div>
                                <div className="flex gap-4">
                                    <a href={designer.socials.linkedin} className="text-industrial-ink/40 hover:text-industrial-accent transition-colors">
                                        <Linkedin className="w-5 h-5" />
                                    </a>
                                    <a href={designer.socials.instagram} className="text-industrial-ink/40 hover:text-industrial-accent transition-colors">
                                        <Instagram className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Designer Modal */}
            {selectedDesigner && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-[200] bg-industrial-ink/95 backdrop-blur-xl flex items-center justify-center p-6"
                >
                    <button
                        className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors"
                        onClick={() => setSelectedDesigner(null)}
                    >
                        <X className="w-8 h-8" />
                    </button>

                    <div className="container mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="aspect-[4/5] rounded-2xl overflow-hidden"
                        >
                            <img
                                src={selectedDesigner.image}
                                alt={selectedDesigner.name}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="text-white"
                        >
                            <span className="font-mono text-xs uppercase tracking-widest text-industrial-accent mb-4 block">Designer Profile</span>
                            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-6">{selectedDesigner.name}</h2>
                            <p className="font-mono text-sm uppercase tracking-widest opacity-60 mb-8">{selectedDesigner.role}</p>
                            <div className="h-px w-full bg-white/10 mb-8"></div>
                            <p className="text-lg text-white/70 leading-relaxed mb-8">
                                {selectedDesigner.bio}
                            </p>
                            <div className="space-y-4">
                                <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">Specialization</p>
                                <p className="text-xl font-medium">{selectedDesigner.specialty}</p>
                            </div>
                            <div className="flex gap-6 mt-12">
                                <a href={selectedDesigner.socials.linkedin} className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest hover:text-industrial-accent transition-colors">
                                    <Linkedin className="w-4 h-4" /> LinkedIn
                                </a>
                                <a href={selectedDesigner.socials.instagram} className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest hover:text-industrial-accent transition-colors">
                                    <Instagram className="w-4 h-4" /> Instagram
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </section>
    );
};

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-industrial-bg border-t border-industrial-ink/5">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-12">
                        Let's build <br />
                        <span className="text-industrial-accent">the future</span> <br />
                        together.
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 justify-center text-left max-w-4xl mx-auto">
                        <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.location.href = 'mailto:anshbathija2003@gmail.com'}>
                            <div className="w-12 h-12 rounded-full border border-industrial-ink/10 flex items-center justify-center shrink-0">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">Email Us</p>
                                <p className="text-sm md:text-base font-medium break-words max-w-[200px] leading-tight mt-1 hover:text-industrial-accent transition-colors" title="anshbathija2003@gmail.com / mayurkumar2109@gmail.com">
                                    anshbathija2003@gmail.com <br /> mayurkumar2109@gmail.com
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full border border-industrial-ink/10 flex items-center justify-center shrink-0">
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">Call Us</p>
                                <p className="text-sm md:text-base font-medium">+91 93725 35919</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full border border-industrial-ink/10 flex items-center justify-center shrink-0">
                                <Box className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">Visit Studio</p>
                                <p className="text-sm md:text-base font-medium">India</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-6 mt-16 justify-center">
                        {[Linkedin, Instagram, Github].map((Icon, i) => (
                            <a key={i} href="#" className="w-10 h-10 rounded-full border border-industrial-ink/10 flex items-center justify-center hover:bg-industrial-ink hover:text-white transition-all">
                                <Icon className="w-4 h-4" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="py-12 bg-industrial-bg border-t border-industrial-ink/5">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-white flex items-center justify-center rounded-sm overflow-hidden mix-blend-multiply">
                        <img src={anmayLogo} alt="ANMAY Logo" className="w-full h-full object-contain" />
                    </div>
                    <span className="font-mono font-bold tracking-tighter text-lg uppercase">ANMAY</span>
                </div>

                <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">
                    © 2026 ANMAY Industrial Design. All rights reserved.
                </p>

                <div className="flex gap-8">
                    <a href="#" className="font-mono text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Privacy Policy</a>
                    <a href="#" className="font-mono text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

const ProjectsPage = () => {
    const allProjects = [
        { id: '01', title: 'Urban Mobility EV', category: 'Transportation', image: 'https://picsum.photos/seed/industrial4/1200/800' },
        { id: '02', title: 'KAVACH', category: 'Defense', image: bunkerImage },
        { id: '03', title: 'Sprint Timing System', category: 'Consumer Electronics', image: sprintSyncImage },
        { id: '04', title: 'Neural Band', category: 'Wearable Tech', image: oneBandImage },
        { id: '05', title: 'Tactical Drone', category: 'Aerospace', image: 'https://picsum.photos/seed/drone/1200/800' },
        { id: '06', title: 'Smart Home Hub', category: 'IoT', image: 'https://picsum.photos/seed/hub/1200/800' },
        { id: '07', title: 'Exoskeleton Arm', category: 'Medical', image: 'https://picsum.photos/seed/arm/1200/800' },
        { id: '08', title: 'Biometric Lock', category: 'Security', image: 'https://picsum.photos/seed/lock/1200/800' },
    ];

    return (
        <section className="min-h-screen pt-32 pb-24 bg-industrial-ink text-white relative overflow-hidden">
            <div className="absolute inset-0 perforated-pattern-dark opacity-20"></div>
            <div className="container mx-auto px-6 relative z-10">
                <div className="mb-20 text-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-industrial-accent mb-4 block">All Projects</span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-6">Our Work</h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 lg:gap-14">
                    {allProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: (index % 3) * 0.1, duration: 0.6 }}
                            className={`group cursor-pointer ${index % 3 === 1 ? 'md:mt-16' : index % 3 === 2 ? 'md:mt-32' : ''}`}
                        >
                            <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-6 shadow-2xl">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
                                <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="font-mono text-[10px] uppercase tracking-widest text-industrial-accent mb-2 block">{project.id} / {project.category}</span>
                                    <h3 className="text-2xl font-bold tracking-tight uppercase group-hover:text-white transition-colors">{project.title}</h3>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- Main App ---

export default function App() {
    const [currentPage, setCurrentPage] = useState<'home' | 'projects'>('home');

    return (
        <div className="relative bg-industrial-bg">
            <CustomScroller />
            <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
            {currentPage === 'home' ? (
                <main>
                    <Hero />
                    <Portfolio onViewAll={() => {
                        setCurrentPage('projects');
                        window.scrollTo(0, 0);
                    }} />
                    <Services />
                    <About />
                    <Contact />
                </main>
            ) : (
                <ProjectsPage />
            )}
            <Footer />
        </div>
    );
}
