'use client';

import { projectConstants } from '@/consts';
import { Flex, Image, Text, useMatches } from '@mantine/core';
import { useHover } from '@mantine/hooks';
import { FC } from 'react';

interface IFeatureProps {
	title: string;
	description: string;
	imageUri: string;
	targetUri: string;
	w?: string;
}

export const Feature: FC<IFeatureProps> = ({
	title,
	description,
	imageUri,
	w,
	// targetUri,
}) => {
	const { hovered, ref } = useHover();
	const headerFontSize = useMatches({ base: '18px', sm: '20px' });
	const descriptionFontSize = useMatches({ base: '16px', sm: '16px' });

	return (
		<Flex
			ref={ref}
			p='24px 32px'
			bd={`1px solid ${projectConstants.brand.primaryColorOpacity}`}
			bdrs='16px'
			bg='rgba(39, 125, 255, 0.05)'
			direction='column'
			gap='sm'
			style={{
				overflow: 'hidden',
				transition: 'transform 0.2s ease, box-shadow 0.2s ease',
				transform: hovered ? 'scale(1.04)' : 'scale(1)',
				boxShadow: hovered
					? '0 6px 20px rgba(39, 125, 255, 0.2)'
					: '0 2px 10px rgba(0, 0, 0, 0.05)',
				cursor: 'pointer',
			}}
			pos='relative'>
			<Image
				src={imageUri}
				alt='feature infographic'
				pos='absolute'
				right='-20px'
				bottom='-20px'
				w={w || '100px'}
				style={{ zIndex: 0 }}
			/>
			<Text
				color='fontBig'
				size={headerFontSize}
				fw='500'
				maw='70%'
				style={{ zIndex: 1 }}>
				{title}
			</Text>
			<Text size={descriptionFontSize} maw='70%' style={{ zIndex: 1 }}>
				{description}
			</Text>
		</Flex>
	);
};
