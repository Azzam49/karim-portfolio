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
import about from '../../../styles/sections/index/about.module.scss';

/**
 * Section: About
 * An overview of yourself.
 * Highlight your top level attributes and disciplines.
 * 
 * @returns {jsx} <About />
 */
export default function About() {
	return (
		<Section classProp={about.section}>	
			<Container spacing={['verticalXXXLrg']}>
				<SectionTitle
					elementName="about-me"
					title="About Me"
					preTitle="Synopsis"
					subTitle="Mobile Developer (Flutter) and aspiring Data Analyst. Selected for MIT Emerging Talent (2024/25), I build cross‑platform apps and explore data science to deliver helpful, human‑centered products."
				/>
				<section className={about.content}>
					<div className={about.image}>
						<img src="/img/karim.jpeg" alt="Karim Makie photo"/>
						{/* <Image src="/img/family-photo.jpg" width={600} height={800}/> */}
					</div>
					<div className={about.copy} >
						<CopyBlock 
							title="What I bring"
							containerClass={about.container}
							iconClass={about.icon}
							icon={[ 'fat', 'ear-listen' ]}
							copy="I led the end‑to‑end development of Lenzo’s shopping app in Flutter, integrating WooCommerce as the backend. I was selected (top 3%) for MIT Emerging Talent 2024/25, where I focused on Python, data analysis, and NLP projects. I value clear communication, ownership, and learning fast."
						/>
						<BadgesBlock 
							title="Focus areas" 
							containerClass={about.container}
							list={methods} 
							fullContainer="fullContainer"
							block="methods" 
							icon="fingerprint"
							copy="Shipping reliable mobile apps, integrating APIs that matter, and using data to personalize experiences."
							//invertedColor="invertedColor"
							headerIcon={`${about.icon}`}
						/>
					</div>
				</section>	
			</Container>
		</Section>
	)
}

const methods 	= [
	{ key: 'mobile', 			name: 'Flutter Apps', 		type: 'fas' },
	{ key: 'server', 			name: 'API Integration', 	type: 'fas' },
	{ key: 'chart-line', 		name: 'Data Analysis', 		type: 'fas' },
	{ key: 'user-check', 		name: 'UX Thinking', 		type: 'fas' },
	{ key: 'repeat', 			name: 'Iterative Delivery', 	type: 'fas' },
]