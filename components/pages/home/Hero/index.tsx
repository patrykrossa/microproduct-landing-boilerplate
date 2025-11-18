'use client';

import { projectConstants } from '@/consts';
import {
	Box,
	Button,
	Center,
	Flex,
	Text,
	Title,
	Tooltip,
	useMatches,
} from '@mantine/core';

const Hero = () => {
	const headerFontSize = useMatches({ base: '36px', sm: '48px' });
	const descriptionFontSize = useMatches({ base: '20px', sm: '24px' });
	const buttonSize = useMatches({ base: 'md', sm: 'lg' });

	const scrollToContact = () => {
		const element = document.getElementById('contactSection');
		element?.scrollIntoView({
			behavior: 'smooth',
			block: 'start',
			inline: 'nearest',
		});
	};

	return (
		<Center h='80vh' id={`${projectConstants.navlinks[0]}Section`}>
			<Box
				style={{
					backgroundImage: `url(${projectConstants.sections.hero.bgImgUri})`,
					zIndex: '1',
					backgroundRepeat: 'no-repeat',
					backgroundSize: 'cover',
				}}
				pos='absolute'
				left='0'
				top='0'
				w='100vw'
				h='120vh'
			/>
			<Box
				bg='primary'
				opacity='0.4'
				h='34em'
				w='34em'
				pos='absolute'
				style={{
					zIndex: '0',
					filter: 'blur(17em)',
					borderRadius: '50%',
					bottom: '6em',
					right: '0',
				}}
			/>
			<Flex direction='column' align='center' gap='lg' style={{ zIndex: '1' }}>
				<Title
					order={1}
					fw='bold'
					size={headerFontSize}
					style={{ textAlign: 'center', color: 'white', lineHeight: 0.9 }}>
					{projectConstants.sections.hero.header.split('<br/>')[0]} <br />
					{projectConstants.sections.hero.header.split('<br/>')[1]}
				</Title>
				<Text
					color='fontSmall'
					fw='300'
					size={descriptionFontSize}
					style={{ textAlign: 'center' }}
					maw='80%'>
					{projectConstants.sections.hero.description}
				</Text>
				<Flex align='center' gap='md' mt='lg'>
					<Button size={buttonSize} onClick={scrollToContact}>
						Get early access
					</Button>
					<Tooltip label='Coming soon' p='8px'>
						<Button
							data-disabled
							bg='none'
							size={buttonSize}
							variant='outline'
							bd={`1px solid ${projectConstants.brand.primaryColorOpacity}`}>
							API Docs
						</Button>
					</Tooltip>
				</Flex>
			</Flex>
		</Center>
	);
};

export default Hero;
