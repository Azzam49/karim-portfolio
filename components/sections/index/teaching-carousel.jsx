import React from 'react';
import Slider from 'react-slick';
import Section from '../../structure/section';
import Container from '../../structure/container';
import SectionTitle from '../../blocks/section.title.block';
import teachingCarousel from '../../../styles/sections/index/teaching-carousel.module.scss';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const images = [
  { src: '/img/nova-1.jpeg', alt: 'Teaching coding 1' },
  // { src: '/img/nova-2.jpeg', alt: 'Teaching coding 2' },
  { src: '/img/nova-3.jpeg', alt: 'Teaching coding 3' },
  { src: '/img/nova-4.jpeg', alt: 'Teaching coding 4' },
];

function Arrow(props) {
  const { className, style, onClick, direction } = props;
  return (
    <button
      className={`${teachingCarousel.arrow} ${direction === 'left' ? teachingCarousel.left : teachingCarousel.right}`}
      style={{ ...style }}
      onClick={onClick}
      aria-label={direction === 'left' ? 'Previous' : 'Next'}
      type="button"
    >
      {direction === 'left' ? (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M20 8l-8 8 8 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
      ) : (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M12 24l8-8-8-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
      )}
    </button>
  );
}

export default function TeachingCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: true,
    adaptiveHeight: true,
    nextArrow: <Arrow direction="right" />, 
    prevArrow: <Arrow direction="left" />,
  };

  return (
    <Section id="teaching" classProp={teachingCarousel.section}>
      <Container spacing={['verticalXXXLrg']}>
        <SectionTitle
          elementName="teaching-action"
          title="Senior IT Instructor"
          preTitle="Showcase"
          subTitle="A glimpse into my hands-on coding sessions, inspiring and mentoring future developers."
        />
        <div className={teachingCarousel.carouselWrapper}>
          <Slider {...settings}>
            {images.map((img, idx) => (
              <div key={idx} className={teachingCarousel.slide}>
                <img src={img.src} alt={img.alt} className={teachingCarousel.image} />
              </div>
            ))}
          </Slider>
        </div>
        <div className={teachingCarousel.caption}>
          <p>
            Inspiring the next generation of coders through hands-on, in-person teaching sessions. Sharing knowledge, solving problems, and building real-world skills together.
          </p>
        </div>
      </Container>
    </Section>
  );
} 