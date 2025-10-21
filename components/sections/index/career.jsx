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
					subTitle="Senior Software Engineer & DevOps Engineer at SmartRetail | Backend Developer & Data Analyst at SmartRetail | Senior Full Stack Instructor at Udemy | Full Stack Web Developer at Lenzo E-Commerce"
				/>
				<section className={career.area}>
					{/* Co-founder & IT Lead – LitFlip */}
					<article className={career.company}>
						<div className={career.companyContent}>
							<span className={career.companyHeader}>
								<h3>Co-founder & IT Lead – LitFlip</h3>
								<h4>March 2025 - Present</h4>
							</span>
							<ul className={career.list}>
								<li>Co-founded LitFlip, an immersive digital reading platform that replicates the tactile experience of physical books.</li>
								<li>Led the development of a 3D book reading interface using React, Three.js, and Next.js.</li>
								<li>Managed backend services and integrations, ensuring seamless user experiences.</li>
								<li>Oversaw the deployment and maintenance of the platform, focusing on scalability and performance.</li>
							</ul>
							<Badges list={litflipBadges} block="stack" fullContainer="fullContainer"/>
						</div>
						<div className={career.companyAlt}></div>
					</article>

					{/* Senior Software Engineer & DevOps Engineer | SmartRetail */}
					<article className={career.company}>
						<div className={career.companyContent}>
							<span className={career.companyHeader}>
								<h3>Senior Software Engineer & DevOps Engineer | SmartRetail</h3>
								<h4>December 2024 - Present</h4>
							</span>
							<p><b>Senior Engineer:</b></p>
							<ul className={career.list}>
								<li>Designed system architecture and tech specs for new product features</li>
								<li>Delivered business-critical features on schedule for both internal and client-facing tools</li>
								<li>Mentored junior developers and reviewed code for quality and consistency</li>
								<li>Worked cross-functionally with front-end, DevOps, and data teams for full project delivery</li>
							</ul>
							<p><b>DevOps:</b></p>
							<ul className={career.list}>
								<li>Built and maintained CI/CD pipelines for seamless deployments using GitHub Actions & AWS tools</li>
								<li>Managed infrastructure and deployments using AWS ECS, EC2, S3, Lambda, and EventBridge</li>
								<li>Automated backend job triggers using AWS Lambda & EventBridge</li>
								<li>Monitored logs and app health using AWS CloudWatch and New Relic</li>
								<li>Configured and managed containerized services (Docker + ECS)</li>
								<li>Optimized cost and performance by auditing resource usage and refining deployments</li>
								<li>Ensured high availability and scalability of applications in production environments</li>
							</ul>
							<Badges list={smartRetailDevOps} block="stack" fullContainer="fullContainer"/>
						</div>
						<div className={career.companyAlt}></div>
					</article>

					{/* Backend Developer & Data Analyst | SmartRetail */}
					<article className={career.company}>
						<div className={career.companyContent}>
							<span className={career.companyHeader}>
								<h3>Backend Developer & Data Analyst | SmartRetail</h3>
								<h4>January 2021 - December 2024</h4>
							</span>
							<ul className={career.list}>
								<li>Developed RESTful APIs using Django & DRF</li>
								<li>Wrote optimized queries with Django ORM & raw SQL (PostgreSQL, DynamoDB, MongoDB)</li>
								<li>Built client/internal reports using Python, Pandas, and database sources</li>
								<li>Created dashboards & visual outputs from data reports</li>
								<li>Built SPAs using ReactJS & Material UI</li>
								<li>Integrated 3rd-party services to meet business needs</li>
								<li>Improved system performance (SQL, APIs, data structure)</li>
								<li>Designed technical specs & architecture diagrams</li>
								<li>Mentored new developers & supported onboarding</li>
								<li>Led feature development for internal tools & client projects</li>
								<li>Collaborated with DevOps to build CI/CD pipelines & manage deployments</li>
								<li>Monitored and optimized app performance (AWS CloudWatch, New Relic)</li>
								<li><b>Tools & Tech:</b> Python, JS, Django, DRF, ReactJS, AWS (Lambda, ECS, S3, EventBridge), PostgreSQL, DynamoDB, MongoDB, SendGrid, Postman, PgAdmin, Anaconda</li>
							</ul>
							<Badges list={smartRetailBackend} block="stack" fullContainer="fullContainer"/>
						</div>
						<div className={career.companyAlt}></div>
					</article>

					{/* Senior Full Stack Instructor | Udemy */}
					<article className={career.company}>
						<div className={career.companyContent}>
							<span className={career.companyHeader}>
								<h3>Senior Full Stack Instructor | Udemy</h3>
								<h4>September 2019 - January 2021</h4>
							</span>
							<ul className={career.list}>
								<li>Developed and published comprehensive online courses, including &quot;Django 5 - Build a Complete Website from Scratch to Deploy,&quot; amassing over 22,000 students globally.</li>
								<li>Designed and delivered full-stack development curricula covering HTML, CSS, JavaScript, Django, and React, catering to learners from over 150 countries.</li>
								<li>Scripted, recorded, and edited high-quality instructional videos using tools like OBS Studio, Camtasia, and DaVinci Resolve, ensuring professional-grade content delivery.</li>
								<li>Demonstrated strong communication and presentation skills by breaking down complex technical topics into easy-to-understand lessons.</li>
							</ul>
							<Badges list={udemyInstructor} block="stack" fullContainer="fullContainer"/>
						</div>
						<div className={career.companyAlt}></div>
					</article>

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
							<Badges list={lenzoEcom} block="stack" fullContainer="fullContainer"/>
						</div>
						<div className={career.companyAlt}></div>
					</article>
				</section>
			</Container>
		</Section>
	)
}

// Badge lists for each career entry
const smartRetailDevOps = [
	{ key: 'aws', name: 'AWS', type: 'devicon' },
	{ key: 'docker', name: 'Docker', type: 'devicon' },
	{ key: 'github', name: 'GitHub Actions', type: 'devicon' },
	{ key: 'lambda', name: 'Lambda', type: 'devicon' },
	{ key: 'amazonwebservices', name: 'ECS/EC2/S3/EventBridge', type: 'devicon' },
	{ key: 'cloudwatch', name: 'CloudWatch', type: 'devicon' },
	{ key: 'newrelic', name: 'New Relic', type: 'devicon' },
	{ key: 'git', name: 'Git', type: 'devicon' },
	{ key: 'javascript', name: 'JavaScript', type: 'devicon' },
	{ key: 'python', name: 'Python', type: 'devicon' },
	{ key: 'nodejs', name: 'NodeJS', type: 'devicon' },
	{ key: 'react', name: 'React', type: 'devicon' },
]

const smartRetailBackend = [
	{ key: 'python', name: 'Python', type: 'devicon' },
	{ key: 'django', name: 'Django', type: 'devicon' },
	{ key: 'javascript', name: 'JavaScript', type: 'devicon' },
	{ key: 'react', name: 'ReactJS', type: 'devicon' },
	{ key: 'aws', name: 'AWS', type: 'devicon' },
	{ key: 'lambda', name: 'Lambda', type: 'devicon' },
	{ key: 'amazonwebservices', name: 'ECS/S3/EventBridge', type: 'devicon' },
	{ key: 'postgresql', name: 'PostgreSQL', type: 'devicon' },
	{ key: 'dynamodb', name: 'DynamoDB', type: 'devicon' },
	{ key: 'mongodb', name: 'MongoDB', type: 'devicon' },
	{ key: 'pandas', name: 'Pandas', type: 'devicon' },
	{ key: 'git', name: 'Git', type: 'devicon' },
	{ key: 'postman', name: 'Postman', type: 'devicon' },
	{ key: 'anaconda', name: 'Anaconda', type: 'devicon' },
]

const udemyInstructor = [
	{ key: 'django', name: 'Django', type: 'devicon' },
	{ key: 'python', name: 'Python', type: 'devicon' },
	{ key: 'javascript', name: 'JavaScript', type: 'devicon' },
	{ key: 'react', name: 'React', type: 'devicon' },
	{ key: 'html5', name: 'HTML5', type: 'devicon' },
	{ key: 'css3', name: 'CSS3', type: 'devicon' },
	{ key: 'obsstudio', name: 'OBS Studio', type: 'devicon' },
	{ key: 'camtasia', name: 'Camtasia', type: 'devicon' },
	{ key: 'davinciresolve', name: 'DaVinci Resolve', type: 'devicon' },
]

const lenzoEcom = [
	{ key: 'python', name: 'Python', type: 'devicon' },
	{ key: 'django', name: 'Django', type: 'devicon' },
	{ key: 'postgresql', name: 'PostgreSQL', type: 'devicon' },
	{ key: 'react', name: 'ReactJS', type: 'devicon' },
	{ key: 'javascript', name: 'JavaScript', type: 'devicon' },
	{ key: 'html5', name: 'HTML5', type: 'devicon' },
	{ key: 'css3', name: 'CSS3', type: 'devicon' },
	{ key: 'git', name: 'Git', type: 'devicon' },
]

const litflipBadges = [
	{ key: 'react', name: 'React', type: 'devicon' },
	{ key: 'threejs', name: 'Three.js', type: 'devicon' },
	{ key: 'nextjs', name: 'Next.js', type: 'devicon' },
	{ key: 'nodejs', name: 'NodeJS', type: 'devicon' },
	{ key: 'aws', name: 'AWS', type: 'devicon' },
	{ key: 'docker', name: 'Docker', type: 'devicon' },
	{ key: 'git', name: 'Git', type: 'devicon' },
]