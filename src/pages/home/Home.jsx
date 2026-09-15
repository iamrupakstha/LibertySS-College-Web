import React, { useEffect, useState } from 'react';
import './Home.css';
import welcomeImg from '../../assets/welcome.jpeg';
import scienceImg from '../../assets/science.jpg';
import managementImg from '../../assets/management.jpg';
import hmImg from '../../assets/HM.jpg';


import heroImg1 from '../../assets/hero/boys.jpg';
import heroImg2 from '../../assets/hero/girls.jpg';
import heroImg3 from '../../assets/hero/student1.jpg';
import heroImg4 from '../../assets/hero/student3.jpg';


import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import {
  faAlarmClock,
  faBookOpen,
  faChalkboardUser,
  faGraduationCap,
  faQuoteLeft,
  faStar,
  faUserGroup,
} from '@fortawesome/free-solid-svg-icons';

import { NavLink } from 'react-router-dom';
import Testimonials from './Testimonials';
import TrainingBootcamp from './TrainingBootcamp';
import LatestNotice from './Notice';

// Hero slider images
const heroSlides = [heroImg1, heroImg2, heroImg3, heroImg4];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slider every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll(
      '.welcome-message, .programs, .program-card, .training, .testimonials, .cta'
    );
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div className="hero">
        {/* Background slider */}
        <div className="hero-slider">
          {heroSlides.map((img, i) => (
            <div
              key={i}
              className={`hero-slide ${i === currentSlide ? 'active' : ''}`}
            >
              <img src={img} alt={`Campus view ${i + 1}`} />
            </div>
          ))}
        </div>

        <div className="overlay">
          <div className="hero-content">
            <h2>
              <span>
                <FontAwesomeIcon icon={faQuoteLeft} />
              </span>
              A Global <br /> Atmosphere <br />
              <span>at a Reduced Scale </span>
            </h2>
            <p>
              Empowering the next generation with world-class education, modern
              facilities, and a vibrant campus community — right in the heart of
              Jhapa.
            </p>

            <button className="explore-btn">
              <NavLink to="/about">Explore</NavLink>
            </button>
            <button className="enquiry-btn">
              <NavLink to="/contact">Apply Now</NavLink>
            </button>
          </div>

          <div className="hero-cards">
            <div className="card">
              <FontAwesomeIcon icon={faChalkboardUser} className="icon" />
              <h2>20+</h2>
              <p>Teachers</p>
            </div>
            <div className="card">
              <FontAwesomeIcon icon={faGraduationCap} className="icon" />
              <h2>500+</h2>
              <p>Students</p>
            </div>
            <div className="card">
              <FontAwesomeIcon icon={faBookOpen} className="icon" />
              <h2>3</h2>
              <p>Programs</p>
            </div>
            <div className="card">
              <FontAwesomeIcon icon={faStar} className="icon" />
              <h2>10+</h2>
              <p>Years</p>
            </div>
          </div>
        </div>

        {/* Slider dots */}
        <div className="hero-dots">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* home page- Discover */}
      <section className="lc-discover">
        <div className="lc-discover__message">
          <span className="lc-discover__label">DISCOVER</span>
          <h3>
            Welcome to <span className="lc-accent">Liberty SS/College</span>
          </h3>
          <p>
            Welcome to Liberty SS/College, a place where education goes beyond
            textbooks and classrooms to build knowledge, character, and future
            success. We are delighted to welcome students, parents, and visitors
            into our academic community, where learning is meaningful,
            practical, and focused on overall development. At Liberty SS/College,
            we believe that every student holds unique potential. Our mission is
            to provide a supportive and inspiring environment where students can
            discover their abilities, develop their skills, and achieve their
            academic and personal goals. We are committed to delivering quality
            education that combines strong theoretical foundations with practical
            learning experiences, preparing students to face real-world
            challenges with confidence.
          </p>
          <p>
            Our mission combines strong theoretical foundations with practical
            learning experiences — preparing students to face real-world
            challenges with confidence.
          </p>
        </div>

        <div className="lc-discover__img-wrap">
          <img src={heroImg1} alt="Liberty College campus" />
          <div className="lc-since-badge">
            <h2>Since 2007</h2>
            <p>Birtamode-5, Jhapa</p>
          </div>
        </div>
      </section>

      {/* Our programs */}
      <div className="programs-modern">
        <div className="container">
          <div className="section-header fade-up-scroll">
            <span className="lc-discover__label">ACADEMICS</span>
            <h2>
              Our +2 <span className="lc-accent">Programs</span>
            </h2>
            <p>
              Tailored curriculum for future innovators, business leaders, and
              hospitality experts
            </p>
          </div>
          <div className="program-grid">
            <div className="program-card-modern fade-up-scroll">
              <div className="program-img">
                <img src={scienceImg} alt="Science" />
              </div>
              <div className="program-info">
                <h3>+2 SCIENCE</h3>
                <div className="program-meta">
                  <span>
                    <FontAwesomeIcon icon={faAlarmClock} />2 Years
                  </span>
                  <span>
                    <FontAwesomeIcon icon={faUserGroup} /> 120 Credits
                  </span>
                </div>
                <p>
                  Physics, Chemistry, Biology & Mathematics. Advanced labs,
                  research-driven faculty & stellar exam results.
                </p>
                <NavLink className="program-link" to="/science">
                  Explore <FontAwesomeIcon icon={faArrowRight} />{' '}
                </NavLink>
              </div>
            </div>

            <div className="program-card-modern fade-up-scroll">
              <div className="program-img">
                <img src={managementImg} alt="Management" />
              </div>
              <div className="program-info">
                <h3>+2 MANAGEMENT</h3>
                <div className="program-meta">
                  <span>
                    <FontAwesomeIcon icon={faAlarmClock} />2 Years
                  </span>
                  <span>
                    <FontAwesomeIcon icon={faUserGroup} /> 120 Credits
                  </span>
                </div>
                <p>
                  Accountancy, Business Studies, Economics. Real-world case
                  studies, business simulations & internships.
                </p>
                <NavLink className="program-link" to="/management">
                  Explore <FontAwesomeIcon icon={faArrowRight} />{' '}
                </NavLink>
              </div>
            </div>

            <div className="program-card-modern fade-up-scroll">
              <div className="program-img">
                <img src={hmImg} alt="HM" />
              </div>
              <div className="program-info">
                <h3>+2 HOTEL MANAGEMENT</h3>
                <div className="program-meta">
                  <span>
                    <FontAwesomeIcon icon={faAlarmClock} />2 Years
                  </span>
                  <span>
                    <FontAwesomeIcon icon={faUserGroup} /> 120 Credits
                  </span>
                </div>
                <p>
                  Hospitality, Food Production & Housekeeping.
                  Industry-oriented curriculum with global internships.
                </p>
                <NavLink className="program-link" to="/hm">
                  Explore <FontAwesomeIcon icon={faArrowRight} />{' '}
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TrainingBootcamp />
      <LatestNotice />
      <Testimonials />
    </div>
  );
};

export default Home;