'use client';

import { Center, Flex, Text, Title, useMatches } from '@mantine/core';
import { PricingPlan } from './PricingPlan';
import { projectConstants } from '@/consts';

const Pricing = () => {
	const headerFontSize = useMatches({ base: '28px', sm: '36px' });
	const descriptionFontSize = useMatches({ base: '19px', sm: '20px' });
	const priceFontSize = useMatches({ base: '28px', sm: '32px' });

	return (
		<Center id='pricingSection' style={{ zIndex: '5' }}>
			<Flex direction='column' gap='lg' align='center'>
				<Title
					order={2}
					size={headerFontSize}
					fw='bold'
					style={{ color: 'white', lineHeight: 0.9 }}>
					Plans & Pricing
				</Title>
				<Text
					size={descriptionFontSize}
					fw='light'
					maw='60%'
					style={{ textAlign: 'center' }}>
					Simple, transparent pricing. Start for free — upgrade when you need
					more.
				</Text>
				<Flex direction={{ base: 'column', sm: 'row' }} gap='xl' mt='xl'>
					<PricingPlan
						name='Standard'
						price={
							<Text fw='600' size={priceFontSize} color='primary'>
								Free
							</Text>
						}
						benefits={projectConstants.sections.pricing.free.features}
						buttonText='Start for free'
					/>
					<PricingPlan
						// isRecommended
						name='Premium'
						price={
							<Flex color='primary' gap='xs' align='center'>
								<Text fw='600' size={priceFontSize} color='primary'>
									${projectConstants.sections.pricing.premium.price}
								</Text>
								<Text size='16px' color='primary' opacity='0.7'>
									/month (beta pricing)
								</Text>
							</Flex>
						}
						benefits={projectConstants.sections.pricing.premium.features}
						buttonText='Upgrade to Premium'
					/>
				</Flex>
			</Flex>
		</Center>
	);
};

export default Pricing;
