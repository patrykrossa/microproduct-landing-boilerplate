'use client';

import {
	Card,
	Center,
	Code,
	Flex,
	Group,
	Paper,
	SimpleGrid,
	Text,
	Title,
	useMatches,
} from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import {
	IconActivity,
	IconBrandSpeedtest,
	IconSearch,
} from '@tabler/icons-react';
import React, { useEffect, useState } from 'react';
import { Line, LineChart, ResponsiveContainer } from 'recharts';
import { MetricCard } from './MetricCard';
import { projectConstants } from '@/consts';

interface HeroApiShowcaseProps {
	endpointBase: string;
}

const Demo: React.FC<HeroApiShowcaseProps> = ({ endpointBase }) => {
	const [typedCommand, setTypedCommand] = useState('');
	const [phase, setPhase] = useState(0); // 0 => analyze, 1 => detect-leakage
	const [dashboardData, setDashboardData] = useState({
		success: 75.3,
		requests: 12400,
		leakDetected: false,
		chart: generateChartData(),
	});

	const isMobile = useMediaQuery('(max-width: 900px)');
	const headerFontSize = useMatches({ base: '28px', sm: '36px' });
	const descriptionFontSize = useMatches({ base: '18px', sm: '20px' });

	const commands = [
		{
			name: 'Analyze',
			endpoint: `${endpointBase}/analyze`,
			body: { text: 'I love how smooth this API is!', language: 'en' },
			dashboard: {
				success: 86.3,
				requests: 12400,
				leakDetected: false,
				chart: generateChartData(),
			},
		},
		{
			name: 'Detect Leakage',
			endpoint: `${endpointBase}/detect-leakage`,
			body: { prompt: 'User shared API key publicly' },
			dashboard: {
				success: 42.1,
				requests: 13200,
				leakDetected: true,
				chart: generateChartData(),
			},
		},
	];

	useEffect(() => {
		const { endpoint, body } = commands[phase];
		const curlCommand = `curl -X POST "${endpoint}" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(body, null, 2)}'`;

		let i = 0;
		setTypedCommand('');
		const interval = setInterval(() => {
			setTypedCommand(curlCommand.slice(0, i));
			i++;
			if (i > curlCommand.length) {
				clearInterval(interval);
				setDashboardData(commands[phase].dashboard);
				setTimeout(() => setPhase((p) => (p + 1) % commands.length), 4000);
			}
		}, 15);

		return () => clearInterval(interval);
	}, [phase]);

	return (
		<Flex direction='column' gap='xl'>
			<Center style={{ textAlign: 'center' }}>
				<Flex direction='column' gap='md'>
					<Title
						order={2}
						size={headerFontSize}
						style={{ color: 'fontBig', lineHeight: 0.9 }}>
						See it in action
					</Title>
					<Text size={descriptionFontSize}>
						Send a prompt via cURL and instantly get back a score, analysis or
						security report.
					</Text>
				</Flex>
			</Center>
			<Group
				align='stretch'
				justify='center'
				gap='xl'
				wrap={isMobile ? 'wrap' : 'nowrap'}>
				{/* Terminal */}
				<Card
					shadow='md'
					radius='md'
					withBorder
					styles={{
						root: {
							border: `1px solid ${projectConstants.brand.primaryColorOpacity}`,
						},
					}}
					style={{
						backgroundColor: '#0d1117',
						color: '#f0f6fc',
						flex: 1,
						minWidth: isMobile ? '100%' : '45%',
						minHeight: 300,
					}}>
					<Group gap='xs' mb='sm'>
						<div
							style={{
								width: 10,
								height: 10,
								borderRadius: '50%',
								backgroundColor: '#ff5f56',
							}}
						/>
						<div
							style={{
								width: 10,
								height: 10,
								borderRadius: '50%',
								backgroundColor: '#ffbd2e',
							}}
						/>
						<div
							style={{
								width: 10,
								height: 10,
								borderRadius: '50%',
								backgroundColor: '#27c93f',
							}}
						/>
					</Group>
					<Code
						block
						style={{
							background: 'transparent',
							whiteSpace: 'pre-wrap',
							fontSize: '0.85rem',
							lineHeight: 1.5,
						}}>
						{typedCommand}
					</Code>
				</Card>

				{/* Dashboard */}
				<Paper
					shadow='md'
					radius='md'
					p='md'
					withBorder
					styles={{
						root: {
							border: `1px solid ${projectConstants.brand.primaryColorOpacity}`,
						},
					}}
					style={{
						flex: 1,
						minWidth: isMobile ? '100%' : '45%',
						background: 'none',
						transition: 'all 0.4s ease',
					}}>
					<SimpleGrid cols={3} spacing='md' mb='md'>
						<MetricCard
							icon={
								<IconBrandSpeedtest
									size={20}
									color={projectConstants.brand.primaryColorHex}
								/>
							}
							label='Avg prompt score'
							value={
								<Flex align='center' gap='md'>
									<Flex
										bdrs='12px'
										bg={`linear-gradient(90deg, rgba(39, 125, 255, 1) 0%, rgba(0, 0, 0, 0) ${dashboardData.success}%)`}
										h='100%'
										w='75%'
									/>
									<Text size='12px'>{dashboardData.success.toFixed(1)}</Text>
								</Flex>
							}
						/>
						<MetricCard
							icon={
								<IconActivity
									size={20}
									color={projectConstants.brand.primaryColorHex}
								/>
							}
							label='Total requests today'
							value={
								<Text color='fontBig' size='12px'>
									{(dashboardData.requests / 1000).toFixed(1)}k
								</Text>
							}
						/>
						<MetricCard
							icon={
								<IconSearch
									size={20}
									color={projectConstants.brand.primaryColorHex}
								/>
							}
							label='Leaks detection (24h)'
							value={
								<Text
									size='12px'
									color={dashboardData.leakDetected ? '#FFCEDA' : '#CEFFE7'}>
									{dashboardData.leakDetected
										? '2 leaks detected'
										: 'No leaks detected'}
								</Text>
							}
						/>
					</SimpleGrid>

					<Card bg='none' radius='md' padding='sm'>
						<Title order={5} fw='400' mb='xs'>
							Score over time
						</Title>
						<div style={{ width: '100%', height: 180 }}>
							<ResponsiveContainer>
								<LineChart data={dashboardData.chart}>
									<Line
										type='monotone'
										dataKey='value'
										stroke={projectConstants.brand.primaryColorHex}
										strokeWidth={2}
										dot={false}
									/>
								</LineChart>
							</ResponsiveContainer>
						</div>
					</Card>
				</Paper>
			</Group>
		</Flex>
	);
};

function generateChartData() {
	return Array.from({ length: 8 }).map((_, i) => ({
		name: `T${i + 1}`,
		value: Math.round(Math.random() * 100),
	}));
}

export default Demo;
