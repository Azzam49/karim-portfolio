import { useState } 		from 'react';
import { TypeAnimation } 	from 'react-type-animation';

import Section 		from '../../structure/section';
import Container 	from '../../structure/container';

import space		from '../../utils/spacing.util';

import Icon 		from '../../utils/icon.util'

import HeroBg		from '../../blocks/hero.bg/bg-color-1';

import hero 		from '../../../styles/sections/index/hero.module.scss';
import button 		from '../../../styles/blocks/button.module.scss';

import content		from '../../../content/index/hero.json'


/**
 * TO DO LIST
 *
 * - Create a typog.modules.scss
 *   Load this module onto every component, and use predefined typography classes to keep typography consistent
 *
 * - space.modules.scss
 *   Load this module onto every component, and use predefined spacial classes to keep geometry consistent
 */

export default function Hero() {

	const [typingStatus, setTypingStatus] = useState('Initializing');

	return (
		<Section classProp={`${hero.section}`}>
			<Container spacing={'VerticalXXXL'}>
				<TypeAnimation className={`${hero.preHeader}`}
					sequence={[
						content.intro.startDelay,
						() => { setTypingStatus('typing') },
						content.intro.start,
						() => {	setTypingStatus('typed') },
						content.intro.deleteDelay,
						() => {	setTypingStatus('deleting') },
						content.intro.end,
						() => {	setTypingStatus('deleted') },
						content.intro.restartDelay,
					]}
					speed={content.intro.speed}
					deletionSpeed={content.intro.deletionSpeed}
					wrapper={content.intro.wrapper}
					repeat={Infinity}
				/>
				<section>
					<h1 className={hero.header}>
						{content.header.name}
						</h1>
					<h1 className={`${hero.header} ${hero.primaryDim}`}>
						{content.header.usp}
					</h1>
				</section>
				<section>
					<p className={`${hero.primaryBright} subtitle ${space(["verticalLrg"])}`}>
						{ content.paragraph }
					</p>					
				</section>
				<section>
					<div className={hero.buttonRow}>
						<button	className={`button ${button.primary}`}
								onClick={ () => window.location = 'mailto:azzam49coder@gmail.com' } >
							{content.buttons.first.title}
						</button>
						<button className={`button ${button.secondary} leaveSite ${hero.linkedinBtn}`}
								onClick={ ()=> window.open("https://www.linkedin.com/in/azzam-makki-78ab501a2/", "_blank") } >
							<Icon icon={["fab", "linkedin"]} style={{ marginRight: '0.5em' }} />
							{content.buttons.second.title}
						</button>
						<button className={`button ${button.secondary} leaveSite ${hero.udemyBtn}`}
								onClick={ ()=> window.open("https://www.udemy.com/user/azzam-hafiz/", "_blank") } >
							<Icon icon={["fab", "udemy"]} style={{ marginRight: '0.5em' }} />
							{content.buttons.third.title}
						</button>
						<button className={`button ${button.secondary} leaveSite ${hero.meetingBtn}`}
								onClick={ ()=> window.open("https://zcal.co/azzam-makki/30min", "_blank") } >
							<Icon icon={["fas", "calendar-alt"]} style={{ marginRight: '0.5em' }} />
							{content.buttons.fourth.title}
						</button>
						<button className={`button ${button.secondary} leaveSite ${hero.upworkBtn}`}
								onClick={ ()=> window.open("https://www.upwork.com/freelancers/~0108d94470c3f4fafd?viewMode=1", "_blank") } >
							<Icon icon={["fab", "upwork"]} style={{ marginRight: '0.5em' }} />
							Hire Me
						</button>
					</div>
				</section>
			</Container>
			<HeroBg theme="bg-color-1" />
		</Section>
	)
}