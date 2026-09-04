export type SkillGroup = {
	label: string;
	items: string[];
};

export const skills: SkillGroup[] = [
	{
		label: 'Frontend',
		items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML', 'CSS', 'Accessibility']
	},
	{
		label: 'State and data',
		items: ['Redux Toolkit', 'Zustand', 'React Query', 'REST']
	},
	{
		label: 'Backend',
		items: ['Kotlin', 'Micronaut', 'Node.js', 'Express', 'PostgreSQL', 'SQL', 'Go (learning)']
	},
	{
		label: 'Styling, testing, and tools',
		items: ['Tailwind CSS', 'Sass', 'Chakra UI', 'Jest', 'RTL', 'Turborepo', 'Git', 'GitHub', 'GitLab', 'Claude Code', 'Codex']
	}
];
