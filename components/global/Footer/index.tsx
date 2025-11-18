'use client';

import WidthContainer from '@/components/shared/WidthContainer';
import { projectConstants } from '@/consts';
import { Box, Center, Divider, Flex, Image, Text } from '@mantine/core';
import {
	IconBrandDiscord,
	IconBrandLinkedin,
	IconBrandX,
} from '@tabler/icons-react';
import Link from 'next/link';

const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<Box bg='black'>
			<Flex py='72px' visibleFrom='md'>
				<WidthContainer>
					<Flex justify='space-between'>
						<Flex direction='column'>
							<Image
								src={projectConstants.brand.logotypeUri}
								w='200px'
								alt={`${projectConstants.brand.name} logotype`}
							/>
							<Text size='16px' fw='300' color='fontSmall'>
								{projectConstants.sections.hero.header.split('<br/>')[0]} <br />
								{projectConstants.sections.hero.header.split('<br/>')[1]}
							</Text>
							<Flex gap='lg' mt='lg'>
								<Link
									href={projectConstants.brand.xUri}
									target='_blank'
									style={{ cursor: 'pointer' }}>
									<IconBrandX color={projectConstants.brand.primaryColorHex} />
								</Link>
								<Link
									href={projectConstants.brand.discordUri}
									target='_blank'
									style={{ cursor: 'pointer' }}>
									<IconBrandDiscord
										color={projectConstants.brand.primaryColorHex}
									/>
								</Link>
								<Link
									href={projectConstants.brand.linkedinUri}
									target='_blank'
									style={{ cursor: 'pointer' }}>
									<IconBrandLinkedin
										color={projectConstants.brand.primaryColorHex}
									/>
								</Link>
							</Flex>
						</Flex>
						<Flex gap='xl'>
							<Flex direction='column' gap='lg'>
								{projectConstants.navlinks.map((navlink, i) => (
									<Link
										key={i}
										href={navlink.uri}
										scroll
										style={{ textDecoration: 'none', cursor: 'pointer' }}>
										<Text
											size='14px'
											color='fontSmall'
											style={{ textDecoration: 'none', cursor: 'pointer' }}>
											{navlink.text}
										</Text>
									</Link>
								))}
							</Flex>
							<Flex direction='column' gap='lg'>
								<Link
									href='/privacy'
									style={{ textDecoration: 'none', cursor: 'pointer' }}>
									<Text size='14px' color='fontSmall'>
										Privacy policy
									</Text>
								</Link>
								{/* <Link
									href=''
									style={{ textDecoration: 'none', cursor: 'pointer' }}>
									<Text size='14px' color='fontSmall'>
										Terms of service
									</Text>
								</Link> */}
							</Flex>
						</Flex>
					</Flex>
				</WidthContainer>
			</Flex>
			<Divider color='primary' opacity='0.4' />
			<WidthContainer withPadding>
				<Center>
					<Text color='fontBig' size='12px'>
						©{currentYear} All rights reserved
					</Text>
				</Center>
			</WidthContainer>
		</Box>
	);
};

export default Footer;
