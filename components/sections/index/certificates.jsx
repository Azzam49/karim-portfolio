import React from 'react';
import Slider from 'react-slick';

import Section from '../../structure/section';
import Container from '../../structure/container';
import SectionTitle from '../../blocks/section.title.block';

import styles from '../../../styles/sections/index/certificates.module.scss';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const certificateImages = [
  { src: '/img/certificates/certificate_1.png', alt: 'Certificate 1' },
  { src: '/img/certificates/certificate_2.png', alt: 'Certificate 2' },
  { src: '/img/certificates/certificate_3.png', alt: 'Certificate 3' },
];

export default function CertificatesCarousel() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2800,
    arrows: false,
    adaptiveHeight: true,
    pauseOnHover: false,
  };

  return (
    <Section classProp={`${styles.section} borderBottom`}>
      <Container spacing={['verticalXXXLrg']}>
        <SectionTitle
          elementName="certificates"
          title="Certificates"
          preTitle="Learning"
          subTitle="A quick glance at recent certificates and course completions."
        />
        <div className={styles.carouselWrapper}>
          <Slider {...settings}>
            {certificateImages.map((img, idx) => (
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


