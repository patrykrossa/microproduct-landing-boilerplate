'use client';

import {
	Box,
	Center,
	Flex,
	Image,
	Text,
	Title,
	useMatches,
} from '@mantine/core';
import { IconMailFilled } from '@tabler/icons-react';
import Link from 'next/link';
import { Newsletter } from './Newsletter';
import { projectConstants } from '@/consts';

const Contact = () => {
	const headerFontSize = useMatches({ base: '28px', sm: '36px' });
	const descriptionFontSize = useMatches({ base: '18px', sm: '20px' });
	const textAlign = useMatches({ base: 'center', sm: 'start' });

	return (
		<Center
			pos='relative'
			pb='120px'
			id='contactSection'
			style={{ zIndex: '5' }}>
			<Box
				bg='primary'
				opacity='0.4'
				h='34em'
				w='34em'
				maw='90vw'
				pos='absolute'
				style={{
					zIndex: '0',
					filter: 'blur(17em)',
					borderRadius: '50%',
					bottom: '0',
					left: '0',
				}}
			/>
			<Flex
				gap={{ base: 'xl', sm: '10vw' }}
				direction={{ base: 'column', sm: 'row' }}
				align={{ base: 'center', sm: 'flex-start' }}>
				<Newsletter />
				<Flex
					direction='column'
					align={{ base: 'center', sm: 'flex-start' }}
					gap='lg'
					style={{
						zIndex: '1',
						textAlign: textAlign as unknown as undefined,
						lineHeight: 0.9,
					}}>
					<Title
						order={2}
						size={headerFontSize}
						fw='600'
						style={{ color: 'white' }}>
						Contact us
					</Title>
					<Text size={descriptionFontSize}>
						Feel free to drop us a line — whether it’s feedback, a feature idea,
						or a partnership inquiry. <br />
						We'd love to hear from you!
					</Text>
					<Flex align='center' gap='md'>
						<IconMailFilled
							size='24px'
							color={projectConstants.brand.primaryColorHex}
						/>
						<Link
							style={{ textDecoration: 'none', cursor: 'pointer' }}
							href={`mailto:${projectConstants.brand.email}`}>
							<Text color='fontBig' fw='600' size={descriptionFontSize}>
								{projectConstants.brand.email}
							</Text>
						</Link>
					</Flex>
				</Flex>
			</Flex>
			<Image
				src={projectConstants.brand.outlinedLogotypeUri}
				alt={`${projectConstants.brand.name} outlined logo`}
				w='100vw'
				h={{ base: '50%', sm: 'auto' }}
				pos='absolute'
				bottom='0'
			/>
		</Center>
	);
};

export default Contact;
