export type LinkCard = {
	title: string;
	description: string;
	url: string;
	cta: string;
	iconKey: string;
};

export const profileLinks = [
	{ label: 'Email', href: 'mailto:md.rr.talukder@gmail.com' },
	{ label: 'GitHub', href: 'https://github.com/RakibRahman' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/md-rakibur-rahman-talukder-04666519a/' },
	{ label: 'Dev.to', href: 'https://dev.to/rakibrahman' }
];

export const practiceLinks: LinkCard[] = [
	{
		title: 'Fincore API',
		description:
			'A backend learning project focused on banking concepts such as accounts, ledgers, and transfers.',
		url: 'https://github.com/RakibRahman/fincore-api',
		cta: 'View source →',
		iconKey: 'building-bank'
	},
	{
		title: 'Technical writing',
		description: 'Notes on JavaScript fundamentals, React patterns, and software design principles.',
		url: 'https://dev.to/rakibrahman',
		cta: 'Read on dev.to →',
		iconKey: 'article'
	}
];
