import Image from 'next/image'

import { useEffect } from 'react'
import { m, useAnimation } from "framer-motion"
import { useInView } from 'react-intersection-observer'

import Badges from '../../utils/badge.list.util'
import Icon from '../../utils/icon.util'

import button 		from '../../../styles/blocks/button.module.scss';
// import css 			from '../../../styles/sections/projects/featured.module.scss'
import css 			from '../../../styles/sections/projects/course.module.scss'

export default function CourseProject({ content }, index) {

	const { project, url, repo, descriptionTitle, description, stack, imageOptions, images } = content

	const controls = useAnimation();
	const { ref, inView } = useInView({
		"threshold": 0.25,
		"triggerOnce": false
	})

	useEffect(() => {
		if (inView) { controls.start("visible") }
		if (!inView) { controls.start("hidden") }
	}, [controls, inView])

	return (
		<>
			<m.section
				key={index}
				// framer-motion
				ref={ref}
				variants={container}
				initial={["rest", "hidden"]}
				whileHover="hover"
				animate={controls}>
				<div className={css.cardsContainer}>
					<div className={css.courseCard}>
						<div className={css.courseInfo}>
							<h3>Django 5 Course</h3>
                            <div  className={css.description}>
                                <p>
                                On 2024 Learn Django 5 by building Real World Project from Scratch to Deployment with a Bootstrap 5 Template
                                </p>
                            </div>
							<button className={`button ${button.primary} leaveSite`}
                                onClick={ ()=> window.open("https://www.udemy.com/course/django-5-build-a-complete-website-from-scratch-to-deploy/?couponCode=ST22FS22724", "_blank") }>
                                Enroll Now
                            </button>
						</div>

						<div className="courseImage">
							<Image src={"/img/django-course.png"} alt="Course Image" width="420" height="300" />
						</div>
					</div>
				</div>
			</m.section>
		</>
	)
}

const container = {
	hidden: {
		transition: {
			delayChildren: 0.725,
			staggerChildren: 0.0625
		}
	},
	visible: {
		transition: {
			delayChildren: 0.725,
			staggerChildren: 0.25,
		}
	},
	rest: {
		transition: {
			delayChildren: 0,
			staggerChildren: 0,
		}
	}
}
