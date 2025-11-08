import React, { useState } from 'react';
import Slider from 'react-slick';

import Section from '../../structure/section';
import Container from '../../structure/container';
import SectionTitle from '../../blocks/section.title.block';
import ProjectDialog from '../../blocks/projects/project-dialog';

import styles from '../../../styles/sections/index/projects-gallery.module.scss';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const projects = [
  {
    id: 1,
    title: 'Ali Academy',
    image: '/projects/ali_academy.jpeg',
    shortDescription: 'A professional personal development and coaching website for a motivational speaker and trainer.',
    description: 'Ali Academy is a professional personal development and coaching website created for Dr. Ali Al-Sulaimani, a motivational speaker, trainer, and entrepreneur. This WordPress website serves as a digital platform to share his vision, training programs, and inspiring blog articles on leadership, personal growth, and communication skills.',
    link: 'https://aliacademy.online/',
    type: 'WordPress Website'
  },
  {
    id: 2,
    title: 'Curverto',
    image: '/projects/curverto.jpeg',
    shortDescription: 'A native Android currency converter app with real-time exchange rates and night mode support.',
    description: 'Easily manage your finances and stay up-to-date with real-time exchange rates using our Currency Converter App. Whether you\'re traveling, shopping online, or tracking international investments, our app ensures you get the most accurate and current rates for almost all global currencies.',
    features: [
      'Comprehensive Currency Coverage: Access exchange rates for nearly every currency worldwide, ensuring you always get the information you need.',
      'Real-Time Updates: Get the latest exchange rates in real-time, so you can make informed decisions without any delays.',
      'User-Friendly Search: Quickly find the exact currency you\'re looking for with our intuitive search feature, saving you time and hassle.',
      'Night Mode: Enjoy a comfortable viewing experience in low light conditions with our stylish and eye-friendly night mode.'
    ],
    link: 'https://github.com/KarimMakki/Curverto',
    type: 'Native Android (Kotlin)'
  },
  {
    id: 3,
    title: 'Daleel Group',
    image: '/projects/daleel_group.jpeg',
    shortDescription: 'A professional training and development organization website with dynamic WordPress implementation.',
    description: 'Daleel Group is a professional training and development organization specializing in training trainers, public speakers, and implementing customized corporate training programs. The website was designed to serve as a digital hub for the company\'s services, events, and professional insights.\n\nDesigned and developed a dynamic WordPress website that reflects the professionalism and vision of Daleel Group.',
    link: 'https://daleelgroup.org/',
    type: 'WordPress Website'
  },
  {
    id: 4,
    title: 'Employers Coffee',
    image: '/projects/employers_coffee_flutter_app.jpeg',
    shortDescription: 'A Flutter app for managing employee coffee preferences with Firestore and Google authentication.',
    description: 'The employers coffee app is a Flutter mobile application that helps a company\'s employers add their own coffee preference. The app uses Firestore as a database to save the coffees data and utilizes Google login, email and password login for authentication.',
    link: 'https://github.com/KarimMakki/employers_coffee',
    type: 'Flutter App'
  },
  {
    id: 5,
    title: 'Lenzo',
    image: '/projects/lenzo_website.jpeg',
    shortDescription: 'A modern e-commerce platform built with WordPress and WooCommerce for seamless online shopping.',
    description: 'Lenzo is a modern e-commerce website built with WordPress and WooCommerce to provide a smooth online shopping experience. The platform allows customers to browse, order, and purchase products easily while maintaining a clean and engaging design.',
    features: [
      'Designed a responsive, visually appealing online store that highlights products with clarity and professionalism.',
      'Configured WooCommerce to manage product listings, inventory, and secure online payments.',
      'Optimized the website for fast loading speed, user experience, and mobile usability.',
      'Set up promotional sections and an intuitive navigation system to enhance conversion rates.'
    ],
    link: 'https://lenzo.online/en/',
    type: 'WordPress & WooCommerce'
  },
  {
    id: 6,
    title: 'NLP Analysis of Digital Access Barriers',
    image: '/projects/nlp.jpeg',
    shortDescription: 'An MIT Emerging Talent Program project using advanced NLP techniques to analyze digital inclusion barriers.',
    description: 'Conducted as part of the MIT Emerging Talent Program, this project applied advanced NLP techniques such as topic modeling with BERTopic and keyword extraction to analyze and interpret qualitative datasets. Our goal was to uncover key barriers to digital inclusion across diverse populations.\n\nWe delivered actionable insights to support the development of more equitable technology access solutions, leveraging Python, spaCy, BERTopic and Notebooks in a collaborative data science workflow.',
    link: 'https://github.com/MIT-Emerging-Talent/ET6-CDSP-group-24-repo',
    type: 'Data Science Project'
  },
  {
    id: 7,
    title: 'Shopping Flutter App',
    image: '/projects/shopping_flutter_app.jpeg',
    shortDescription: 'A Flutter shopping app with WooCommerce integration, Firestore backend, and Provider state management.',
    description: 'The shopping app is a Flutter mobile application that presents a user-friendly interface where customers can browse through a variety of products effortlessly. Products are fetched from your WooCommerce backend API and Firestore database serves as the backbone for storing and managing user-specific data such as wishlist items and items added to the shopping cart. The app utilizes the Provider package for efficient state management across various components and uses Hive for saving the current user model in local data.',
    link: 'https://github.com/KarimMakki/shoppingapp',
    type: 'Flutter App'
  }
];

export default function ProjectsGallery() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedProject(null);
  };

  const NextArrow = ({ onClick }) => (
    <button
      className={`${styles.arrow} ${styles.nextArrow}`}
      onClick={(e) => {
        e.stopPropagation();
        if (onClick) onClick();
      }}
      aria-label="Next project"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );

  const PrevArrow = ({ onClick }) => (
    <button
      className={`${styles.arrow} ${styles.prevArrow}`}
      onClick={(e) => {
        e.stopPropagation();
        if (onClick) onClick();
      }}
      aria-label="Previous project"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    adaptiveHeight: true,
    pauseOnHover: true,
  };

  return (
    <Section id="projects" classProp={`${styles.section} borderBottom`}>
      <Container spacing={['verticalXXXLrg']}>
        <SectionTitle
          elementName="projects"
          title="Projects"
          preTitle="Showcase"
          subTitle="A selection of real world apps i build."
        />
        <div className={styles.carouselWrapper}>
          <Slider {...settings}>
            {projects.map((project) => (
              <div key={project.id} className={styles.slide}>
                <div 
                  className={styles.slideContent}
                  onClick={() => handleProjectClick(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleProjectClick(project);
                    }
                  }}
                  aria-label={`View details for ${project.title}`}
                >
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className={styles.image} 
                  />
                  <div className={styles.overlay}>
                    <div className={styles.projectInfo}>
                      <h3 className={styles.projectTitle}>{project.title}</h3>
                      <p className={styles.projectType}>{project.type}</p>
                      {project.shortDescription && (
                        <p className={styles.shortDescription}>{project.shortDescription}</p>
                      )}
                      <span className={styles.viewDetails}>(click for more)</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </Container>
      <ProjectDialog
        project={selectedProject}
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
      />
    </Section>
  );
}


