import { projectConstants } from '@/consts';
import { Center, Flex, Text } from '@mantine/core';

export const metadata = projectConstants.metadata;

export default function Custom404() {
	return (
		<Center h='100vh'>
			<Flex direction='column' align='center'>
				<Text size='100px' fw='700' color='primary'>
					404
				</Text>
				<Text size='xl'>Page not found</Text>
			</Flex>
		</Center>
	);
}
