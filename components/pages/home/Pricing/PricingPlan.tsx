'use client';

import { projectConstants } from '@/consts';
import { Button, Flex, Text, Tooltip, useMatches } from '@mantine/core';
import { useHover } from '@mantine/hooks';
import { IconCheck } from '@tabler/icons-react';
import { FC, ReactNode } from 'react';

interface IPricingPlanProps {
	name: string;
	price: ReactNode;
	benefits: string[];
	buttonText: string;
	isRecommended?: boolean;
}

export const PricingPlan: FC<IPricingPlanProps> = ({
	name,
	price,
	benefits,
	buttonText,
	isRecommended,
}) => {
	const { hovered, ref } = useHover();
	const nameFontSize = useMatches({ base: '18px', sm: '20px' });
	const benefitFontSize = useMatches({ base: '16px', sm: '16px' });
	const iconSize = useMatches({ base: '20px', sm: '24px' });

	const borderColor = hovered
		? 'primary'
		: `${projectConstants.brand.primaryColorOpacity}`;
	const bg = hovered
		? 'linear-gradient(0deg,rgba(39, 125, 255, 0.4) 0%, rgba(0, 0, 0, 0) 70%)'
		: 'none';
	const recommendedBanner = isRecommended ? (
		<Flex
			p='8px'
			bg='primary'
			bdrs='8px'
			pos='absolute'
			top='0'
			right='16px'
			style={{ transform: 'translate(0, -50%)' }}>
			<Text color='white' fw='500' size='10px'>
				MOST POPULAR
			</Text>
		</Flex>
	) : null;

	return (
		<Flex
			bd={`1px solid ${borderColor}`}
			bdrs='16px'
			maw='350px'
			p='32px'
			bg={bg}
			direction='column'
			pos='relative'
			gap='xl'
			justify='space-between'
			style={{
				transition: 'transform 0.2s ease, box-shadow 0.2s ease',
				transform: hovered ? 'scale(1.04)' : 'scale(1)',
				boxShadow: hovered
					? '0 6px 20px rgba(39, 125, 255, 0.2)'
					: '0 2px 10px rgba(0, 0, 0, 0.05)',
			}}
			ref={ref}>
			{recommendedBanner}
			<Flex direction='column' gap='lg'>
				<Flex direction='column' color='primary'>
					<Text color='fontBig' size={nameFontSize}>
						{name}
					</Text>
					{price}
				</Flex>
				{benefits.map((benefit, index) => (
					<Flex align='center' gap='md' key={`${benefit}-${index}`}>
						<IconCheck
							size={iconSize}
							style={{ minWidth: iconSize }}
							color='green'
						/>
						<Text
							size={benefitFontSize}
							fw={index === 0 ? '500' : '400'}
							color={index === 0 ? 'fontBig' : 'rgba(255, 255, 255, 0.6)'}>
							{benefit}
						</Text>
					</Flex>
				))}
			</Flex>
			<Tooltip label='Coming soon' p='8px'>
				<Button
					data-disabled
					bg={`${projectConstants.brand.primaryColorOpacity}`}>
					{buttonText}
				</Button>
			</Tooltip>
		</Flex>
	);
};
