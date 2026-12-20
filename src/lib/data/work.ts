export type Result = { label: string; value: string };

export type ProjectContent = {
	title: string;
	/** One plain-language sentence explaining what the product is. */
	description: string;
	/** My own contributions, 2–4 short points. */
	points: string[];
	/** Optional context line shown above the results, e.g. how they were measured. */
	resultsNote?: string;
	results?: Result[];
	tech: string[];
};

export type WorkCase = ProjectContent & {
	company: string;
	/** A distinct workflow within the same product, shown as a nested subsection. */
	subsection?: ProjectContent;
};

export const work: WorkCase[] = [
	{
		title: 'Reporting',
		company: 'IdeaScale',
		description:
			'An application that lets customers build, customize and explore reports from their workspace data.',
		points: [
			'Developed reporting features from requirements and technical planning through delivery, including historical trend and idea lifecycle reports with configurable grouping, filters, charts and interactive drill-downs.',
			'Refactored the reporting architecture around a chart-type registry, so a new chart type can be added in one file. Fixed filter and query logic issues in Kotlin, jOOQ and PostgreSQL, and added database-backed regression tests.',
			'Built an internal usage dashboard showing which datasets, filters, report types and chart types are used.',
			'Wrote the technical specification for AI-generated report summaries, trends and patterns, and guided the backend implementation.'
		],
		resultsNote: 'After upgrading Vite and reworking the build configuration:',
		results: [
			{ label: 'Initial JavaScript chunk (gzip)', value: '1 MB → 48 KB' },
			{ label: 'CI build time', value: '59.8s → 6.5s' }
		],
		tech: ['React', 'TypeScript', 'Vite', 'Highcharts', 'Kotlin', 'jOOQ', 'PostgreSQL']
	},
	{
		title: 'Outcomes',
		company: 'IdeaScale',
		description:
			'An application for organizing ideas into strategic themes, tracking outcomes and monitoring progress.',
		points: [
			'Developed the redesign of Themes and Outcomes across frontend and backend, bringing them into one experience with hierarchical navigation, URL-based state and consistent filters across card and table views.',
			'Expanded outcome management and progress tracking with qualitative outcomes, drafts, check-ins, metric units and fiscal-year support.',
			'Extended Kotlin/gRPC APIs with search, status counts and database pagination, and integrated reusable Outcomes components across 5+ platform applications.'
		],
		tech: ['React', 'TypeScript', 'TanStack Query', 'Kotlin', 'gRPC', 'PostgreSQL'],
		subsection: {
			title: 'AI Outcomes Setup',
			description:
				'An AI-assisted setup workflow that enables administrators to analyze existing workspace ideas and generate themes and outcomes before enabling the Outcomes application, reducing the need for manual analysis and setup.',
			points: [
				'Designed the interface and built a five-stage workflow that analyzes workspace ideas, extracts topics and generates themes and outcomes.',
				'Used two LLMs, one for idea analysis and one for generation. Implemented chunking, adaptive chunk splitting, retries and lease-based recovery to handle large datasets and interrupted processing.',
				'In a test with about 5,700 ideas, the workflow produced about 20 themes and 40 outcomes.'
			],
			tech: ['React', 'TypeScript', 'LLM integration', 'Background workflows', 'Prompt design']
		}
	},
	{
		title: 'Whiteboard',
		company: 'IdeaScale',
		description: 'A collaborative canvas for visual planning and organizing ideas.',
		points: [
			'Rebuilt the canvas frontend in React and TypeScript, developing shape editing, connectors, multi-selection, snapping and a drag-and-drop task manager.',
			'Profiled canvas interactions on large boards and optimized selection and event handling. Reduced bundle size with code splitting and lazy loading.',
			'Worked on state management with Zustand, server-cache handling with TanStack Query, and accessibility, passing IBM accessibility checks.'
		],
		results: [
			{ label: 'Shape-selection time on boards with 3,500+ shapes', value: '8s → 0.5s' },
			{ label: 'Bundle size', value: '3.9 MB → 1 MB' }
		],
		tech: ['React', 'TypeScript', 'Konva', 'Zustand', 'TanStack Query']
	}
];
