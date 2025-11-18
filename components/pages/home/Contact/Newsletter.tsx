'use client';

import { Button, Flex, Input, Text, Title, useMatches } from '@mantine/core';
import { useState } from 'react';
import { verifyEmail } from './utils';
import { notifications } from '@mantine/notifications';
import { IconCheck, IconX } from '@tabler/icons-react';
import Link from 'next/link';
import { projectConstants } from '@/consts';

export const Newsletter = () => {
	const headerFontSize = useMatches({ base: '24px', sm: '32px' });
	const descriptionFontSize = useMatches({ base: '18px', sm: '20px' });
	const textAlign = useMatches({ base: 'center', md: 'start' });
	const [email, setEmail] = useState<string>('');
	const [error, setError] = useState<string | undefined>();

	const handleJoin = async () => {
		const verification = await verifyEmail(email);
		if (verification.valid) {
			setError(undefined);
			try {
				const res = await fetch('/api/subscribe', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ email }),
				});
				if ([200, 201].includes(res.status)) {
					notifications.show({
						title: 'Success!',
						message:
							'You have successfully joined our newsletter. See you soon!',
						color: 'green',
						icon: <IconCheck />,
						style: {
							background: '#000B1B',
							borderRadius: '8px',
							border: `1px solid ${projectConstants.brand.primaryColorOpacity}`,
							padding: '8px 16px',
							marginBottom: '20px',
						},
					});
				}
			} catch {
				notifications.show({
					title: 'Something went wrong :(',
					message: 'Try again in a while.',
					color: 'red',
					icon: <IconX />,
					style: {
						background: '#000B1B',
						borderRadius: '8px',
						border: `1px solid ${projectConstants.brand.primaryColorOpacity}`,
						padding: '8px 16px',
						marginBottom: '20px',
					},
				});
			}
		} else {
			setError(verification.reason);
		}
	};

	return (
		<Flex
			direction='column'
			gap='lg'
			style={{ zIndex: '1' }}
			align={{ base: 'center', sm: 'flex-start' }}
			pos='relative'>
			<Title
				order={2}
				size={headerFontSize}
				fw='600'
				style={{
					color: 'white',
					textAlign: textAlign as unknown as undefined,
					lineHeight: 0.9,
				}}>
				Newsletter — join early access
			</Title>
			<Text
				size={descriptionFontSize}
				style={{ textAlign: textAlign as unknown as undefined }}>
				{projectConstants.sections.contact.newsletterDescription}
			</Text>
			<Flex direction='column' w='100%' mb={error ? '0' : 'xl'}>
				<Flex w='100%'>
					<Input
						variant='unstyled'
						value={email}
						onChange={(v) => setEmail(v.target.value)}
						w='80%'
						p='0 8px'
						styles={{
							input: { p: '8px', alignItems: 'center' },
							wrapper: { p: '8px' },
						}}
						bd='1px solid primary'
						bdrs='8px 0 0 8px'
						h='40px'
					/>
					<Button bdrs='0 8px 8px 0' h='40px' onClick={handleJoin}>
						Join
					</Button>
				</Flex>
				<Text size='sm'>
					By joining, you agree to our{' '}
					<Link
						href='/privacy'
						style={{
							textDecoration: 'underlined',
							color: 'rgb(39, 125, 255)',
							cursor: 'pointer',
						}}>
						Privacy Policy
					</Link>
				</Text>
			</Flex>

			<Text color='red'>{error}</Text>
		</Flex>
	);
};
