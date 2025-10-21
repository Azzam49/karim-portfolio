// Core packages
import Image from 'next/image'

import Badges 		from '../../utils/badge.list.util'

// Section structure
import Section from '../../structure/section';
import Container from '../../structure/container';

// Section general blocks
import SectionTitle from '../../blocks/section.title.block'
import SectionGridBg from '../../blocks/section.grid.block'

// Career scss
import career from '../../../styles/sections/index/career.module.scss'

/**
 * Section: Career
 *
 * @returns {jsx} <Career />
 */
export default function Career() {
	return (
		<Section id="career" classProp={`${career.section} borderBottom`}>
			<Container spacing={['verticalXXXLrg']}>
				<SectionTitle
					title="Experience"
					preTitle="Career"
					subTitle="Mobile Developer at Lenzo | MIT Emerging Talent Fellow (2024/25) | WordPress Developer at Daleel Group"
				/>
				<section className={career.area}>
					{/* Mobile Developer – Lenzo E‑Commerce */}
					<article className={career.company}>
						<div className={career.companyContent}>
							<span className={career.companyHeader}>
								<h3>Mobile Developer | Lenzo E‑Commerce</h3>
								<h4>2021 - 2024</h4>
							</span>
							<ul className={career.list}>
								<li>Built and maintained a production Flutter shopping app integrated with WooCommerce API.</li>
								<li>Owned end‑to‑end delivery: UI, state management, API integration, testing, and Play Store releases.</li>
								<li>Implemented product search, cart, checkout, and user profiles; optimized performance and UX.</li>
							</ul>
							<Badges list={lenzoBadges} block="stack" fullContainer="fullContainer"/>
						</div>
						<div className={career.companyAlt}></div>
					</article>

					{/* MIT Emerging Talent – Certificate in Computer & Data Science */}
					<article className={career.company}>
						<div className={career.companyContent}>
							<span className={career.companyHeader}>
								<h3>MIT Emerging Talent – Certificate in Computer & Data Science</h3>
								<h4>2024 - 2025</h4>
							</span>
							<ul className={career.list}>
								<li>Selected among top 3% of 8,000+ applicants for the program.</li>
								<li>Completed MITx 6.00.1x and 6.00.2x; focus on Python, data analysis, and ML.</li>
								<li>Led an NLP project using BERTopic and keyword extraction to analyze digital inclusion barriers.</li>
								<li>Started an individual capstone: recommendation system for Lenzo’s app using behavioral data.</li>
							</ul>
							<Badges list={mitBadges} block="stack" fullContainer="fullContainer"/>
						</div>
						<div className={career.companyAlt}></div>
					</article>

					{/* WordPress Developer – Daleel Group (Freelance) */}
					<article className={career.company}>
						<div className={career.companyContent}>
							<span className={career.companyHeader}>
								<h3>WordPress Developer | Daleel Group (Freelance)</h3>
								<h4>2018 - 2021</h4>
							</span>
							<ul className={career.list}>
								<li>Built multiple WordPress sites: main academic site, personal portfolio for founder, and Daleel Tech.</li>
								<li>Customized themes/plugins and improved site performance and content workflows.</li>
							</ul>
							<Badges list={daleelBadges} block="stack" fullContainer="fullContainer"/>
						</div>
						<div className={career.companyAlt}></div>
					</article>

					{/* Senior Full Stack Instructor | Udemy */}
					{/* Removed for Karim's profile */}

					{/* Full Stack Web Developer | Lenzo E-Commerce */}
					<article className={career.company}>
						<div className={career.companyContent}>
							<span className={career.companyHeader}>
								<h3>Full Stack Web Developer | Lenzo E-Commerce</h3>
								<h4>March 2017 - September 2019</h4>
							</span>
							<ul className={career.list}>
								<li>Designed and developed full-stack web solutions leveraging Python, Django, PostgreSQL, and modern frontend technologies like ReactJS, HTML, and CSS.</li>
								<li>Implement solutions to business that increase net sales by 25%, achieving more customer engagement and smart stock management for the E-Commerce</li>
								<li>Implemented efficient database schemas to boost performance and streamline data management</li>
							</ul>
							<Badges list={daleelBadges} block="stack" fullContainer="fullContainer"/>
						</div>
						<div className={career.companyAlt}></div>
					</article>
				</section>
			</Container>
		</Section>
	)
}

// Badge lists for each career entry
const lenzoBadges = [
	{ key: 'flutter', name: 'Flutter', type: 'devicon' },
	{ key: 'dart', name: 'Dart', type: 'devicon' },
	{ key: 'woocommerce', name: 'WooCommerce', type: 'devicon' },
	{ key: 'wordpress', name: 'WordPress', type: 'devicon' },
	{ key: 'git', name: 'Git', type: 'devicon' },
]

const mitBadges = [
	{ key: 'python', name: 'Python', type: 'devicon' },
	{ key: 'pandas', name: 'Pandas', type: 'devicon' },
	{ key: 'numpy', name: 'NumPy', type: 'devicon' },
	{ key: 'scikitlearn', name: 'scikit-learn', type: 'devicon' },
	{ key: 'project-diagram', name: 'BERTopic', type: 'fas' },
]

const daleelBadges = [
	{ key: 'wordpress', name: 'WordPress', type: 'devicon' },
	{ key: 'php', name: 'PHP', type: 'devicon' },
	{ key: 'css3', name: 'CSS3', type: 'devicon' },
	{ key: 'html5', name: 'HTML5', type: 'devicon' },
	{ key: 'git', name: 'Git', type: 'devicon' },
]