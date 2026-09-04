export type LinkCard = {
	title: string;
	description: string;
	url: string;
	cta: string;
};

export const profileLinks = [
	{ label: 'Email', href: 'mailto:md.rr.talukder@gmail.com' },
	{ label: 'GitHub', href: 'https://github.com/RakibRahman' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/rakib-rahman-talukder/' },
	{ label: 'Dev.to', href: 'https://dev.to/rakibrahman' }
];

export const practiceLinks: LinkCard[] = [
	{
		title: 'Fincore',
		description: 'Open-source contributions and product engineering experiments.',
		url: 'https://github.com/fincore',
		cta: 'View project'
	},
	{
		title: 'Codewars',
		description: 'Practice problems and algorithmic thinking in JavaScript and TypeScript.',
		url: 'https://www.codewars.com/users/RakibRahman',
		cta: 'See profile'
	},
	{
		title: 'Dev.to writing',
		description: 'Short notes and lessons from practical frontend and product work.',
		url: 'https://dev.to/rakibrahman',
		cta: 'Read posts'
	}
];
