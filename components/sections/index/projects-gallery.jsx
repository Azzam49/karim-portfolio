import React from 'react';
import Slider from 'react-slick';

import Section from '../../structure/section';
import Container from '../../structure/container';
import SectionTitle from '../../blocks/section.title.block';

import styles from '../../../styles/sections/index/projects-gallery.module.scss';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const projectImages = [
  { src: '/img/projects/project_1.png', alt: 'Project 1' },
  { src: '/img/projects/project_2.png', alt: 'Project 2' },
  { src: '/img/projects/project_3.png', alt: 'Project 3' },
  { src: '/img/projects/project_4.png', alt: 'Project 4' },
  { src: '/img/projects/project_5.png', alt: 'Project 5' },
  { src: '/img/projects/project_6.png', alt: 'Project 6' },
];

export default function ProjectsGallery() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    adaptiveHeight: true,
    pauseOnHover: false,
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
            {projectImages.map((img, idx) => (
              <div key={idx} className={styles.slide}>
                <img src={img.src} alt={img.alt} className={styles.image} />
              </div>
            ))}
          </Slider>
        </div>
      </Container>
    </Section>
  );
}


