import WidthContainer from '@/components/shared/WidthContainer';
import { projectConstants } from '@/consts';
import { Flex, Text } from '@mantine/core';

export const metadata = {
	...projectConstants.metadata,
	title: `${projectConstants.brand.name} - Privacy policy`,
};

export default function Privacy() {
	return (
		<Flex my='150px'>
			<WidthContainer>
				<Flex direction='column' maw={800}>
					<Text size='64px' fw={700} mb='xl' color='primary'>
						Privacy Policy
					</Text>

					<Text size='sm' c='dimmed' mb='md'>
						Last updated: November 2025
					</Text>

					<Text size='lg' mb='md'>
						<b>{projectConstants.brand.name}</b> ("we", "our", "us") respects
						your privacy and is committed to protecting your personal data. This
						Privacy Policy explains what information we collect, how we use it,
						and what rights you have.
					</Text>

					<Text fw={600} size='xl' mt='xl' mb='sm'>
						1. Information We Collect
					</Text>
					<Text size='lg' mb='md'>
						We only collect the minimum amount of personal information necessary
						to provide our services, including:
					</Text>
					<ul>
						<li>
							<Text size='lg'>
								Email address — when you join our newsletter.
							</Text>
						</li>
					</ul>
					<Text size='lg' mb='md'>
						We do not collect sensitive personal data.
					</Text>

					<Text fw={600} size='xl' mt='xl' mb='sm'>
						2. How We Use Your Information
					</Text>
					<Text size='lg' mb='md'>
						We use your data to:
					</Text>
					<ul>
						<li>
							<Text size='lg'>
								Send product updates, changelogs, and early access invitations.
							</Text>
						</li>
						<li>
							<Text size='lg'>
								Manage your subscription and communication preferences.
							</Text>
						</li>
						<li>
							<Text size='lg'>
								Provide and improve our API and related services.
							</Text>
						</li>
					</ul>
					<Text size='lg' mb='md'>
						We do <b>not</b> sell or share your data with third parties for
						marketing purposes.
					</Text>

					<Text fw={600} size='xl' mt='xl' mb='sm'>
						3. Data Storage and Processors
					</Text>
					<Text size='lg' mb='md'>
						Your email data may be securely stored and processed by trusted
						third-party services we use to operate {projectConstants.brand.name}
						:
					</Text>
					<ul>
						<li>
							<Text size='lg'>
								MailerLite – for managing newsletters and email lists
							</Text>
						</li>
						<li>
							<Text size='lg'>
								Hosting and analytics providers – for basic infrastructure and
								usage metrics
							</Text>
						</li>
					</ul>
					<Text size='lg' mb='md'>
						These providers act as data processors under GDPR and comply with
						applicable privacy regulations.
					</Text>

					<Text fw={600} size='xl' mt='xl' mb='sm'>
						4. Your Rights
					</Text>
					<Text size='lg' mb='md'>
						You have the right to:
					</Text>
					<ul>
						<li>
							<Text size='lg'>
								Access, update, or delete your personal data.
							</Text>
						</li>
						<li>
							<Text size='lg'>
								Withdraw consent to receive emails at any time (via the
								unsubscribe link or by contacting us).
							</Text>
						</li>
						<li>
							<Text size='lg'>
								Request information about how your data is processed.
							</Text>
						</li>
					</ul>
					<Text size='lg' mb='md'>
						To exercise your rights, contact us at{' '}
						<b>{projectConstants.brand.email}</b>.
					</Text>

					<Text fw={600} size='xl' mt='xl' mb='sm'>
						5. Data Retention
					</Text>
					<Text size='lg' mb='md'>
						We retain your information only as long as necessary to:
					</Text>
					<ul>
						<li>
							<Text size='lg'>Provide the service you signed up for, or</Text>
						</li>
						<li>
							<Text size='lg'>Comply with legal obligations.</Text>
						</li>
					</ul>
					<Text size='lg' mb='md'>
						If you unsubscribe from the newsletter, your email will be deleted
						from our mailing list.
					</Text>

					<Text fw={600} size='xl' mt='xl' mb='sm'>
						6. Security
					</Text>
					<Text size='lg' mb='md'>
						We use reasonable technical and organizational measures to protect
						your personal data from unauthorized access, loss, or misuse.
					</Text>

					<Text fw={600} size='xl' mt='xl' mb='sm'>
						7. Updates to This Policy
					</Text>
					<Text size='lg' mb='md'>
						We may update this Privacy Policy from time to time. The latest
						version will always be available at{' '}
						<a
							href={`${projectConstants.metadata.openGraph.url}/privacy`}
							target='_blank'
							rel='noopener noreferrer'>
							{projectConstants.metadata.openGraph.url}/privacy
						</a>
						.
					</Text>

					<Text fw={600} size='xl' mt='xl' mb='sm'>
						8. Contact
					</Text>
					<Text size='lg' mb='md'>
						If you have any questions about this Privacy Policy or how your data
						is handled, please contact us at:
					</Text>
					<Text size='lg' mb='xs'>
						<b>{projectConstants.brand.name}</b>
					</Text>
					<Text size='lg' mb='xs'>
						📧 {projectConstants.brand.email}
					</Text>
					<Text size='lg' mb='xs'>
						🌐{' '}
						<a href={projectConstants.metadata.openGraph.url}>
							{projectConstants.metadata.openGraph.url}
						</a>
					</Text>
				</Flex>
			</WidthContainer>
		</Flex>
	);
}
