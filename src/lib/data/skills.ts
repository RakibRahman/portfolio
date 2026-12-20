export type SkillGroup = {
	label: string;
	items: string[];
};

export const skills: SkillGroup[] = [
	{
		label: 'Frontend',
		items: [
			'TypeScript',
			'JavaScript',
			'React',
			'Next.js',
			'Vite',
			'Zustand',
			'TanStack Query',
			'Redux Toolkit',
			'Highcharts',
			'Data visualization',
			'Konva',
			'Tailwind CSS',
			'Sass'
		]
	},
	{
		label: 'Backend & data',
		items: [
			'Kotlin',
			'Micronaut',
			'PostgreSQL',
			'SQL',
			'jOOQ',
			'gRPC/Protobuf',
			'Node.js',
			'REST APIs',
			'Go (foundational)'
		]
	},
	{
		label: 'AI product engineering',
		items: ['LLM integration', 'Prompt design', 'Multi-stage workflows']
	},
	{
		label: 'Quality & tooling',
		items: [
			'Jest',
			'React Testing Library',
			'Accessibility',
			'Performance profiling',
			'PostHog',
			'Git',
			'Docker',
			'CI/CD',
			'Claude Code',
			'Codex'
		]
	}
];
