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
		title: 'Fincore',
		description: "A banking API I'm building to get the backend fundamentals down properly. Accounts, ledgers, transfers.",
		url: 'https://github.com/RakibRahman/fincore-api',
		cta: 'View on GitHub →',
		iconKey: 'building-bank'
	},
	{
		title: 'Codewars',
		description: "Katas in JavaScript and TypeScript. A cheap way to stay sharp on algorithms when the day job is mostly UI.",
		url: 'https://www.codewars.com/users/RakibRahman',
		cta: 'View profile →',
		iconKey: 'terminal-2'
	},
	{
		title: 'Writing on dev.to',
		description: "Notes on JavaScript fundamentals, React patterns and SOLID, usually written up after I've had to explain something twice.",
		url: 'https://dev.to/rakibrahman',
		cta: 'Read articles →',
		iconKey: 'article'
	}
];
