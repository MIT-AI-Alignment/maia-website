<script lang="ts">
	import '@fontsource-variable/newsreader/opsz.css';
	// Preloaded so the title and motivation are set in this face from the first paint.
	import newsreaderLatin from '@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2?url';
	import { onMount } from 'svelte';
	import PageLayout from '../../components/PageLayout.svelte';
	import { CONFIG } from '$lib/config';
	import { WRITING_CONTEST as C } from '$lib/writingContest';

	const TBA = 'To be announced';
	const settings = CONFIG.writingContest;
	const deadline = settings.deadlineDate
		? `${settings.deadlineDate}, ${settings.deadlineTime}`
		: TBA;

	// Include the deadline status in prerendered HTML and refresh it during long visits.
	const deadlineMs = settings.deadlineAt ? new Date(settings.deadlineAt).getTime() : NaN;
	const isClosed = () => Number.isFinite(deadlineMs) && Date.now() >= deadlineMs;
	let closed = isClosed();
	onMount(() => {
		closed = isClosed();
		const timer = setInterval(() => (closed = isClosed()), 60000);
		return () => clearInterval(timer);
	});

	$: canSubmit = Boolean(settings.submissionLink) && !closed;

	const facts = [
		{ label: 'Length', value: '1,500 words max' },
		{ label: 'Prompts', value: `${C.prompts.length} to choose from` },
		{ label: 'Prizes', value: '$9,000 total' },
		{ label: 'Deadline', value: settings.deadlineDate || TBA }
	];

	const timeline = [
		{
			when: settings.opensDate || TBA,
			title: 'Submissions open',
			text: 'Choose a prompt and start reading.'
		},
		{
			when: settings.workshopDate || TBA,
			title: 'Writing workshop',
			text: 'Optional talk and workshop at the MAIA office.'
		},
		{ when: deadline, title: 'Submission deadline', text: 'Submit your essay through the form.' },
		{
			when: settings.resultsDate || TBA,
			title: 'Winners announced',
			text: 'The judging panel announces the winners.'
		}
	];

	// Copy may contain [text](url) links; split it into text and link pieces. External links
	// open in a new tab; site links such as /aisf/ open in place.
	function parts(text: string) {
		const out: { text: string; href?: string; external?: boolean }[] = [];
		let last = 0;
		for (const m of text.matchAll(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]*)\)/g)) {
			if (m.index > last) out.push({ text: text.slice(last, m.index) });
			out.push({ text: m[1], href: m[2], external: m[2].startsWith('http') });
			last = m.index + m[0].length;
		}
		if (last < text.length) out.push({ text: text.slice(last) });
		return out;
	}

	const pad = (n: number) => String(n).padStart(2, '0');
</script>

<svelte:head>
	<link rel="preload" href={newsreaderLatin} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<PageLayout title={C.name} description={C.description} pageClass="contest-page">
	<header class="hero">
		<p class="eyebrow">MIT AI Alignment</p>
		<h1 class="title"><span>AI Safety</span> <span>Writing Contest</span></h1>
		<p class="motivation">
			{#each C.intro.motivation as sentence}<span>{sentence}</span>{' '}{/each}
		</p>
		<p class="lede">{C.intro.program}</p>
		<div class="cta">
			{#if canSubmit}
				<a
					class="action-button"
					href={settings.submissionLink}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Open the writing contest submission form">Submit your essay</a
				>
			{/if}
			<a class="secondary-link" href="#prompts"
				>Read the prompts <span aria-hidden="true">↓</span></a
			>
		</div>
		<dl class="facts">
			{#each facts as fact}
				<div>
					<dt>{fact.label}</dt>
					<dd>{fact.value}</dd>
				</div>
			{/each}
		</dl>
	</header>

	<section id="about" class="section" aria-labelledby="about-title">
		<h2 id="about-title">Why we’re running this</h2>
		<div class="prose-block">
			{#each C.about as paragraph}
				<p>{paragraph}</p>
			{/each}
		</div>
	</section>

	<section id="prompts" class="section" aria-labelledby="prompts-title">
		<h2 id="prompts-title">Prompts</h2>
		<ol class="prompts">
			{#each C.prompts as prompt, i}
				<li>
					<span class="prompt-number" aria-hidden="true">{pad(i + 1)}</span>
					<div class="prompt-body">
						<h3>{prompt.title}</h3>
						{#each prompt.body as paragraph}
							<p>
								{#each parts(paragraph) as part}{#if part.href}<a
											class="text-link"
											href={part.href}
											target={part.external ? '_blank' : undefined}
											rel={part.external ? 'noopener noreferrer' : undefined}>{part.text}</a
										>{:else}{part.text}{/if}{/each}
							</p>
						{/each}
						{#if 'documents' in prompt}
							<ul class="documents">
								{#each prompt.documents as doc}
									<li>
										<a class="text-link" href={doc.url} target="_blank" rel="noopener noreferrer"
											>{doc.label}</a
										>
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<section id="prizes" class="section" aria-labelledby="prizes-title">
		<h2 id="prizes-title">Prizes</h2>
		<ol class="podium">
			{#each C.prizes as prize}
				<li>
					<span class="prize-amount">{prize.amount}</span>
					<span class="prize-place">{prize.place}</span>
				</li>
			{/each}
		</ol>
		<dl class="rows special">
			{#each C.specialPrizes as prize}
				<div>
					<dt>
						<span>{prize.title}</span>
						<span class="special-amount">{prize.amount}</span>
					</dt>
					<dd>{prize.text}</dd>
				</div>
			{/each}
		</dl>
		<p class="note small">{C.prizesNote}</p>
	</section>

	<section id="requirements" class="section" aria-labelledby="requirements-title">
		<h2 id="requirements-title">Requirements</h2>
		<dl class="rows">
			{#each C.requirements as row}
				<div>
					<dt>{row.label}</dt>
					<dd>{row.value}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section id="judging" class="section" aria-labelledby="judging-title">
		<h2 id="judging-title">Judging Criteria</h2>
		<p class="note">{C.judgingIntro}</p>
		<dl class="criteria">
			{#each C.criteria as criterion}
				<div>
					<dt>{criterion.title}</dt>
					<dd>{criterion.question}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section id="resources" class="section" aria-labelledby="resources-title">
		<h2 id="resources-title">Workshop and reading</h2>
		<div class="workshop">
			<p>{C.workshop}</p>
			<p class="workshop-when">
				<span class="label-inline">Workshop:</span>
				{settings.workshopDate || TBA}
				{#if settings.workshopRsvpLink}
					·
					<a
						class="text-link"
						href={settings.workshopRsvpLink}
						target="_blank"
						rel="noopener noreferrer">RSVP</a
					>
				{/if}
			</p>
		</div>
		<div class="subsection">
			<h3 class="label">Where to start</h3>
			<p class="note">{C.readingsIntro}</p>
			<ul class="readings">
				{#each C.readings as reading}
					<li>
						<a href={reading.url} target="_blank" rel="noopener noreferrer">
							<span class="reading-title">{reading.title}</span>
							<span class="reading-author">{reading.author}</span>
						</a>
					</li>
				{/each}
			</ul>
			<p class="note">
				{#each parts(C.readingsMore) as part}{#if part.href}<a
							class="text-link"
							href={part.href}
							target={part.external ? '_blank' : undefined}
							rel={part.external ? 'noopener noreferrer' : undefined}>{part.text}</a
						>{:else}{part.text}{/if}{/each}
			</p>
		</div>
	</section>

	<section id="timeline" class="section" aria-labelledby="timeline-title">
		<h2 id="timeline-title">Timeline</h2>
		<ol class="timeline">
			{#each timeline as step}
				<li>
					<span class="timeline-marker" aria-hidden="true"></span>
					<div class="timeline-body">
						<p class="timeline-when" class:tba={step.when === TBA}>{step.when}</p>
						<div>
							<h3>{step.title}</h3>
							<p>{step.text}</p>
						</div>
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<section id="faq" class="section" aria-labelledby="faq-title">
		<h2 id="faq-title">Questions</h2>
		<div class="faq">
			{#each C.faq as item}
				<details>
					<summary>{item.q}</summary>
					<p>{item.a}</p>
				</details>
			{/each}
		</div>
	</section>

	<div id="submit" class="closing">
		<div class="closing-row">
			<p class="closing-deadline">
				{#if closed}
					Submissions have closed.
				{:else if settings.deadlineDate}
					Submit by {deadline}.
				{:else}
					Submission form and deadline coming soon.
				{/if}
			</p>
			{#if canSubmit}
				<a
					class="action-button action-button-large"
					href={settings.submissionLink}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Open the writing contest submission form">Submit your essay</a
				>
			{/if}
		</div>
		<p class="closing-questions">
			Questions? Email <a class="text-link" href={`mailto:${C.contactEmail}`}>{C.contactEmail}</a>.
		</p>
	</div>
</PageLayout>

<style>
	/* An editorial single column, matching the Hermes page: white page, one purple accent,
	   Newsreader for display type, hairlines between sections. Every block shares one width
	   (--c-measure) so text and hairlines end at the same right edge. */
	:global(main.contest-page) {
		--c-measure: 48rem;
		--c-bg: #ffffff;
		--c-ink: #17131d;
		--c-ink-2: #2e2935;
		--c-line: #e6e2eb;
		--c-fill: #f5f3f7;
		--c-accent: #70318d;
		--c-action: #70318d;
		--c-action-hover: #5a2672;
		--c-display: 'Newsreader Variable', 'Newsreader', Georgia, 'Times New Roman', serif;
		--c-mono: 'IBM Plex Mono', ui-monospace, monospace;
		--c-display-weight: 460;

		/* Site tokens, so the shared header and footer match this page. */
		--maia-canvas: var(--c-bg);
		--maia-nav-surface: var(--c-bg);
		--maia-card: var(--c-fill);
		--maia-ink: var(--c-ink);
		--maia-muted: var(--c-ink-2);
		--maia-border: var(--c-line);
		--maia-accent: var(--c-accent);
		--maia-action: var(--c-action);
	}
	:global(.dark main.contest-page) {
		--c-bg: #131017;
		--c-ink: #f4f1f7;
		--c-ink-2: #e0d9e7;
		--c-line: #2e2836;
		--c-fill: #1e1925;
		--c-accent: #d0aaeb;
		--c-action: #7b3a9b;
		--c-action-hover: #8c4aad;
	}

	/* Faint ruled lines behind the hero, like a sheet of writing paper, fading out to the left
	   and bottom so they never sit under text at full strength. */
	:global(main.contest-page)::before {
		content: '';
		position: absolute;
		top: 0;
		right: 0;
		z-index: 0;
		width: min(100%, 60rem);
		height: 40rem;
		background: repeating-linear-gradient(
			to bottom,
			transparent 0 calc(2.25rem - 1px),
			var(--c-accent) calc(2.25rem - 1px) 2.25rem
		);
		opacity: 0.12;
		-webkit-mask-image: linear-gradient(to left, #000 20%, transparent 85%),
			linear-gradient(to bottom, #000 40%, transparent);
		-webkit-mask-composite: source-in;
		mask-image: linear-gradient(to left, #000 20%, transparent 85%),
			linear-gradient(to bottom, #000 40%, transparent);
		mask-composite: intersect;
		pointer-events: none;
	}
	:global(.dark main.contest-page)::before {
		opacity: 0.09;
	}

	/* Hero */
	.hero {
		container-type: inline-size;
		max-width: var(--c-measure);
		padding-block: clamp(2.5rem, 6vw, 4.5rem) clamp(3.5rem, 8vw, 5.5rem);
	}
	.eyebrow {
		margin: 0 0 1.25rem;
		font-family: var(--c-mono);
		font-size: 0.8125rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--c-accent);
	}
	/* "Writing Contest" is the longer line (about 6.9em at this optical size); 13.5% of the hero's
	   width keeps it inside the column on the narrowest phones. */
	.title {
		margin: 0;
		font-family: var(--c-display);
		font-size: min(5rem, 13.5cqi);
		font-variation-settings: 'opsz' 72;
		font-weight: 360;
		line-height: 1;
		letter-spacing: -0.02em;
		color: var(--c-accent);
	}
	.title > span {
		display: block;
	}
	.motivation {
		margin: 2rem 0 0;
		font-family: var(--c-display);
		font-size: clamp(1.375rem, 4.4cqi, 2.125rem);
		font-variation-settings: 'opsz' 32;
		font-weight: var(--c-display-weight);
		line-height: 1.3;
		letter-spacing: -0.01em;
		color: var(--c-ink);
	}
	.motivation > span {
		display: block;
		max-width: 16em;
		text-wrap: balance;
	}
	.motivation > span + span {
		font-style: italic;
		color: var(--c-accent);
	}
	/* Where the hero is wide enough, each sentence stays on one line. */
	@container (min-width: 34rem) {
		.motivation > span {
			max-width: none;
			white-space: nowrap;
		}
	}
	.lede {
		margin: 1.5rem 0 0;
		font-size: clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem);
		line-height: 1.6;
		color: var(--c-ink-2);
		text-wrap: pretty;
	}
	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem 1.75rem;
		margin-top: 2.25rem;
	}
	.secondary-link {
		font-size: 1rem;
		font-weight: 600;
		color: var(--c-accent);
		text-decoration: none;
	}
	.secondary-link:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	/* Key facts: four short label and value pairs between hairlines. */
	.facts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		margin: 2.75rem 0 0;
		border-block: 1px solid var(--c-line);
	}
	.facts > div {
		padding: 1rem 1rem 1rem 0;
	}
	.facts > div:nth-child(n + 3) {
		border-top: 1px solid var(--c-line);
	}
	.facts dt {
		font-family: var(--c-mono);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--c-ink-2);
	}
	.facts dd {
		margin: 0.3rem 0 0;
		font-family: var(--c-display);
		font-size: 1.375rem;
		font-variation-settings: 'opsz' 24;
		font-weight: var(--c-display-weight);
		line-height: 1.2;
		color: var(--c-ink);
	}
	@container (min-width: 40rem) {
		.facts {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
		.facts > div:nth-child(n + 3) {
			border-top: 0;
		}
		.facts > div + div {
			padding-left: 1.25rem;
			border-left: 1px solid var(--c-line);
		}
	}

	/* Sections */
	.section {
		container-type: inline-size;
		display: grid;
		max-width: var(--c-measure);
		gap: 1.75rem;
		padding-top: clamp(2rem, 4vw, 2.75rem);
		border-top: 1px solid var(--c-line);
		scroll-margin-top: calc(var(--header-height, 4rem) + 1rem);
	}
	.section > * {
		min-width: 0;
	}
	.section + .section {
		margin-top: clamp(4rem, 8vw, 6rem);
	}
	h2 {
		margin: 0;
		font-family: var(--c-display);
		font-size: clamp(2rem, 1.6rem + 1.5vw, 2.75rem);
		font-weight: var(--c-display-weight);
		line-height: 1.05;
		letter-spacing: -0.015em;
		color: var(--c-ink);
		text-wrap: balance;
	}
	h2 + .note {
		margin-top: -0.75rem;
	}
	.note,
	.prose-block p {
		margin: 0;
		font-size: 1.125rem;
		line-height: 1.65;
		color: var(--c-ink-2);
		text-wrap: pretty;
	}
	.note.small {
		font-size: 1rem;
	}
	.prose-block {
		display: grid;
		gap: 1rem;
	}
	.subsection {
		display: grid;
		gap: 1rem;
	}
	.label,
	.label-inline {
		margin: 0;
		font-family: var(--c-mono);
		font-size: 0.8125rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--c-accent);
	}
	.label-inline {
		margin-right: 0.35rem;
	}

	/* Prompts: a large serif numeral beside each prompt. */
	.prompts {
		display: grid;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.prompts > li {
		display: grid;
		grid-template-columns: 3rem minmax(0, 1fr);
		gap: 1rem;
		padding-block: 1.75rem;
		border-bottom: 1px solid var(--c-line);
	}
	.prompts > li:first-child {
		padding-top: 0.25rem;
	}
	.prompts > li:last-child {
		border-bottom: 0;
		padding-bottom: 0;
	}
	.prompt-number {
		font-family: var(--c-display);
		font-size: 2rem;
		font-variation-settings: 'opsz' 48;
		font-weight: 360;
		line-height: 1;
		color: var(--c-accent);
	}
	.prompt-body h3 {
		margin: 0.2rem 0 0;
		font-family: var(--c-display);
		font-size: clamp(1.375rem, 1.2rem + 0.6vw, 1.625rem);
		font-variation-settings: 'opsz' 32;
		font-weight: var(--c-display-weight);
		line-height: 1.2;
		color: var(--c-ink);
	}
	.prompt-body p {
		margin: 0.65rem 0 0;
		font-size: 1.0625rem;
		line-height: 1.65;
		color: var(--c-ink-2);
		text-wrap: pretty;
	}
	.documents {
		margin: 0.75rem 0 0;
		padding-left: 1.25rem;
		list-style: disc;
	}
	.documents li {
		margin-top: 0.35rem;
		font-size: 1.0625rem;
		line-height: 1.55;
	}
	@container (min-width: 36rem) {
		.prompts > li {
			grid-template-columns: 4.5rem minmax(0, 1fr);
		}
		.prompt-number {
			font-size: 2.75rem;
		}
	}

	/* Label and value rows */
	.rows {
		margin: 0;
	}
	.rows > div {
		display: grid;
		gap: 0.25rem;
		padding-block: 1rem;
		border-bottom: 1px solid var(--c-line);
	}
	.rows > div:first-child {
		padding-top: 0;
	}
	.rows > div:last-child {
		border-bottom: 0;
	}
	.rows dt {
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.6;
		color: var(--c-ink);
	}
	.rows dd {
		margin: 0;
		font-size: 1.0625rem;
		line-height: 1.6;
		color: var(--c-ink-2);
	}
	@container (min-width: 28rem) {
		.rows > div {
			grid-template-columns: 9rem minmax(0, 1fr);
			gap: 1.5rem;
		}
	}

	/* Prizes: the top three as large amounts, then the special prizes as rows. */
	.podium {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		margin: 0;
		padding: 0;
		list-style: none;
		border-block: 1px solid var(--c-line);
	}
	.podium li {
		display: grid;
		gap: 0.35rem;
		padding: 1.25rem 0.75rem 1.25rem 0;
	}
	.podium li + li {
		padding-left: clamp(0.75rem, 3cqi, 1.5rem);
		border-left: 1px solid var(--c-line);
	}
	.prize-amount {
		font-family: var(--c-display);
		font-size: clamp(1.75rem, 8cqi, 3.25rem);
		font-variation-settings: 'opsz' 60;
		font-weight: 360;
		line-height: 1;
		letter-spacing: -0.02em;
		color: var(--c-accent);
	}
	.podium li:first-child .prize-amount {
		font-weight: 460;
	}
	.prize-place {
		font-family: var(--c-mono);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--c-ink-2);
	}
	.special dt {
		display: flex;
		flex-direction: column;
	}
	.special-amount {
		font-weight: 500;
		color: var(--c-accent);
	}

	/* Judging criteria: each title in bold with its guiding question beneath, in two columns
	   where there is room. */
	.criteria {
		display: grid;
		gap: 1.5rem 2rem;
		margin: 0;
	}
	.criteria dt {
		font-size: 1.0625rem;
		font-weight: 600;
		line-height: 1.4;
		color: var(--c-ink);
	}
	.criteria dd {
		margin: 0.3rem 0 0;
		font-size: 1.0625rem;
		line-height: 1.6;
		color: var(--c-ink-2);
	}
	@container (min-width: 36rem) {
		.criteria {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	/* Workshop and readings */
	.workshop {
		display: grid;
		gap: 0.75rem;
		padding: clamp(1.25rem, 4cqi, 1.75rem);
		background: var(--c-fill);
	}
	.workshop p {
		margin: 0;
		font-size: 1.0625rem;
		line-height: 1.65;
		color: var(--c-ink-2);
	}
	.workshop .workshop-when {
		color: var(--c-ink);
		font-weight: 500;
	}
	.readings {
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--c-line);
	}
	.readings li {
		border-bottom: 1px solid var(--c-line);
	}
	.readings a {
		display: grid;
		gap: 0.15rem;
		padding-block: 0.85rem;
		color: inherit;
		text-decoration: none;
	}
	.reading-title {
		font-family: var(--c-display);
		font-size: 1.25rem;
		font-variation-settings: 'opsz' 24;
		font-weight: var(--c-display-weight);
		line-height: 1.3;
		color: var(--c-ink);
	}
	.reading-title::after {
		content: ' ↗';
		font-family: var(--c-mono);
		font-size: 0.8em;
		color: var(--c-accent);
	}
	.reading-author {
		font-size: 0.9375rem;
		line-height: 1.5;
		color: var(--c-ink-2);
	}
	.readings a:hover .reading-title {
		color: var(--c-accent);
	}
	.readings a:focus-visible {
		outline: 2px solid var(--c-accent);
		outline-offset: 2px;
	}

	/* Timeline: a thin vertical line with a small square marker for each step. */
	.timeline {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.timeline li {
		position: relative;
		display: grid;
		grid-template-columns: 1.5rem minmax(0, 1fr);
		column-gap: 1rem;
		padding-bottom: 1.75rem;
	}
	.timeline li:last-child {
		padding-bottom: 0;
	}
	.timeline li::before {
		content: '';
		position: absolute;
		top: 1.2rem;
		bottom: -0.5rem;
		left: calc(0.75rem - 0.5px);
		width: 1px;
		background: var(--c-line);
	}
	.timeline li:last-child::before {
		display: none;
	}
	.timeline-marker {
		position: relative;
		z-index: 1;
		width: 0.625rem;
		height: 0.625rem;
		margin: 0.5rem auto 0;
		border: 1.5px solid var(--c-ink);
		background: var(--c-bg);
	}
	.timeline-body {
		display: grid;
		gap: 0.15rem;
	}
	.timeline-when {
		margin: 0;
		font-size: 1rem;
		font-weight: 500;
		line-height: 1.6;
		color: var(--c-ink-2);
	}
	.timeline-when.tba {
		font-style: italic;
	}
	.timeline h3 {
		margin: 0;
		font-size: 1.0625rem;
		font-weight: 600;
		line-height: 1.6;
		color: var(--c-ink);
	}
	.timeline-body p:not(.timeline-when) {
		margin: 0.1rem 0 0;
		font-size: 1.0625rem;
		line-height: 1.6;
		color: var(--c-ink-2);
	}
	@container (min-width: 40rem) {
		.timeline-body {
			grid-template-columns: 12rem minmax(0, 1fr);
			column-gap: 1.5rem;
		}
	}

	/* FAQ: native disclosure rows between hairlines. */
	.faq {
		border-top: 1px solid var(--c-line);
	}
	.faq details {
		border-bottom: 1px solid var(--c-line);
	}
	.faq summary {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding-block: 1rem;
		font-size: 1.0625rem;
		font-weight: 600;
		line-height: 1.5;
		color: var(--c-ink);
		cursor: pointer;
		list-style: none;
	}
	.faq summary::-webkit-details-marker {
		display: none;
	}
	.faq summary::after {
		content: '+';
		flex: none;
		font-family: var(--c-mono);
		font-weight: 400;
		color: var(--c-accent);
	}
	.faq details[open] summary::after {
		content: '−';
	}
	.faq summary:focus-visible {
		outline: 2px solid var(--c-accent);
		outline-offset: 2px;
	}
	.faq details p {
		margin: 0 0 1.25rem;
		font-size: 1.0625rem;
		line-height: 1.65;
		color: var(--c-ink-2);
	}

	/* Buttons and links */
	.action-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.85rem 2rem;
		border-radius: 0;
		background: var(--c-action);
		color: #fff;
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.25;
		letter-spacing: 0.02em;
		text-decoration: none;
		transition: background-color 150ms ease;
	}
	.action-button:hover {
		background: var(--c-action-hover);
	}
	.action-button:focus-visible,
	.secondary-link:focus-visible {
		outline: 2px solid var(--c-action);
		outline-offset: 3px;
	}
	.action-button-large {
		padding: 1.05rem 2.75rem;
		font-size: 1.125rem;
	}
	.text-link {
		color: var(--c-accent);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.2em;
	}
	.text-link:hover {
		text-decoration-thickness: 2px;
	}
	.text-link:focus-visible {
		outline: 2px solid var(--c-accent);
		outline-offset: 3px;
		border-radius: 2px;
	}

	/* Closing call to action */
	.closing {
		container-type: inline-size;
		display: grid;
		justify-items: start;
		gap: 1.5rem;
		max-width: var(--c-measure);
		margin: clamp(4rem, 8vw, 6rem) 0 clamp(2rem, 5vw, 4rem);
		padding-top: clamp(2rem, 4vw, 2.75rem);
		border-top: 1px solid var(--c-line);
	}
	.closing-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.25rem 1.75rem;
	}
	.closing-deadline {
		margin: 0;
		font-family: var(--c-display);
		font-size: clamp(1.5rem, 3.9cqi, 2.25rem);
		font-weight: var(--c-display-weight);
		line-height: 1.2;
		letter-spacing: -0.01em;
		color: var(--c-ink);
		text-wrap: balance;
	}
	.closing-questions {
		margin: 0;
		font-size: 1.0625rem;
		line-height: 1.6;
		color: var(--c-ink-2);
	}
</style>
