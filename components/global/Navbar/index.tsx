'use client';

import WidthContainer from '@/components/shared/WidthContainer';
import { Burger, Flex, Image, Modal } from '@mantine/core';
import { useDisclosure, useWindowScroll } from '@mantine/hooks';
import { Navlinks } from './Navlinks';
import Link from 'next/link';
import { projectConstants } from '@/consts';

const Navbar = () => {
	const [scroll] = useWindowScroll();
	const bg = scroll.y > 100 ? '#000B1B' : 'none';

	const [opened, { toggle }] = useDisclosure();

	return (
		<>
			{/* DESKTOP */}
			<Flex
				pos='fixed'
				visibleFrom='md'
				top='0'
				left='0'
				bg={bg}
				w='100vw'
				style={{
					zIndex: '10',
					transition: 'background 0.1s ease-out allow-discrete',
					borderBottom:
						bg === 'none' ? 'none' : '1px solid rgba(39, 125, 255, 0.2)',
				}}>
				<WidthContainer>
					<Flex w='100%' justify='space-between' align='center'>
						<Link
							href='/'
							style={{ textDecoration: 'none', cursor: 'pointer' }}>
							<Image
								src={projectConstants.brand.logotypeUri}
								w='200px'
								alt={`${projectConstants.brand.name} logotype`}
							/>
						</Link>
						<Navlinks />
					</Flex>
				</WidthContainer>
			</Flex>

			{/* MOBILE */}
			<Flex
				pos='fixed'
				hiddenFrom='sm'
				top='0'
				left='0'
				bg={bg}
				w='100vw'
				style={{
					zIndex: '10',
					transition: 'all 0.1s ease-out allow-discrete',
					borderBottom:
						bg === 'none' ? 'none' : '1px solid rgba(39, 125, 255, 0.2)',
				}}>
				<Modal
					opened={opened}
					onClose={toggle}
					fullScreen
					radius={0}
					overlayProps={{
						bg: '#000B1B',
						blur: 3,
					}}
					closeButtonProps={{
						m: '14px 20px',
						color: 'white',
						size: 'xl',
						pos: 'absolute',
						right: '0',
						top: '0',
					}}
					title={
						<WidthContainer>
							<Image
								src={projectConstants.brand.logotypeUri}
								w='200px'
								alt={`${projectConstants.brand.name} logotype`}
							/>
						</WidthContainer>
					}
					transitionProps={{ duration: 100, transition: 'fade' }}
					styles={{
						content: { backgroundColor: '#000B1B' },
						header: { backgroundColor: '#000B1B', padding: 0 },
					}}>
					<Flex align='center' justify='center' h='80vh'>
						<Navlinks close={toggle} />
					</Flex>
				</Modal>
				<WidthContainer>
					<Flex w='100%' justify='space-between' align='center'>
						<Image
							src={projectConstants.brand.logotypeUri}
							w='200px'
							alt={`${projectConstants.brand.name} logotype`}
						/>
						<Burger
							opened={false}
							onClick={toggle}
							aria-label='Toggle navigation'
						/>
					</Flex>
				</WidthContainer>
			</Flex>
		</>
	);
};

export default Navbar;
