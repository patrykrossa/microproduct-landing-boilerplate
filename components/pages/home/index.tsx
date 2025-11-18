import WidthContainer from '@/components/shared/WidthContainer';
import Hero from './Hero';
import Features from './Features';
import Pricing from './Pricing';
import { Flex } from '@mantine/core';
import Contact from './Contact';
import Demo from './Demo';
import { projectConstants } from '@/consts';

const Home = () => {
	return (
		<WidthContainer>
			<Flex direction='column' gap={{ base: '100px', sm: '80px' }}>
				<Hero />
				<Features />
				<Demo endpointBase={projectConstants.metadata.openGraph.url} />
				<Pricing />
				<Contact />
			</Flex>
		</WidthContainer>
	);
};

export default Home;
