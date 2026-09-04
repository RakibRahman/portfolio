export type Metric = { value: string; label: string };

export type WorkCase = {
	title: string;
	subtitle: string;
	iconKey: string;
	narrative: string[];
	metrics?: Metric[];
	tech: string[];
	link?: string;
};

export const work: WorkCase[] = [
	{
		title: 'IdeaScale Whiteboard',
		subtitle: 'Collaborative canvas · IdeaScale',
		iconKey: 'layout-board',
		narrative: [
			"Boards got sluggish once there were a few thousand elements on them, and a 3.9 MB bundle made the first load rough. I spent a while profiling, reworked selection and dragging so they stop doing full-tree work, then split the bundle by route and feature.",
			"I also built the frontend API layer with React Query caching, a drag-and-drop task manager module, and a handful of shared components and hooks the team still uses."
		],
		metrics: [
			{ value: '3.9 MB → 1 MB', label: 'Bundle, via code splitting' },
			{ value: '−54%', label: 'Selection time on large boards' },
			{ value: '+25%', label: 'LCP, CLS and INP scores' },
			{ value: 'Passed', label: 'IBM accessibility check' }
		],
		tech: ['React', 'TypeScript', 'React Query', 'Performance'],
		link: 'https://ideascale.com'
	},
	{
		title: 'IdeaScale Reporting',
		subtitle: 'Feature area · IdeaScale',
		iconKey: 'report-analytics',
		narrative: [
			"Owned the Reporting feature area through 2026, building three new report types — Snapshot, Journey, and Stage History — from scratch. Each involved designing the configuration UI, wiring up data fetching, and shipping iterative improvements based on team and user feedback.",
			"Also upgraded the build toolchain to Vite 8, removed Reactstrap in favor of custom components, centralized API error handling across the app, and migrated the icon system — reducing maintenance burden across the codebase. Teams now have purpose-built views — snapshot comparisons, idea journey flows, and stage history breakdowns — that didn't exist in the product before."
		],
		tech: ['React', 'TypeScript', 'React Query', 'Vite'],
		link: 'https://ideascale.com'
	},
	{
		title: 'Prolific Cloud',
		subtitle: 'No-code website builder · Prolific InfoTech',
		iconKey: 'drag-drop',
		narrative: [
			"Users kept asking for blocks the builder didn't ship with. I built six of them: an image gallery, a carousel, an HTML/CSS/JS editor, an icon library and a couple more, each configurable from the builder panel.",
			"Drag and drop was the messy part — nested blocks, reordering, undo. Moving all of that state into Redux made the interactions predictable and the editor noticeably less janky."
		],
		tech: ['React', 'Redux', 'SEO']
	},
	{
		title: 'Gift Your Town',
		subtitle: 'E-commerce · Prolific InfoTech',
		iconKey: 'shopping-cart',
		narrative: [
			"A client-rendered React storefront that search engines struggled with and shoppers waited on. We moved it to Next.js piece by piece — routes first and then data fetching — so nobody had to stop shipping while it happened.",
			"Wired up 20+ REST endpoints with Axios alongside the backend team, and kept fixing bugs and adding features the whole way through."
		],
		tech: ['Next.js', 'React', 'Axios'],
		link: 'https://giftyourtown.com'
	}
];
