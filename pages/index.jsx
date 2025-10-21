import Hero 		from '../components/sections/index/hero'
import Looking 		from '../components/sections/index/looking'
import About 		from '../components/sections/index/about'
import Courses 		from '../components/sections/index/courses'
import Technical 	from '../components/sections/index/technical'
import Career 		from '../components/sections/index/career'
import FeaturedProjects	from '../components/sections/projects/featured'
import FeaturedAchievements	from '../components/sections/projects/achievements'
import ProjectsGallery from '../components/sections/index/projects-gallery'
import CertificatesCarousel from '../components/sections/index/certificates'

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
			<ProjectsGallery />
			{/* <FeaturedProjects /> */}

			{/* TODO : work on adding the FeaturedAchievements*/}
			{/* <FeaturedAchievements /> */}
			<CertificatesCarousel />
			<Career />
			<Technical />
			
		</>
	);
}