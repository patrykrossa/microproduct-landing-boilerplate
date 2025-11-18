type Tile = {
	header: string;
	description: string;
	imgUri: string;
};

type Navlink = {
	text: string;
	uri: string;
};

interface IProjectConstants {
	metadata: {
		title: string;
		description: string;
		blogDescription: string;
		openGraph: {
			title: string;
			description: string;
			image: string;
			siteName: string;
			url: string;
			type: string;
		};
	};
	brand: {
		primaryColorHex: string;
		primaryColorOpacity: string;
		name: string;
		logotypeUri: string;
		outlinedLogotypeUri: string;
		email: string;
		xUri: string;
		discordUri: string;
		linkedinUri: string;
	};
	navlinks: Navlink[];
	sections: {
		hero: { header: string; description: string; bgImgUri: string };
		useCases: { header: string; tiles: Tile[] };
		pricing: {
			free: {
				features: string[];
			};
			premium: { price: number; features: string[] };
		};
		contact: { newsletterDescription: string };
	};
}

export const projectConstants: IProjectConstants = {
	metadata: {
		title: 'assentra - Understand your prompts. Build safer AI.',
		description:
			'assentra - Understand your prompts. Build safer AI. assentra is an API for scoring, comparing and auditing prompts in seconds. Plug & play for any AI stack.',
		blogDescription:
			'Insights and research on LLM security, jailbreak detection, and safe AI systems.',
		openGraph: {
			title: 'assentra - Understand your prompts. Build safer AI.',
			description:
				'assentra - Understand your prompts. Build safer AI. assentra is an API for scoring, comparing and auditing prompts in seconds. Plug & play for any AI stack.',
			image: 'https://assentra.app/logotype.svg',
			siteName: 'https://assentra.app',
			url: 'https://assentra.app',
			type: 'website',
		},
	},
	brand: {
		primaryColorHex: '#a2bd17ff',
		primaryColorOpacity: 'rgba(144, 188, 12, 0.4)',
		name: 'assentra',
		logotypeUri: '/logotype.svg',
		outlinedLogotypeUri: '/assentra-outline.svg',
		email: 'hello@assentra.app',
		xUri: 'https://x.com/assentra_app',
		discordUri: 'https://discord.gg/PXdmfu3E',
		linkedinUri: 'https://www.linkedin.com/company/assentra/',
	},
	navlinks: [
		{ text: 'Home', uri: '/#heroSection' },
		{ text: 'Blog', uri: '/blog' },
		{ text: 'Pricing', uri: '/#pricingSection' },
	],
	sections: {
		hero: {
			header: 'Understand your prompts. <br/> Build safer AI.',
			description:
				'API for scoring, comparing and auditing prompts in seconds. Plug & play for any AI stack.',
			bgImgUri: '/hero-bg.png',
		},
		useCases: {
			header: 'One API for all your prompt needs',
			tiles: [
				{
					header: 'Prompt Engineers',
					description: 'Optimize and benchmark prompts',
					imgUri: '/shield-graphic.png',
				},
				{
					header: 'AI-driven Products',
					description: 'Detect jailbreaks & protect your models',
					imgUri: '/security-graphic.png',
				},
				{
					header: 'AI Safety & QA Teams',
					description: 'Audit, analyze, and improve model interactions',
					imgUri: '/checks-graphic.png',
				},
			],
		},
		pricing: {
			free: {
				features: [
					'100 requests / hour',
					'Prompt scoring',
					'Personal dashboard access',
				],
			},
			premium: {
				price: 29,
				features: [
					'Unlimited requests',
					'Prompt scoring',
					'Advanced prompt analysis',
					'Enhanced prompt security & jailbreak detection',
					'Personal dashboard access',
					'Custom webhooks & integrations',
				],
			},
		},
		contact: {
			newsletterDescription:
				'Get early access updates, changelogs and insights on AI prompt safety. No spam — just occasional updates worth reading.',
		},
	},
};
