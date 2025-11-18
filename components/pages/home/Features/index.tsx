'use client';

import { Flex, Title, useMatches } from '@mantine/core';
import { Feature } from './Feature';
import { projectConstants } from '@/consts';

const Features = () => {
	const headerFontSize = useMatches({ base: '28px', sm: '36px' });

	return (
		<Flex direction='column' gap='xl' style={{ zIndex: '6' }}>
			<Title
				order={2}
				size={headerFontSize}
				fw='bold'
				style={{ color: 'white', lineHeight: 0.9 }}>
				{projectConstants.sections.useCases.header}
			</Title>
			<Flex
				direction={{ base: 'column', sm: 'row' }}
				justify='space-between'
				gap='lg'>
				{projectConstants.sections.useCases.tiles.map((feature, i) => (
					<Feature
						key={i}
						imageUri={feature.imgUri}
						targetUri=''
						title={feature.header}
						description={feature.description}
					/>
				))}
			</Flex>
		</Flex>
	);
};

export default Features;
