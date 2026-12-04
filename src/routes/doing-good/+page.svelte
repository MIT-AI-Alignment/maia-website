<script lang="ts">
	import '@fontsource-variable/newsreader/opsz.css';
	// Preloaded so the title is set in this face from the first paint.
	import newsreaderLatin from '@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2?url';
	import PageLayout from '../../components/PageLayout.svelte';
	import { CONFIG } from '$lib/config';

	const { interestFormLink, syllabusLink } = CONFIG.doingGood;

	// The program description, one string per paragraph. It is written without dates so it holds
	// between rounds; the notice below says whether applications are open.
	const description = [
		'We’re living in an unusually turbulent time in human history. Within the next few months, billions of new, philanthropic dollars are going to flood into a non-profit sector unequipped to spend its new capital. For the past several years, AI capabilities have rapidly increased, and they show little sign of stopping or slowing. And, on top of all of this, the future of democratic institutions around the world is more uncertain than ever before.',
		'The next few decades could have unprecedented importance for the future of all sentient creatures. As a result, careful thinking about how we can do the most good might matter more than ever.',
		'This reading group is dedicated to answering that question: “Given the rapid rate of changes we may experience over the next few decades, how can we do the most good?” It draws on perspectives from the AI safety community, the animal advocacy movement, the Better Futures essay series, biosecurity experts, and the skeptics within these areas to help answer this question.',
		'The reading group meets a few times a week in the MAIA office building, at times based on participant availability. Each session runs for 2 hours, and dinner is provided. As a participant in this group, you are expected to attend once a week, every week, for the 6 weeks that it runs. Applications are not limited to MIT students, but we expect attendees to show up in person.'
	];
</script>

<svelte:head>
	<link rel="preload" href={newsreaderLatin} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<PageLayout
	title="Doing Good in the Age of AGI"
	description="Doing Good in the Age of AGI is a six-week MAIA reading group on how to do the most good during a period of rapid change. Applications for this round have closed and will reopen next semester."
	pageClass="doing-good-page"
>
	<header class="hero">
		<h1 class="title">Doing Good in the Age of AGI</h1>
		<p class="kind">Reading group</p>
		<div class="status">
			<p class="notice">
				Applications for this round have closed and will reopen next semester.
			</p>
			<div class="actions">
				<a class="button" href={interestFormLink} target="_blank" rel="noopener noreferrer"
					>Express interest for next semester</a
				>
				<a
					class="button button-quiet"
					href={syllabusLink}
					target="_blank"
					rel="noopener noreferrer">Read the syllabus</a
				>
			</div>
		</div>
	</header>

	<section class="about" aria-label="About the reading group">
		{#each description as paragraph}
			<p>{paragraph}</p>
		{/each}
	</section>
</PageLayout>

<style>
	/* This page follows the Hermes Fellowship page: a single column on a white page, the display
	   serif for the title, one purple accent, and background art at the top right. */
	:global(main.doing-good-page) {
		--d-measure: 44rem;
		--d-bg: #ffffff;
		--d-ink: #17131d;
		--d-ink-2: #2e2935;
		--d-line: #e6e2eb;
		--d-fill: #f3f1f6;
		--d-accent: #70318d;
		--d-action: #70318d;
		--d-action-hover: #5a2672;
		--d-display: 'Newsreader Variable', 'Newsreader', Georgia, 'Times New Roman', serif;
		/* The painting stays faint so text over it keeps its full contrast. */
		--d-art-opacity: 0.32;

		/* Site tokens, so the shared header, button, and footer match this page. */
		--maia-canvas: var(--d-bg);
		--maia-nav-surface: var(--d-bg);
		--maia-card: var(--d-fill);
		--maia-ink: var(--d-ink);
		--maia-muted: var(--d-ink-2);
		--maia-border: var(--d-line);
		--maia-accent: var(--d-accent);
		--maia-action: var(--d-action);
	}
	:global(.dark main.doing-good-page) {
		--d-bg: #131017;
		--d-ink: #f4f1f7;
		--d-ink-2: #e0d9e7;
		--d-line: #2e2836;
		--d-fill: #1e1925;
		--d-accent: #d0aaeb;
		--d-action: #7b3a9b;
		--d-action-hover: #8c4aad;
		--d-art-opacity: 0.2;
	}

	/* On phones and tablets the painting sits behind the title and text, so it is fainter. */
	@media (max-width: 68rem) {
		:global(main.doing-good-page) {
			--d-art-opacity: 0.2;
		}
		:global(.dark main.doing-good-page) {
			--d-art-opacity: 0.13;
		}
	}

	/* Background art: Gino Severini's Blue Dancer (1912), anchored to the top right behind the
	   hero. The image file itself fades out toward the left (where the text is), under the
	   header, and at the bottom. */
	:global(main.doing-good-page)::before {
		content: '';
		position: absolute;
		top: 0;
		right: 0;
		z-index: 0;
		width: min(100%, 44rem);
		aspect-ratio: 754 / 998;
		background: url('/images/doing-good/blue-dancer.webp') right top / 100% 100% no-repeat;
		opacity: var(--d-art-opacity);
		pointer-events: none;
	}

	.hero {
		max-width: var(--d-measure);
		padding-block: clamp(2.5rem, 6vw, 4.5rem) clamp(2.5rem, 5vw, 3.5rem);
	}
	.title {
		margin: 0;
		font-family: var(--d-display);
		font-size: clamp(2.75rem, 1.6rem + 5vw, 4.75rem);
		font-variation-settings: 'opsz' 72;
		font-weight: 700;
		line-height: 1.02;
		letter-spacing: -0.02em;
		color: var(--d-accent);
		text-wrap: balance;
	}
	.kind {
		margin: 1rem 0 0;
		font-family: var(--d-display);
		font-size: clamp(1.375rem, 1.1rem + 1vw, 1.75rem);
		font-variation-settings: 'opsz' 32;
		font-weight: 460;
		line-height: 1.3;
		color: var(--d-accent);
	}
	.status {
		display: grid;
		justify-items: start;
		gap: 1.25rem;
		margin-top: 2.25rem;
	}
	.notice {
		margin: 0;
		font-size: 1.125rem;
		font-weight: 600;
		line-height: 1.5;
		color: var(--d-ink);
		text-wrap: balance;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	/* Buttons are plain square blocks, as on the Hermes page. */
	.button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.85rem 1.5rem;
		border: 1px solid var(--d-action);
		border-radius: 0;
		background: var(--d-action);
		color: #fff;
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.25;
		letter-spacing: 0.02em;
		text-decoration: none;
		transition:
			background-color 150ms ease,
			border-color 150ms ease;
	}
	.button:hover {
		border-color: var(--d-action-hover);
		background: var(--d-action-hover);
	}
	.button:focus-visible {
		outline: 2px solid var(--d-action);
		outline-offset: 3px;
	}
	.button-quiet {
		border-color: var(--d-accent);
		background: var(--d-bg);
		color: var(--d-accent);
	}
	.button-quiet:hover {
		border-color: var(--d-accent);
		background: var(--d-fill);
	}

	.about {
		display: grid;
		gap: 1.25rem;
		max-width: var(--d-measure);
		margin-bottom: clamp(2rem, 5vw, 4rem);
		padding-top: clamp(2rem, 4vw, 2.75rem);
		border-top: 1px solid var(--d-line);
	}
	.about p {
		margin: 0;
		font-size: 1.125rem;
		line-height: 1.65;
		color: var(--d-ink-2);
		text-wrap: pretty;
	}
</style>
