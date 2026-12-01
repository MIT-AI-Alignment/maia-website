<script lang="ts">
	export let compact = false;
	type Organization = {
		name: string;
		link: string;
		imagePath?: string;
		wordmark?: string;
		invert?: boolean;
	};

	const organizations: Organization[] = [
		{
			imagePath: '/images/logos/anthropic.png',
			name: 'Anthropic',
			link: 'https://www.anthropic.com/',
			invert: true
		},
		{
			imagePath: '/images/logos/openai.png',
			name: 'OpenAI',
			link: 'https://www.openai.com/',
			invert: true
		},
		{
			imagePath: '/images/logos/google-deepmind.svg',
			name: 'Google DeepMind',
			link: 'https://deepmind.google/',
			invert: true
		},
		{
			imagePath: '/images/logos/chai.png',
			name: 'CHAI',
			link: 'https://humancompatible.ai/',
			invert: false
		},
		{
			imagePath: '/images/logos/csail.png',
			name: 'MIT CSAIL',
			link: 'https://www.csail.mit.edu/',
			invert: false
		},
		{
			imagePath: '/images/logos/el.png',
			name: 'Eleuther AI',
			link: 'https://www.eleuther.ai/',
			invert: true
		},
		{
			imagePath: '/images/logos/redwood.png',
			name: 'Redwood Research',
			link: 'https://www.redwoodresearch.org/',
			invert: false
		},
		{
			imagePath: '/images/logos/epoch.png',
			name: 'Epoch AI',
			link: 'https://www.epoch.ai/',
			invert: true
		},
		{
			imagePath: '/images/logos/metr.png',
			name: 'METR',
			link: 'https://metr.org/',
			invert: true
		},
		{
			imagePath: '/images/logos/xai.svg',
			name: 'xAI',
			link: 'https://x.ai/',
			invert: true
		},
		{
			wordmark: 'ARC',
			name: 'ARC Evals',
			link: 'https://arcevals.org/'
		},
		{
			imagePath: '/images/logos/forethought.svg',
			name: 'Forethought',
			link: 'https://www.forethought.org/',
			invert: true
		},
		{
			imagePath: '/images/logos/rand.png',
			name: 'RAND',
			link: 'https://www.rand.org/'
		},
		{
			wordmark: 'BlueDot',
			name: 'BlueDot Impact',
			link: 'https://bluedot.org/'
		}
	];
	const priority = ['Anthropic', 'OpenAI', 'Google DeepMind'];
	organizations.sort((a, b) => {
		const rank = (name: string) => priority.includes(name) ? priority.indexOf(name) : priority.length;
		return rank(a.name) - rank(b.name);
	});
</script>
<p class="mt-6 text-center text-maia-950/60 dark:text-maia-200 italic">
		This is a list of some of the organizations our members have worked with.<br>
		Not all organizations listed endorse or are affiliated with MAIA.
</p>

<div class="grid grid-cols-2 sm:grid-cols-3 {compact ? 'md:grid-cols-5 gap-3 mt-6' : 'md:grid-cols-4 gap-8 mt-10'}">
	{#each organizations as { imagePath, wordmark, name, link, invert }, index}
		<div class="org-card flex flex-col items-center justify-center {compact ? 'p-2' : 'last:md:col-span-2 last:md:col-start-2 p-4'}" data-motion="quiet" style={`--motion-delay: ${(index % 4) * 60}ms`}>
			<a href={link} class="flex flex-col items-center gap-2 w-full h-full" target="_blank" rel="noopener noreferrer">
				<div class="{compact ? 'h-12' : 'h-24'} flex items-center justify-center">
					{#if imagePath}
						<img
							src={imagePath}
							alt={name}
							class="{compact ? 'h-8' : 'h-14'} max-w-full object-contain"
							class:dark:invert={invert}
						/>
					{:else}
						<span class="max-w-full px-2 text-center text-2xl font-extrabold tracking-[-0.06em] text-maia-950 dark:text-maia-50">{wordmark}</span>
					{/if}
				</div>
				<span class="text-sm font-medium text-maia-950/70 dark:text-maia-200 mt-2">{name}</span>
			</a>
		</div>
	{/each}
</div>

<style>
	.org-card a:focus-visible {
		outline: 2px solid var(--maia-accent);
		outline-offset: 6px;
		border-radius: 0.25rem;
	}
	@media (prefers-reduced-motion: no-preference) {
		.org-card img,
		.org-card a > span {
			transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms ease;
		}
		.org-card a:focus-visible img {
			transform: translateY(-3px);
		}
		@media (hover: hover) and (pointer: fine) {
			.org-card a:hover img {
				transform: translateY(-3px);
			}
			.org-card a:hover > span {
				color: var(--maia-accent);
			}
		}
	}
</style>
