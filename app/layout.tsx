import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

import {
	ColorSchemeScript,
	mantineHtmlProps,
	MantineProvider,
} from '@mantine/core';
import { theme } from '../theme';
import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import { Notifications } from '@mantine/notifications';
import Script from 'next/script';

export default function RootLayout({ children }: { children: any }) {
	return (
		<html lang='en' {...mantineHtmlProps}>
			<head>
				<Script
					src='https://www.googletagmanager.com/gtag/js?id=G-Z4ZR8P2V6T'
					strategy='afterInteractive'
				/>
				<Script id='google-analytics' strategy='afterInteractive'>
					{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-Z4ZR8P2V6T');
          `}
				</Script>
				<ColorSchemeScript forceColorScheme='dark' />
				<link rel='icon' type='image/x-icon' href='/favicon.png' />
				<meta
					name='viewport'
					content='minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no'
				/>
			</head>
			<body
				style={{
					background: '#000B1B',
					overscrollBehavior: 'none',
					maxWidth: '100vw',
					overflowX: 'hidden',
				}}>
				<MantineProvider theme={theme} forceColorScheme='dark'>
					<Notifications />
					<div style={{ background: '#000B1B' }}>
						<Navbar />
						{children}
						<Footer />
					</div>
				</MantineProvider>
			</body>
		</html>
	);
}
