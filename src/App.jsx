import { useState, useEffect } from 'react';
import {
  Wifi,
  Globe,
  Heart,
  Menu,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Twitter,
  Facebook,
  MessageCircle,
  Send,
  Radio,
  Smartphone,
  CreditCard,
  Home,
  School,
  Users,
  TrendingUp,
  Shield,
  Lightbulb,
  Flag,
  DollarSign,
  UsersRound,
  GraduationCap,
  Handshake,
  Building2,
  Briefcase,
  Zap,
  Target,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import './App.css';
import logo from './assets/PATRIOT9JA.png';
import heroImg1 from './assets/optimized-medium-shot-friends-looking-phone.jpg';
import heroImg2 from './assets/optimized-headshot-cheerful-modern-young-african-tourist-with-backpack-wearing-hat-glasses-having-phone-conversation-while-walking-along-crowded-street-summer-vacations-foreign-country.jpg';
import heroImg3 from './assets/optimized-women-smiling-shopping-online-while-sitting-cafe (1).jpg';
import aboutImg from './assets/optimized-friends-with-costume-carnival.jpg';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = ['home', 'about', 'coverage', 'how', 'mission', 'services', 'why', 'partnership', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal animation
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    // Observe all elements with reveal classes
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    revealElements.forEach(el => observer.observe(el));

    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    alert('Thank you for your interest! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', interest: 'general', message: '' });
    setIsSubmitting(false);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Nigeria states coverage data
  const statesCoverage = {
    lagos: { name: 'Lagos', status: 'active', label: 'Active ZoneLive Now!' },
    ogun: { name: 'Ogun', status: 'planned', label: 'PlannedQ2 2025' },
    oyo: { name: 'Oyo', status: 'soon', label: 'Coming Soon' },
    rivers: { name: 'Rivers', status: 'planned', label: 'PlannedQ3 2025' },
    abuja: { name: 'FCT Abuja', status: 'planned', label: 'PlannedQ2 2025' },
    kano: { name: 'Kano', status: 'soon', label: 'Coming Soon' }
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#home" className="logo" onClick={() => { scrollToSection('home'); setMobileMenuOpen(false); }}>
            <img src={logo} alt="Patriot9ja Network" className="logo-image" />
          </a>
          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <li><a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('about'); setMobileMenuOpen(false); }}>About</a></li>
            <li><a href="#coverage" className={activeSection === 'coverage' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('coverage'); setMobileMenuOpen(false); }}>Coverage</a></li>
            <li><a href="#services" className={activeSection === 'services' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('services'); setMobileMenuOpen(false); }}>Services</a></li>
            <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('contact'); setMobileMenuOpen(false); }}>Contact</a></li>
          </ul>
          <button className="mobile-menu-btn" aria-label="Menu" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content reveal">
            <div className="hero-text">
              <p className="tagline">
                <Zap size={20} style={{ display: 'inline', marginRight: '0.5rem', color: 'var(--accent-red)' }} />
                Fast. Reliable. Local.
              </p>
              <h1>
                <span className="text-gradient">Connecting Naija,</span><br />
                One Street at a Time
              </h1>
              <p className="description">
                Affordable WiFi for your home, shop, or street.
                No more expensive data plans. Just connect and browse.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
                  Join the Network <ArrowRight size={20} />
                </button>
                <button className="btn btn-secondary" onClick={() => scrollToSection('about')}>
                  Learn More
                </button>
              </div>
            </div>
            <div className="hero-visual">
              {/* Central Image - Friends Looking at Phone */}
              <div className="hero-image hero-image-center">
                <img
                  src={heroImg1}
                  alt="Nigerian friends looking at phone together"
                />
                <div className="hero-image-badge">
                  <Wifi size={24} />
                </div>
              </div>

              {/* Top Right - Man Talking on Phone */}
              <div className="hero-image hero-image-top">
                <img
                  src={heroImg2}
                  alt="Nigerian man using phone outdoors"
                />
                <div className="hero-image-badge">
                  <Globe size={20} />
                </div>
              </div>

              {/* Bottom Left - Women Shopping Online */}
              <div className="hero-image hero-image-bottom">
                <img
                  src={heroImg3}
                  alt="Nigerian women shopping online with phone"
                />
                <div className="hero-image-badge">
                  <Heart size={20} />
                </div>
              </div>

              {/* Floating Icons */}
              <div className="floating-icon floating-icon-1">
                <Smartphone size={32} strokeWidth={2} />
              </div>
              <div className="floating-icon floating-icon-2">
                <Radio size={28} strokeWidth={2} />
              </div>
              <div className="floating-icon floating-icon-3">
                <Users size={30} strokeWidth={2} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Who We Are</span>
            <h2>About Patriot9ja Network</h2>
            <p>Building the future of internet access in Nigeria</p>
          </div>
          <div className="about-content">
            <div className="about-text reveal-left">
              <p style={{ fontSize: '1.25rem', color: '#1A1A1A', fontWeight: 600, marginBottom: '1.5rem' }}>
                At Patriot9ja, <span style={{ color: '#128C7E' }}>we believe internet na right, no be luxury.</span>
              </p>
              <p>
                Millions of Nigerians still dey offline because access dey too expensive or slow.
                We dey build WiFi networks where others no reach from Ayobo to Ikorodu                 giving families, schools, and small businesses affordable internet.
              </p>
              <p style={{ marginTop: '1rem' }}>
                Our mission simple: make internet accessible for every Nigerian, no matter where you dey.
                We're not just providing internet we're empowering communities, supporting education,
                and helping small businesses grow.
              </p>
            </div>
            <div className="about-image reveal-right">
              <div className="about-image-circle">
                <img
                  src={aboutImg}
                  alt="Nigerian community celebrating together"
                />
                <div className="about-image-overlay">
                  <Flag size={80} strokeWidth={2} style={{ color: 'white' }} />
                  <p>Proudly Nigerian 🇳🇬</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map SectionNigeria Coverage */}
      <section className="map-section" id="coverage">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Network Coverage</span>
            <h2>Our Expansion Map</h2>
            <p>See where we dey build Nigeria's digital future</p>
          </div>

          {/* Animated WiFi Signals & Network Connections */}
          <div className="map-decorations">
            <div className="wifi-signal wifi-signal-1">
              <Wifi size={40} />
            </div>
            <div className="wifi-signal wifi-signal-2">
              <Radio size={35} />
            </div>
            <div className="wifi-signal wifi-signal-3">
              <Globe size={38} />
            </div>

            {/* Animated Connection Lines */}
            <svg className="connection-lines" width="100%" height="100%">
              <line className="connection-line line-1" x1="20%" y1="30%" x2="50%" y2="40%" />
              <line className="connection-line line-2" x1="50%" y1="40%" x2="80%" y2="35%" />
              <line className="connection-line line-3" x1="50%" y1="40%" x2="70%" y2="65%" />

              {/* Pulsing Dots */}
              <circle className="pulse-dot dot-1" cx="20%" cy="30%" r="6" />
              <circle className="pulse-dot dot-2" cx="50%" cy="40%" r="6" />
              <circle className="pulse-dot dot-3" cx="80%" cy="35%" r="6" />
              <circle className="pulse-dot dot-4" cx="70%" cy="65%" r="6" />
            </svg>
          </div>

          <div className="map-grid reveal">
            {Object.entries(statesCoverage).map(([key, state], index) => (
              <div
                key={key}
                className={`map-card ${state.status} ${hoveredCard === key ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredCard(key)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="map-card-icon">
                  <MapPin size={36} strokeWidth={2} />
                </div>
                <div className="map-card-content">
                  <h3 className="map-card-title">{state.name}</h3>
                  <p className="map-card-status">{state.label}</p>
                  <div className="map-card-badge">
                    {state.status === 'active' && <CheckCircle2 size={16} />}
                    {state.status === 'planned' && <Target size={16} />}
                    {state.status === 'soon' && <TrendingUp size={16} />}
                    <span>
                      {state.status === 'active' && 'Live'}
                      {state.status === 'planned' && 'Planned'}
                      {state.status === 'soon' && 'Soon'}
                    </span>
                  </div>
                </div>
                <div className="map-card-overlay">
                  <button className="map-card-btn" onClick={() => scrollToSection('contact')}>
                    Get Connected <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="map-legend">
            <div className="legend-item">
              <CheckCircle2 size={20} strokeWidth={2.5} style={{ color: '#25D366' }} />
              <span><strong>Active Zone</strong> -Network is live and running</span>
            </div>
            <div className="legend-item">
              <Target size={20} strokeWidth={2.5} style={{ color: '#128C7E' }} />
              <span><strong>Planned Rollout</strong> -Coming in next 6 months</span>
            </div>
            <div className="legend-item">
              <TrendingUp size={20} strokeWidth={2.5} style={{ color: '#25D366' }} />
              <span><strong>Coming Soon</strong> -Under evaluation</span>
            </div>
          </div>

          <div className="map-cta reveal-scale">
            <h3>Want us in your area?</h3>
            <p>Let us know where you want Patriot9ja Network next. We're expanding fast!</p>
            <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
              Request Your Area <Send size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works" id="how">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Simple Process</span>
            <h2>How E Dey Work</h2>
            <p>From fiber to your phone -simple, fast, and reliable</p>
          </div>
          <div className="steps">
            <div className="step reveal">
              <div className="step-number">1</div>
              <div className="step-icon"><Globe size={48} strokeWidth={1.5} /></div>
              <h3>Fiber Connection</h3>
              <p>We connect to major internet providers like MainOne for fast, reliable backbone.</p>
            </div>
            <div className="step reveal">
              <div className="step-number">2</div>
              <div className="step-icon"><Radio size={48} strokeWidth={1.5} /></div>
              <h3>Community Routers</h3>
              <p>We install routers and access points across communities for maximum coverage.</p>
            </div>
            <div className="step reveal">
              <div className="step-number">3</div>
              <div className="step-icon"><Smartphone size={48} strokeWidth={1.5} /></div>
              <h3>Connect & Browse</h3>
              <p>You connect via hotspot or home WiFi -no SIM needed, just pure internet!</p>
            </div>
            <div className="step reveal">
              <div className="step-number">4</div>
              <div className="step-icon"><CreditCard size={48} strokeWidth={1.5} /></div>
              <h3>Pay Small Small</h3>
              <p>Affordable payments via online wallet, USSD, or mobile money. No wahala!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission" id="mission">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Our Mission</span>
            <h2>Bridging the Digital Divide</h2>
            <p>We dey on a mission to connect Africa's biggest economy, one community at a time.</p>
          </div>
          <div className="reveal" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 3rem' }}>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'rgba(255, 255, 255, 0.95)' }}>
              Our plan: <strong>build 1,000 community hotspots in 24 months</strong> starting from Lagos.
              We no dey just provide internet we dey empower small businesses, train local youths,
              and help schools go digital.
            </p>
          </div>
          <div className="impact-metrics">
            <div className="metric reveal">
              <div className="metric-icon"><Home size={40} /></div>
              <div className="metric-value">500+</div>
              <div className="metric-label">Homes Connected (Goal)</div>
            </div>
            <div className="metric reveal">
              <div className="metric-icon"><School size={40} /></div>
              <div className="metric-value">20+</div>
              <div className="metric-label">Schools Supported (Goal)</div>
            </div>
            <div className="metric reveal">
              <div className="metric-icon"><Users size={40} /></div>
              <div className="metric-value">100+</div>
              <div className="metric-label">Youth Trained (Goal)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">What We Offer</span>
            <h2>Our Services</h2>
            <p>More than just WiFi -we dey build a digital community</p>
          </div>
          <div className="services-grid">
            <div className="service-card reveal">
              <div className="service-icon"><Wifi size={48} strokeWidth={1.5} /></div>
              <h3>Community WiFi Network</h3>
              <p>Affordable, high-speed internet for homes, businesses, and public spaces.</p>
              <ul className="service-features">
                <li>24/7 reliable connectivity</li>
                <li>Flexible payment plans</li>
                <li>No hidden charges</li>
                <li>Community support</li>
              </ul>
            </div>
            <div className="service-card reveal">
              <div className="service-icon"><TrendingUp size={48} strokeWidth={1.5} /></div>
              <h3>Future Telecom Goals</h3>
              <p>We no dey stop at WiFi we're building Africa's next telecom giant.</p>
              <ul className="service-features">
                <li>Telecom infrastructure</li>
                <li>Digital services</li>
                <li>Innovation hub</li>
                <li>Youth empowerment</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose" id="why">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Why Patriot9ja</span>
            <h2>Why Choose Us</h2>
            <p>Built by Nigerians, for Nigerians</p>
          </div>

          <div className="features-grid">
            <div className="feature reveal">
              <div className="feature-icon"><Shield size={40} strokeWidth={1.5} /></div>
              <h3>Trust & Reliability</h3>
              <p>Consistent service you can depend on, built for Nigerian communities.</p>
            </div>
            <div className="feature reveal">
              <div className="feature-icon"><Lightbulb size={40} strokeWidth={1.5} /></div>
              <h3>Innovation First</h3>
              <p>Cutting-edge technology meets Nigerian ingenuity for smart solutions.</p>
            </div>
            <div className="feature reveal">
              <div className="feature-icon"><Flag size={40} strokeWidth={1.5} /></div>
              <h3>Made for Naija</h3>
              <p>Proudly Nigerian -we understand the hustle and build for our reality.</p>
            </div>
            <div className="feature reveal">
              <div className="feature-icon"><DollarSign size={40} strokeWidth={1.5} /></div>
              <h3>Affordable Pricing</h3>
              <p>Quality internet that doesn't break the bank. Flexible plans for everyone.</p>
            </div>
            <div className="feature reveal">
              <div className="feature-icon"><UsersRound size={40} strokeWidth={1.5} /></div>
              <h3>Community Driven</h3>
              <p>We're not just a company we're part of the community we serve.</p>
            </div>
            <div className="feature reveal">
              <div className="feature-icon"><GraduationCap size={40} strokeWidth={1.5} /></div>
              <h3>Youth Empowerment</h3>
              <p>Training the next generation of tech leaders and digital entrepreneurs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="partnership" id="partnership">
        <div className="container">
          <div className="partnership-content reveal">
            <div className="section-header">
              <span className="section-tag">Get Involved</span>
              <h2>Partner With Us</h2>
              <p>Join us in building Nigeria's digital future</p>
            </div>
            <p style={{ fontSize: '1.15rem', marginBottom: '2rem', color: '#667085' }}>
              We dey open for partnership with local governments, investors, schools,
              community centers, and telecom infrastructure providers. Together, we can achieve more!
            </p>
            <div className="partners-list">
              <span className="partner-tag"><Building2 size={18} style={{ marginRight: '0.5rem' }} /> Local Governments</span>
              <span className="partner-tag"><Briefcase size={18} style={{ marginRight: '0.5rem' }} /> Investors</span>
              <span className="partner-tag"><School size={18} style={{ marginRight: '0.5rem' }} /> Schools</span>
              <span className="partner-tag"><UsersRound size={18} style={{ marginRight: '0.5rem' }} /> Community Centers</span>
              <span className="partner-tag"><Wifi size={18} style={{ marginRight: '0.5rem' }} /> Telecom Providers</span>
            </div>
            <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={() => scrollToSection('contact')}>
              Become a Partner <Handshake size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Get in Touch</span>
            <h2>Contact Us</h2>
            <p>Ready to join the network or partner with us? Let's talk!</p>
          </div>
          <div className="contact-container">
            <div className="contact-info reveal-left">
              <h3>Reach Out to Us</h3>
              <div className="contact-methods">
                <div className="contact-method">
                  <span className="contact-method-icon"><MapPin size={24} /></span>
                  <div>
                    <strong>Location</strong>
                    <p>Lagos, Nigeria</p>
                  </div>
                </div>
                <div className="contact-method">
                  <span className="contact-method-icon"><Phone size={24} /></span>
                  <div>
                    <strong>Phone</strong>
                    <p>+234 704 917 8550</p>
                  </div>
                </div>
                <div className="contact-method">
                  <span className="contact-method-icon"><Mail size={24} /></span>
                  <div>
                    <strong>Email</strong>
                    <p>info@patriot9ja.com</p>
                  </div>
                </div>
              </div>
              <div className="social-links">
                <a href="https://www.instagram.com/patriot_9ja?igsh=ZzQyeTV4a2doNmZ2" target="_blank" rel="noopener noreferrer" className="social-link" title="Instagram">
                  <Instagram size={24} />
                </a>
                <a href="https://x.com/patriot9ja_?s=21" target="_blank" rel="noopener noreferrer" className="social-link" title="X (Twitter)">
                  <Twitter size={24} />
                </a>
                <a href="https://tiktok.com/@patriot9ja?_t=ZS-90oeCK7ZATE&_r=1" target="_blank" rel="noopener noreferrer" className="social-link" title="TikTok">
                  <MessageCircle size={24} />
                </a>
                <a href="https://facebook.com/share/16pGSr2mFu/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="social-link" title="Facebook">
                  <Facebook size={24} />
                </a>
              </div>
            </div>
            <form className="contact-form reveal-right" onSubmit={handleSubmit}>
              <h3 style={{ marginBottom: '1.5rem' }}>Send Us a Message</h3>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                  placeholder="Enter your name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleFormChange}
                  placeholder="+234 XXX XXX XXXX"
                />
              </div>
              <div className="form-group">
                <label htmlFor="interest">I'm Interested In *</label>
                <select
                  id="interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleFormChange}
                  required
                >
                  <option value="general">General Inquiry</option>
                  <option value="service">WiFi Service</option>
                  <option value="partnership">Partnership</option>
                  <option value="investment">Investment Opportunity</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  required
                  placeholder="Tell us more about how we can help you..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <img src={logo} alt="Patriot9ja Network" className="footer-logo-image" />
          </div>
          <p className="footer-text">
            Connecting Naija, one street at a time. We're building Nigeria's first community-powered WiFi network
            -affordable, reliable, and proudly Nigerian.
          </p>
          <div className="footer-links">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
            <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</a>
            <a href="#coverage" onClick={(e) => { e.preventDefault(); scrollToSection('coverage'); }}>Coverage</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Patriot9ja Network Limited. All rights reserved.</p>
            <p>Building the future of Nigerian connectivity, one community at a time.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/2347049178550"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}

export default App;
