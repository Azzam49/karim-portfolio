import Hero 		from '../components/sections/index/hero'
import Looking 		from '../components/sections/index/looking'
import About 		from '../components/sections/index/about'
import Courses 		from '../components/sections/index/courses'
import Technical 	from '../components/sections/index/technical'
import Career 		from '../components/sections/index/career'
import FeaturedProjects	from '../components/sections/projects/featured'
import FeaturedAchievements	from '../components/sections/projects/achievements'
import TeachingCarousel from '../components/sections/index/teaching-carousel'

import Color 		from '../components/utils/page.colors.util'

import colors 		from '../content/index/_colors.json'

//
export default function HomePage() {

	return (
		<>
			<Color colors={colors} />
			<Hero />
			{/* <Looking /> */}
			<About />
			<TeachingCarousel />
			{/* <FeaturedProjects /> */}

			{/* TODO : work on adding the FeaturedAchievements*/}
			{/* <FeaturedAchievements /> */}
			<Courses />
			<Career />
			<Technical />
			
		</>
	);
}