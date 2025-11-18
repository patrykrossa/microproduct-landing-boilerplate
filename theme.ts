'use client';

import { Button, createTheme } from '@mantine/core';
import { poppins } from './Poppins/Poppins';
import { projectConstants } from './consts';

export const theme = createTheme({
	colors: {
		primary: [
			projectConstants.brand.primaryColorHex,
			projectConstants.brand.primaryColorHex,
			projectConstants.brand.primaryColorHex,
			projectConstants.brand.primaryColorHex,
			projectConstants.brand.primaryColorHex,
			projectConstants.brand.primaryColorHex,
			projectConstants.brand.primaryColorHex,
			projectConstants.brand.primaryColorHex,
			projectConstants.brand.primaryColorHex,
			projectConstants.brand.primaryColorHex,
		],
		background: [
			'#CEDCFF',
			'#CEDCFF',
			'#CEDCFF',
			'#CEDCFF',
			'#CEDCFF',
			'#000B1B',
			'#000B1B',
			'#000B1B',
			'#000B1B',
			'#000B1B',
		],
		fontSmall: [
			'#1E1E1E',
			'#1E1E1E',
			'#1E1E1E',
			'#1E1E1E',
			'#1E1E1E',
			'#CEDCFF',
			'#CEDCFF',
			'#CEDCFF',
			'#CEDCFF',
			'#CEDCFF',
		],
		fontBig: [
			'#1E1E1E',
			'#1E1E1E',
			'#1E1E1E',
			'#1E1E1E',
			'#1E1E1E',
			'#FFFFFF',
			'#FFFFFF',
			'#FFFFFF',
			'#FFFFFF',
			'#FFFFFF',
		],
	},
	primaryShade: { light: 1, dark: 9 },
	primaryColor: 'primary',
	fontFamily: poppins.style.fontFamily,
	radius: { md: '8px' },
	defaultRadius: 'md',
	spacing: {
		xs: '2px',
		s: '4px',
		md: '8px',
		lg: '16px',
		xl: '32px',
	},
	components: {
		Button: Button.extend({
			styles: {
				inner: {
					fontSize: '16px',
					color: 'white',
					fontWeight: '500',
				},
			},
		}),
	},
});
