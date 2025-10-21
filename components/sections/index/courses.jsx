import CourseProject from '../../blocks/projects/course'
import content 		from '../../../content/projects/courses.json'

// Core packages
import React, { useEffect } from 'react';
import Image from 'next/image'

// Section structure
import Section from '../../structure/section';
import Container from '../../structure/container';

// Section general blocks
import SectionTitle from '../../blocks/section.title.block'
import SectionGridBg from '../../blocks/section.grid.block'

// Section specific blocks
import BadgesBlock from '../../blocks/about.badges.block'
import CopyBlock from '../../blocks/about.copy.block'

// Section scss
import about from '../../../styles/sections/index/about.module.scss';

// Animation
import { m, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup';

// Experience data
const exps = [
  {
    label: 'Students',
	value: 25000,
	suffix: '+',
  },
  {
    label: 'Minutes Taught',
	value: 89851,
	suffix: '+',
  },
  {
    label: 'Five Star Reviews',
	value: 180,
	suffix: '+',
  },
];

// Component to display each experience item
const ExpItem = ({ item, inView }) => {
	const { value, label, suffix } = item;

	return (
	  <div style={{ textAlign: 'center', marginBottom: '16px' }}>
		<div
		  style={{
			color: 'var(--secondary)',
			marginBottom: '16px',
			fontSize: '34px',
			fontWeight: 'bold',
		  }}
		>
		  {inView ? (
			<CountUp start={0} end={value} duration={2} separator="," suffix={suffix} />
		  ) : (
			0
		  )}
		</div>
		<div style={{ color: 'var(--primary)', fontSize: '18px' }}>{label}</div>
	  </div>
	);
  };

// Animation variants
const containerVariants = {
	hidden: { opacity: 0, y: 50 },
	visible: {
	  opacity: 1,
	  y: 0,
	  transition: {
		duration: 0.8,
		staggerChildren: 0.2,
	  },
	},
};

const itemVariants = {
	hidden: { opacity: 0, scale: 0.8 },
	visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

/**
 * Section: Courses
 * An overview of my courses.
 * 
 * @returns {jsx} <Courses />
 */
export default function Courses() {
	const controls = useAnimation();
	const { ref, inView } = useInView({
		triggerOnce: true, // Ensures animation happens only once
		threshold: 0.2, // Trigger when 20% of the component is visible
	});

	useEffect(() => {
		if (inView) {
		controls.start('visible');
		}
	}, [inView, controls]);

	return (
		<Section classProp={about.section}>	
			 <Container spacing={['verticalXXLrg']}> {/*verticalXXXLrg */}
				<SectionTitle
					elementName="my-courses"
					title="My Courses"
					preTitle="Overview"
					subTitle="Empowering learners with expert coding instruction and leveraging skills in full-stack development, UX/UI design, and systems architecture to build innovative digital solutions."
				/>
				<m.div
					style={{
						boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
						padding: '32px 56px',
						borderRadius: '8px',
						backgroundColor: 'var(--background-dim)'
					}}
					//framer-motion
					ref={ref}
					variants={containerVariants}
					initial="hidden"
					animate={controls} // Using the `controls` to manage animation
					>
					<div
						style={{
						display: 'flex',
						flexWrap: 'wrap',
						justifyContent: 'space-between',
						}}
					>
						{exps.map((item, index) => (
						<m.div
							key={index}
							style={{
							flex: '1 1 calc(33.33% - 16px)', // Adjust width for responsive layout
							margin: '8px',
							}}
						>
							<ExpItem item={item} inView={inView}/>
						</m.div>
						))}
					</div>
    			</m.div>

				{content.map( (data, index) => {
					return (
						<CourseProject content={data} index={index} key={index} />
					)
				})
				}
			</Container>
		</Section>
	)
}

const methods 	= [
	{ key: 'planet-moon', 		name: 'User Research', 		type: 'fad' },
	{ key: 'qrcode', 			name: 'Digital Strategy', 	type: 'fad' },
	{ key: 'window', 			name: 'Design Systems', 	type: 'fad' },
	{ key: 'cubes', 			name: 'Product Strategy', 	type: 'far' },
	{ key: 'layer-plus', 		name: 'Brand Strategy', 	type: 'fad' },
	{ key: 'solar-system', 		name: 'Operations', 		type: 'fad' },
]