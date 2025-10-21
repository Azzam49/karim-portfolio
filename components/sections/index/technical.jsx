// Core packages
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
import about from '../../../styles/sections/index/about.module.scss'

/**
 * Section: Technical
 * Highlight your technical skills with a short blurb about you,
 * Then display the programs you are proficient with and the technologies you use if applicable.
 * 
 * @returns {jsx} <Technical />
 */
export default function Technical() {
	return (
		<Section classProp={`${about.section} borderBottom`}>	
			<Container spacing={['verticalXXXLrg']}>
				<SectionTitle
					elementName="technical"
					title="Technical"
					preTitle="Skills"
					subTitle="I build cross‑platform apps with Flutter and explore data analysis with Python."
				/>
				<section className={`${about.content} ${about.container}`}>
					<div className={about.copy}>
						<CopyBlock 
							title="How I build"
							icon={[ 'fat', 'chart-network' ]}
							copy="Pragmatic, user‑first, and data‑informed. I focus on clean UI, robust API integrations, and measurable impact."
							iconClass={about.icon}
							containerClass={about.container}
						/>
						<BadgesBlock 
							title="Software I work with" 
							copy="Tools that help me ship: editors, testing, and cloud services."
							list={software}
							block="software" 
							fullContainer="fullContainer"
							icon="grid-2-plus"
							containerClass={about.container}
							headerIcon={about.icon} 
						/>
						<BadgesBlock 
							title="Technologies I build with" 
							copy="Mobile first, with solid web and backend fundamentals."
							list={tech} 
							block="tech"
							fullContainer="fullContainer" 
							icon="laptop-code"
							containerClass={about.container}
							headerIcon={about.icon} 
						/>							
					</div>
					<div className={`${about.image} ${about.technicalSvg}`}>
						<Image src="/img/dataism-24.svg" width={477} height={1111} alt="Data Strings 01 by Colorpong: https://ywft.us/2177b695b" />
					</div>
				</section>	
			</Container>
			{/* <SectionGridBg gridSize={4}/> */}
		</Section>
	)
}

const software = [
	{ key: 'vscode', 		name: 'VSCode', 			type: 'devicon' },
	{ key: 'postman', 		name: 'Postman', 			type: 'devicon' },
	{ key: 'github', 		name: 'GitHub', 			type: 'devicon' },
	{ key: 'aws', 			name: 'AWS', 				type: 'devicon' },
	{ key: 'sheet-plastic', name: 'Pandas', 			type: 'fas' },
]

const tech	= [
	{ key: 'flutter', 	name: 'Flutter', 			type: 'devicon' },
	{ key: 'dart', 		name: 'Dart', 				type: 'devicon' },
	{ key: 'react', 		name: 'React', 				type: 'devicon' },
	{ key: 'nextjs', 		name: 'NextJS', 				type: 'devicon' },
	{ key: 'python', 	name: 'Python', 			type: 'devicon' },
	{ key: 'woocommerce', name: 'WooCommerce', 		type: 'devicon' },
	{ key: 'wordpress', 	name: 'WordPress', 		type: 'devicon' },
]