export type Metric = { value: string; label: string };

export type WorkCase = {
	title: string;
	subtitle: string;
	iconKey: string;
	narrative: string[];
	metricsHeading?: string;
	metrics?: Metric[];
	tech: string[];
	link?: string;
};

export type EarlierWork = {
	title: string;
	subtitle: string;
	description: string;
	link?: string;
};

export const work: WorkCase[] = [
	{
		title: 'Reporting V2',
		subtitle: 'Self-service analytics · IdeaScale',
		iconKey: 'report-analytics',
		narrative: [
			'Owned feature development across the report builder, chart rendering, filtering, and data accuracy. Delivered Historical Snapshot, Journey, and Stage History reports with interactive drill-downs, custom-field grouping, and configurable filters.',
			'Reworked the reporting architecture around a chart-type registry, so a new chart type can be added in one file, and modular configuration handlers. Centralized API error handling, improved caching, and resolved backend filtering and SQL issues.',
			'Built an internal feature-usage dashboard tracking datasets, filters, report types, and chart types. Authored the technical specification for AI Insights and guided backend implementation of AI-generated summaries, trends, and patterns to help users understand reports at a glance.'
		],
		metricsHeading: 'Engineering impact',
		metrics: [
			{ value: '21.2s → 3.5s', label: 'Local build time' },
			{ value: '59.8s → 6.5s', label: 'CI/CD build time' },
			{ value: '1 MB → 48 KB', label: 'Initial JavaScript chunk (gzip)' },
			{ value: '15+', label: 'Filter logic issues resolved, with database-backed regression tests' }
		],
		tech: ['React', 'TypeScript', 'Vite', 'Highcharts', 'Kotlin', 'jOOQ', 'PostgreSQL']
	},
	{
		title: 'Outcomes',
		subtitle: 'Business impact management · IdeaScale',
		iconKey: 'target',
		narrative: [
			'Led the frontend and backend redesign of Themes and Outcomes, bringing them into one experience with hierarchical navigation, URL-based state, and consistent filtering across card and table views.',
			'Expanded outcome lifecycle management with qualitative outcomes, drafts, check-ins, automatic metric units, and fiscal-year support. Extended gRPC APIs with description search, status counts, and database-backed pagination. Integrated shared Outcomes components across five or more platform applications.',
			'Designed production system prompts for AI-assisted outcome writing.'
		],
		tech: ['React', 'TypeScript', 'React Query', 'Kotlin', 'gRPC', 'PostgreSQL']
	},
	{
		title: 'AI Outcomes Setup',
		subtitle: 'AI-powered product workflow · IdeaScale',
		iconKey: 'sparkles',
		narrative: [
			'Customers previously had to read through their ideas and define themes and outcomes by hand, which is slow on large workspaces. I designed the UI and built a five-stage workflow that does this automatically, turning workspace ideas into topics, themes, and business outcomes.',
			'The pipeline uses two models: one analyzes ideas and extracts topics, the other generates themes and outcomes. Lease-based recovery, retries, and adaptive chunking keep it reliable on large datasets.'
		],
		metricsHeading: 'Product impact',
		metrics: [
			{ value: '5,700 → 40', label: 'Ideas distilled into outcomes (plus ~20 themes) in one run' },
			{ value: 'Manual → automated', label: 'Theme and outcome setup for large workspaces' }
		],
		tech: ['React', 'TypeScript', 'LLM integration', 'Multi-stage workflows', 'Prompt design']
	},
	{
		title: 'IdeaScale Whiteboard',
		subtitle: 'Collaborative canvas · IdeaScale',
		iconKey: 'layout-board',
		narrative: [
			'Rebuilt the canvas frontend in React and TypeScript, implementing shape editing, connectors, multi-selection, snapping, and a drag-and-drop task manager. Designed state management and server-cache handling with Zustand and React Query.',
			'Profiled and optimized canvas event handlers on large boards, improved drag and selection responsiveness, and reduced the bundle size through code splitting and lazy loading. Passed IBM accessibility checks.'
		],
		metricsHeading: 'Engineering impact',
		metrics: [
			{ value: '8s → 0.5s', label: 'Shape-selection time on boards with 3,500+ shapes' },
			{ value: '3.9 MB → 1 MB', label: 'Bundle size (74% reduction)' }
		],
		tech: ['React', 'TypeScript', 'Konva', 'Zustand', 'React Query', 'Performance profiling']
	}
];

export const earlierWork: EarlierWork[] = [
	{
		title: 'Prolific Cloud',
		subtitle: 'No-code website builder',
		description:
			'Built six or more reusable, configurable editor components and improved complex drag-and-drop state handling with Redux.'
	},
	{
		title: 'Gift Your Town',
		subtitle: 'E-commerce',
		description: 'Migrated the React storefront to Next.js for SEO and integrated more than 20 REST APIs.',
		link: 'https://giftyourtown.com'
	},
	{
		title: 'Ticket management system',
		subtitle: 'Internal analytics',
		description:
			'Built a dashboard with four chart types, reduced API calls by approximately 10% using React Query, and added Jest and React Testing Library tests.'
	}
];
