import { projectConstants } from '@/consts';
import { Button, Flex, Text } from '@mantine/core';
import {
	IconBrandDiscord,
	IconBrandLinkedin,
	IconBrandX,
} from '@tabler/icons-react';
import Link from 'next/link';
import { FC } from 'react';

interface INavlinksProps {
	close?: () => void;
}

export const Navlinks: FC<INavlinksProps> = ({ close }) => {
	return (
		<Flex direction={{ base: 'column', sm: 'row' }} align='center' gap='lg'>
			{projectConstants.navlinks.map((navlink, i) => (
				<Link
					key={i}
					href={navlink.uri}
					scroll
					onClick={close}
					style={{ textDecoration: 'none', cursor: 'pointer' }}>
					<Text
						color='fontSmall'
						onClick={close}
						style={{ textDecoration: 'none', cursor: 'pointer' }}>
						{navlink.text}
					</Text>
				</Link>
			))}
			<Link
				href='/#contactSection'
				scroll
				onClick={close}
				style={{ textDecoration: 'none', cursor: 'pointer' }}>
				<Button onClick={close}>Get early access</Button>
			</Link>
			<Flex hiddenFrom='sm' gap='xl' mt='lg'>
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
					<IconBrandDiscord color={projectConstants.brand.primaryColorHex} />
				</Link>
				<Link
					href={projectConstants.brand.linkedinUri}
					target='_blank'
					style={{ cursor: 'pointer' }}>
					<IconBrandLinkedin color={projectConstants.brand.primaryColorHex} />
				</Link>
			</Flex>
		</Flex>
	);
};
