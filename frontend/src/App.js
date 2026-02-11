import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { 
  Menu, X, Github, Linkedin, Mail, Phone, MapPin, 
  ExternalLink, Trophy, Award, Code2, Smartphone, Database, 
  Cloud, Zap, ChevronRight, Send, ArrowUp, Sparkles, Star,
  Globe, Wallet, MapPinned, Heart, TrendingUp
} from 'lucide-react';
import './App.css';

// Profile Data
const profileData = {
  name: "Abhaydeep Indwar",
  title: "Software Engineer & Flutter Developer",
  tagline: "Building pixel-perfect mobile experiences",
  email: "abhayindwar7@gmail.com",
  phone: "+91-82793-43179",
  linkedin: "https://www.linkedin.com/in/abhay-indwar7/",
  github: "https://github.com/indwar7",
  profileImage: "https://customer-assets.emergentagent.com/job_sonic-portfolio-11/artifacts/yqs6xx8g_IMG_0063.JPG",
  sihImage: "https://customer-assets.emergentagent.com/job_sonic-portfolio-11/artifacts/isablyju_abhay%20sih.JPG",
};

const skills = [
  { name: "Flutter", icon: Smartphone, level: 95, category: "Mobile" },
  { name: "Dart", icon: Code2, level: 92, category: "Mobile" },
  { name: "React Native", icon: Smartphone, level: 80, category: "Mobile" },
  { name: "Firebase", icon: Cloud, level: 90, category: "Backend" },
  { name: "REST API", icon: Database, level: 88, category: "Backend" },
  { name: "GraphQL", icon: Zap, level: 75, category: "Backend" },
  { name: "Python", icon: Code2, level: 78, category: "Languages" },
  { name: "Kotlin", icon: Code2, level: 72, category: "Languages" },
];

const experiences = [
  {
    company: "Unfluke",
    role: "Software Engineer Intern",
    period: "Dec 2025 - Present",
    description: [
      "Developed cross-platform mobile applications with React Native, implementing GraphQL APIs",
      "Reduced server response time by 30% through optimized database interactions",
      "Implementing state management solutions and RESTful API integrations"
    ],
    tech: ["React Native", "GraphQL", "REST API"]
  },
  {
    company: "Ministry of Road Transport (SIH 2025)",
    role: "App Developer & Team Lead",
    period: "Sep 2025 - Dec 2025",
    description: [
      "Led team of 5 developers to build national mobility analytics platform",
      "Achieved 40% accuracy improvement with trip detection algorithms",
      "Reduced battery consumption by 35% with optimized background services"
    ],
    tech: ["Flutter", "Firebase", "REST APIs"]
  },
  {
    company: "Commodity Trading Platform",
    role: "Frontend Application Developer",
    period: "May 2025 - Jul 2025",
    description: [
      "Architected real-time trading platform serving 500+ users",
      "Reduced transaction processing time by 40%",
      "Integrated WebSocket for live market data"
    ],
    tech: ["Flutter", "Firebase", "WebSocket"]
  }
];

const projects = [
  {
    title: "SafaiPay",
    description: "Civic-tech platform incentivizing citizens to keep cities clean via real rewards. Features OTP auth, GPS reports, garbage pickup booking, wallet with Razorpay integration, leaderboard & city cleanliness map.",
    tech: ["Flutter", "Firebase", "Google Maps", "Razorpay"],
    github: "https://github.com/indwar7/SafaiPay",
    icon: Wallet,
    featured: true,
    color: "#10B981"
  },
  {
    title: "TrackMate",
    description: "SIH 2025 Winner 🏆 — National-level GPS trip detection app for NATPAC. Auto trip detection, offline sync, manual trip logging, Google Maps route drawing & secure API integration.",
    tech: ["Flutter", "Firebase", "Google Maps API"],
    github: "https://github.com/indwar7/TRACKMATE",
    icon: MapPinned,
    featured: true,
    color: "#A855F7"
  },
  {
    title: "Peanut Trading App",
    description: "Real-time commodity trading platform serving 500+ users. Clean MVVM architecture, REST API integration, profit calculation & promotional campaigns.",
    tech: ["Flutter", "Dart", "REST API"],
    github: "https://github.com/indwar7/peanut-service",
    icon: TrendingUp,
    featured: true,
    color: "#F59E0B"
  },
  {
    title: "Sikkim Tourism App",
    description: "Cross-platform tourism app covering 50+ destinations. 70% stability improvement with optimized state management.",
    tech: ["Flutter", "Firebase", "Google Maps"],
    github: "https://github.com/indwar7",
    icon: Globe,
    featured: false,
    color: "#0EA5E9"
  },
  {
    title: "Heart Disease Prediction",
    description: "ML healthcare prediction system with 85% accuracy. Data analysis using Python, NumPy, Pandas & Tableau visualization.",
    tech: ["Python", "NumPy", "Pandas", "Tableau"],
    github: "https://github.com/indwar7/heart-diseases",
    icon: Heart,
    featured: false,
    color: "#EF4444"
  }
];

const achievements = [
  { title: "Smart India Hackathon 2025", subtitle: "Winner - National Level", icon: Trophy, highlight: true, prize: "₹1,50,000" },
  { title: "IBM Certified", subtitle: "Project Management & Data Science", icon: Award, highlight: false },
  { title: "NDA Qualified", subtitle: "National Defence Academy", icon: Award, highlight: false },
  { title: "NCC B Certificate", subtitle: "National Cadet Corps", icon: Award, highlight: false }
];

// Particle Background for Hero
const ParticleField = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    
    // Create particles
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        pulse: Math.random() * Math.PI * 2,
      });
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.pulse += 0.02;
        
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        const glow = Math.sin(p.pulse) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * glow, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168, 85, 247, ${p.opacity * glow})`;
        ctx.fill();
        
        // Draw connections
        particles.forEach((p2, j) => {
          if (i >= j) return;
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      
      animationId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="particle-canvas" />;
};

// Animated text reveal
const AnimatedText = ({ text, className, delay = 0 }) => {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
    >
      {text}
    </motion.span>
  );
};

// Animated Counter
const Counter = ({ end, suffix = "", duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// Navigation
const Navigation = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Achievements', 'Contact'];

  return (
    <motion.nav 
      className={`nav ${scrolled ? 'nav-scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      data-testid="navigation"
    >
      <div className="nav-container">
        <a href="#hero" className="nav-logo" data-testid="nav-logo">
          <span className="gradient-text">AI</span>
        </a>
        
        <div className={`nav-links ${isOpen ? 'nav-open' : ''}`}>
          {navItems.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`nav-link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
              data-testid={`nav-${item.toLowerCase()}`}
            >
              {item}
            </a>
          ))}
        </div>
        
        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} data-testid="nav-toggle">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </motion.nav>
  );
};

// Hero Section — Redesigned with particles, grid lines, and floating elements
const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const titles = ["Flutter Developer", "Mobile Engineer", "SIH Winner"];
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timeout;
    
    if (!isDeleting && typedText === currentTitle) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      timeout = setTimeout(() => {
        setTypedText(
          isDeleting
            ? currentTitle.substring(0, typedText.length - 1)
            : currentTitle.substring(0, typedText.length + 1)
        );
      }, isDeleting ? 50 : 100);
    }
    
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, titleIndex]);

  return (
    <section id="hero" className="hero" data-testid="hero-section">
      {/* Particle Background */}
      <ParticleField />
      
      {/* Grid overlay */}
      <div className="hero-grid-overlay" />
      
      {/* Animated gradient orbs */}
      <div className="hero-bg-effects">
        <div className="glow-orb glow-orb-1" />
        <div className="glow-orb glow-orb-2" />
        <div className="glow-orb glow-orb-3" />
      </div>
      
      <div className="hero-content">
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            <Trophy size={16} className="gold-icon" />
            <span>SIH 2025 Winner</span>
            <Sparkles size={14} className="gold-icon" />
          </motion.div>
          
          <h1 className="hero-title">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Hi, I'm{' '}
            </motion.span>
            <motion.span 
              className="gradient-text hero-name"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              {profileData.name.split(' ')[0]}
            </motion.span>
          </h1>
          
          <h2 className="hero-subtitle">
            <span className="hero-typed">{typedText}</span>
            <span className="cursor">|</span>
          </h2>
          
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {profileData.tagline}. Crafting immersive mobile experiences with Flutter, Firebase & modern technologies.
          </motion.p>
          
          <motion.div 
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <a href="#contact" className="btn btn-primary btn-glow" data-testid="hero-contact-btn">
              Get In Touch <ChevronRight size={18} />
            </a>
            <a href="#projects" className="btn btn-outline" data-testid="hero-projects-btn">
              View Work
            </a>
          </motion.div>
          
          <motion.div 
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="social-link" data-testid="hero-github">
              <Github size={20} />
            </a>
            <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" data-testid="hero-linkedin">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${profileData.email}`} className="social-link" data-testid="hero-email">
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Rotating rings */}
          <motion.div 
            className="hero-ring hero-ring-1"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="hero-ring hero-ring-2"
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="hero-image-glow" />
          <img src={profileData.profileImage} alt="Abhaydeep Indwar" className="hero-image" />
          
          {/* Floating tech badges */}
          <motion.div 
            className="hero-float-badge hfb-1"
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Smartphone size={16} />
            <span>Flutter</span>
          </motion.div>
          <motion.div 
            className="hero-float-badge hfb-2"
            animate={{ y: [8, -8, 8] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <Cloud size={16} />
            <span>Firebase</span>
          </motion.div>
          <motion.div 
            className="hero-float-badge hfb-3"
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Star size={16} />
            <span>500+ Users</span>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Stats strip */}
      <motion.div 
        className="hero-stats-strip"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <div className="hero-stat-item">
          <span className="hero-stat-number gradient-text"><Counter end={5} suffix="+" /></span>
          <span className="hero-stat-label">Apps Built</span>
        </div>
        <div className="hero-stat-divider" />
        <div className="hero-stat-item">
          <span className="hero-stat-number gradient-text"><Counter end={500} suffix="+" /></span>
          <span className="hero-stat-label">Users Served</span>
        </div>
        <div className="hero-stat-divider" />
        <div className="hero-stat-item">
          <span className="hero-stat-number gradient-text"><Counter end={3} suffix="+" /></span>
          <span className="hero-stat-label">Internships</span>
        </div>
        <div className="hero-stat-divider" />
        <div className="hero-stat-item">
          <span className="hero-stat-number gradient-text">₹<Counter end={1.5} suffix="L" duration={1.5} /></span>
          <span className="hero-stat-label">SIH Prize</span>
        </div>
      </motion.div>
      
      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <span>Scroll Down</span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
};

// Mobile Phone Reveal Section
const MobileReveal = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1.2, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -50]);
  const textOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [50, 0, -50]);

  return (
    <section ref={containerRef} className="mobile-reveal-section" data-testid="mobile-reveal-section">
      <div className="mobile-reveal-container">
        <motion.div 
          className="reveal-text-container"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h2 className="reveal-text">
            <span className="gradient-text">Building</span> the Future
          </h2>
          <p className="reveal-subtext">One App at a Time</p>
        </motion.div>

        <motion.div 
          className="mobile-phone-wrapper"
          style={{ scale, opacity, y }}
        >
          <div className="mobile-phone">
            <div className="phone-notch"></div>
            <div className="phone-screen">
              <div className="phone-app-grid">
                <div className="phone-app flutter-app">
                  <Smartphone size={24} />
                  <span>Flutter</span>
                </div>
                <div className="phone-app firebase-app">
                  <Cloud size={24} />
                  <span>Firebase</span>
                </div>
                <div className="phone-app code-app">
                  <Code2 size={24} />
                  <span>Code</span>
                </div>
                <div className="phone-app api-app">
                  <Database size={24} />
                  <span>APIs</span>
                </div>
              </div>
              <div className="phone-stats">
                <div className="stat-row">
                  <span>Apps Built</span>
                  <span className="stat-value">5+</span>
                </div>
                <div className="stat-row">
                  <span>Users Served</span>
                  <span className="stat-value">500+</span>
                </div>
                <div className="stat-row">
                  <span>Code Quality</span>
                  <span className="stat-value">A+</span>
                </div>
              </div>
            </div>
            <div className="phone-button"></div>
          </div>
          
          <motion.div 
            className="floating-badge badge-1"
            animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Trophy size={20} className="gold-icon" />
            <span>SIH Winner</span>
          </motion.div>
          
          <motion.div 
            className="floating-badge badge-2"
            animate={{ y: [10, -10, 10], rotate: [5, -5, 5] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <Zap size={20} />
            <span>40% Faster</span>
          </motion.div>
        </motion.div>

        <div className="reveal-glow-1"></div>
        <div className="reveal-glow-2"></div>
      </div>
    </section>
  );
};

// About Section
const About = () => (
  <section id="about" className="section" data-testid="about-section">
    <div className="container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">About Me</span>
        <h2 className="section-title">Passionate about <span className="gradient-text">Mobile Innovation</span></h2>
      </motion.div>
      
      <div className="about-grid">
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p>
            I'm a Software Engineer specializing in cross-platform mobile development. Currently pursuing B.Tech in Computer Science (Data Science) at AKGEC Ghaziabad with a CGPA of 8.0.
          </p>
          <p>
            As the winner of Smart India Hackathon 2025, I led a team of 5 developers to build a national-level mobility analytics platform for the Ministry of Road Transport. My passion lies in creating performant, user-centric mobile applications.
          </p>
          <p>
            I'm proficient in Flutter, Dart, Firebase, React Native, and various backend technologies. Always eager to learn and contribute to innovative projects.
          </p>
          
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number gradient-text"><Counter end={500} suffix="+" /></span>
              <span className="stat-label">Users Served</span>
            </div>
            <div className="stat-item">
              <span className="stat-number gradient-text"><Counter end={40} suffix="%" /></span>
              <span className="stat-label">Performance Boost</span>
            </div>
            <div className="stat-item">
              <span className="stat-number gradient-text"><Counter end={5} suffix="+" /></span>
              <span className="stat-label">Projects Shipped</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="about-image"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="about-image-wrapper">
            <img src={profileData.sihImage} alt="Abhay at SIH 2025" />
            <div className="image-badge">
              <Trophy size={16} className="gold-icon" />
              <span>SIH Winner</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// Skills Section
const Skills = () => (
  <section id="skills" className="section section-dark" data-testid="skills-section">
    <div className="container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">Skills</span>
        <h2 className="section-title">Technologies I <span className="gradient-text">Work With</span></h2>
      </motion.div>
      
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            className="skill-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, borderColor: 'rgba(0, 229, 255, 0.5)' }}
            data-testid={`skill-${skill.name.toLowerCase().replace(' ', '-')}`}
          >
            <skill.icon className="skill-icon" size={32} />
            <h3 className="skill-name">{skill.name}</h3>
            <span className="skill-category">{skill.category}</span>
            <div className="skill-bar">
              <motion.div 
                className="skill-progress"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
            <span className="skill-level">{skill.level}%</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Experience Section
const Experience = () => (
  <section id="experience" className="section" data-testid="experience-section">
    <div className="container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">Experience</span>
        <h2 className="section-title">My <span className="gradient-text">Journey</span></h2>
      </motion.div>
      
      <div className="timeline">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            data-testid={`experience-${index}`}
          >
            <div className="timeline-marker" />
            <div className="timeline-content glass">
              <span className="timeline-period">{exp.period}</span>
              <h3 className="timeline-role">{exp.role}</h3>
              <h4 className="timeline-company">{exp.company}</h4>
              <ul className="timeline-description">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <div className="timeline-tech">
                {exp.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Projects Section — Redesigned with icons and colors
const Projects = () => (
  <section id="projects" className="section section-dark" data-testid="projects-section">
    <div className="container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">Projects</span>
        <h2 className="section-title">Featured <span className="gradient-text">Work</span></h2>
      </motion.div>
      
      <div className="projects-bento">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className={`project-card ${project.featured ? 'project-featured' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            style={{ '--project-color': project.color }}
            data-testid={`project-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="project-icon-wrapper" style={{ background: `${project.color}20`, borderColor: `${project.color}40` }}>
              <project.icon size={24} style={{ color: project.color }} />
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                <Github size={18} />
                <span>View Code</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Achievements Section
const Achievements = () => (
  <section id="achievements" className="section" data-testid="achievements-section">
    <div className="container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">Achievements</span>
        <h2 className="section-title">Milestones & <span className="gradient-text">Recognitions</span></h2>
      </motion.div>
      
      <div className="achievements-grid">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.title}
            className={`achievement-card ${achievement.highlight ? 'achievement-highlight' : ''}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
            data-testid={`achievement-${index}`}
          >
            <achievement.icon 
              size={40} 
              className={achievement.highlight ? 'gold-icon' : 'icon'} 
            />
            <h3 className="achievement-title">{achievement.title}</h3>
            <p className="achievement-subtitle">{achievement.subtitle}</p>
            {achievement.prize && (
              <span className="achievement-prize">{achievement.prize}</span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Contact Section — Fixed with Web3Forms (free, no backend needed)
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Using Web3Forms — free email forwarding service, no backend needed
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'YOUR_ACCESS_KEY', // User will replace this
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact: ${formData.name}`,
          from_name: 'Portfolio Contact Form',
        })
      });
      
      const data = await res.json();
      if (data.success) {
        toast.success('Message sent successfully! 🎉');
        setFormData({ name: '', email: '', message: '' });
      } else {
        // Fallback: open mailto
        const mailtoLink = `mailto:${profileData.email}?subject=Portfolio%20Contact%20from%20${encodeURIComponent(formData.name)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
        window.open(mailtoLink, '_blank');
        toast.success('Opening email client...');
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (err) {
      // Fallback: open mailto
      const mailtoLink = `mailto:${profileData.email}?subject=Portfolio%20Contact%20from%20${encodeURIComponent(formData.name)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
      window.open(mailtoLink, '_blank');
      toast.success('Opening email client...');
      setFormData({ name: '', email: '', message: '' });
    }
    
    setLoading(false);
  };

  return (
    <section id="contact" className="section section-dark" data-testid="contact-section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
        </motion.div>
        
        <div className="contact-grid">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Get in touch</h3>
            <p>I'm always open to discussing new projects, creative ideas, or opportunities.</p>
            
            <div className="contact-links">
              <a href={`mailto:${profileData.email}`} className="contact-link" data-testid="contact-email">
                <Mail size={20} />
                <span>{profileData.email}</span>
              </a>
              <a href={`tel:${profileData.phone}`} className="contact-link" data-testid="contact-phone">
                <Phone size={20} />
                <span>{profileData.phone}</span>
              </a>
              <div className="contact-link">
                <MapPin size={20} />
                <span>Ghaziabad, India</span>
              </div>
            </div>
            
            <div className="contact-socials">
              <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="social-btn" data-testid="contact-github">
                <Github size={22} />
              </a>
              <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn" data-testid="contact-linkedin">
                <Linkedin size={22} />
              </a>
            </div>
          </motion.div>
          
          <motion.form 
            className="contact-form glass"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            data-testid="contact-form"
          >
            <div className="form-group">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                className="form-input"
                data-testid="contact-name-input"
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                className="form-input"
                data-testid="contact-email-input"
              />
            </div>
            <div className="form-group">
              <textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
                rows={5}
                className="form-input"
                data-testid="contact-message-input"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full btn-glow" disabled={loading} data-testid="contact-submit-btn">
              {loading ? 'Sending...' : 'Send Message'}
              <Send size={18} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => (
  <footer className="footer" data-testid="footer">
    <div className="container">
      <div className="footer-content">
        <span className="footer-logo gradient-text">Abhaydeep Indwar</span>
        <p>© {new Date().getFullYear()} All Rights Reserved</p>
        <div className="footer-links">
          <a href={profileData.github} target="_blank" rel="noopener noreferrer"><Github size={18} /></a>
          <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a>
          <a href={`mailto:${profileData.email}`}><Mail size={18} /></a>
        </div>
      </div>
    </div>
  </footer>
);

// Back to Top Button
const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#hero"
          className="back-to-top"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          whileHover={{ scale: 1.1 }}
          data-testid="back-to-top"
        >
          <ArrowUp size={24} />
        </motion.a>
      )}
    </AnimatePresence>
  );
};

// Main App
function App() {
  const [activeSection, setActiveSection] = useState('hero');
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    
    document.querySelectorAll('section').forEach((section) => {
      observer.observe(section);
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app" data-testid="app">
      <Toaster position="top-right" theme="dark" />
      <Navigation activeSection={activeSection} />
      <Hero />
      <MobileReveal />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
