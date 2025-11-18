import { projectConstants } from '@/consts';
import { Card, Flex, Text } from '@mantine/core';
import { FC, ReactNode } from 'react';

interface IMetricCardProps {
	icon: ReactNode;
	label: string;
	value: ReactNode;
}

export const MetricCard: FC<IMetricCardProps> = ({ icon, label, value }) => (
	<Card
		withBorder
		styles={{
			root: {
				border: `1px solid ${projectConstants.brand.primaryColorOpacity}`,
			},
		}}
		bg='none'
		padding='sm'
		radius='md'>
		<Flex direction='column' gap='lg'>
			<Flex align='center' gap='md'>
				{icon}
				<Text size='10px' color='fontSmall'>
					{label}
				</Text>
			</Flex>
			{value}
		</Flex>
	</Card>
);
