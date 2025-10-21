
import Container from '../structure/container';

// Section scss
import section from '../../styles/blocks/section.title.module.scss'

import { Element } from "react-scroll";

/**
 * Section header component
 * 
 * @param {string} * strings for header
 * @returns 
 */
export default function SectionTitle({ preTitle, title, subTitle, elementName=null }) {
	return (
		elementName ?
		<Element name={elementName}>
			<div className={`${section.title}`}>
				<h4>{preTitle}</h4>
				<h2>{title}</h2>
				<p className="subtitle">{subTitle}</p>
			</div>
		</Element>
		:
		<>
			<div className={`${section.title}`}>
				<h4>{preTitle}</h4>
				<h2>{title}</h2>
				<p className="subtitle">{subTitle}</p>
			</div>
		</>
	)

}