<script lang="ts">
	import '@fontsource-variable/newsreader/opsz.css';
	// Preloaded so the title and motivation are set in this face from the first paint.
	import newsreaderLatin from '@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2?url';
	import { onMount } from 'svelte';
	import PageLayout from '../../components/PageLayout.svelte';
	import DeskArt from './DeskArt.svelte';
	import { CONFIG } from '$lib/config';
	import { WRITING_CONTEST as C } from '$lib/writingContest';

	const settings = CONFIG.writingContest;
	const deadline = `${settings.deadlineDate}, ${settings.deadlineTime}`;

	// Include the deadline status in prerendered HTML and refresh it during long visits.
	const deadlineMs = new Date(settings.deadlineAt).getTime();
	const isClosed = () => Date.now() >= deadlineMs;
	let closed = isClosed();
	// Today's date in Boston (YYYY-MM-DD), filled in the browser so the calendar can mark it.
	let today = '';
	onMount(() => {
		const update = () => {
			closed = isClosed();
			today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
		};
		update();
		const timer = setInterval(update, 60000);
		return () => clearInterval(timer);
	});

	$: canSubmit = Boolean(settings.submissionLink) && !closed;
	// Until the form link is set, show a disabled placeholder button in its place.
	$: formPending = !settings.submissionLink && !closed;

	const facts = [
		{ label: 'Prompts', value: `${C.prompts.length} to choose from` },
		{ label: 'First prize', value: C.prizes[0].amount },
		{ label: 'Deadline', value: settings.deadlineDate }
	];

	// Co-writing calendar. Dates are YYYY-MM-DD and handled in UTC so they never shift by a day.
	const toDate = (iso: string) => {
		const [y, m, d] = iso.split('-').map(Number);
		return new Date(Date.UTC(y, m - 1, d));
	};
	const formatDate = (iso: string, options: Intl.DateTimeFormatOptions) =>
		toDate(iso).toLocaleDateString('en-US', { timeZone: 'UTC', ...options });
	const isoOf = (date: Date) => date.toISOString().slice(0, 10);

	const sessions = [...settings.coWriting].sort((a, b) => a.date.localeCompare(b.date));
	const sessionDays = new Set(sessions.map((s) => s.date));
	const deadlineDay = settings.deadlineAt.slice(0, 10);

	// One month grid for every month from the first session (or the deadline) to the deadline.
	type Cell = { day: number; iso: string } | null;
	function buildMonths() {
		const start = toDate(sessions[0]?.date ?? deadlineDay);
		const end = toDate(deadlineDay);
		const months: { label: string; cells: Cell[] }[] = [];
		const cursor = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1));
		while (cursor <= end) {
			const year = cursor.getUTCFullYear();
			const month = cursor.getUTCMonth();
			const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
			const cells: Cell[] = Array(cursor.getUTCDay()).fill(null);
			for (let day = 1; day <= daysInMonth; day++) {
				cells.push({ day, iso: isoOf(new Date(Date.UTC(year, month, day))) });
			}
			months.push({
				label: cursor.toLocaleDateString('en-US', {
					timeZone: 'UTC',
					month: 'long',
					year: 'numeric'
				}),
				cells
			});
			cursor.setUTCMonth(month + 1);
		}
		return months;
	}
	const months = buildMonths();
	const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
</script>

<svelte:head>
	<link rel="preload" href={newsreaderLatin} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<PageLayout title={C.name} description={C.description} pageClass="contest-page">
	<div class="desk-art" aria-hidden="true"><DeskArt /></div>

	<header class="hero">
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
					aria-label="Open the writing contest submission form">Submit your piece</a
				>
			{:else if formPending}
				<span class="action-button action-button-pending" aria-disabled="true"
					>Submission form coming soon</span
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

	<section id="prompts" class="section" aria-labelledby="prompts-title">
		<h2 id="prompts-title">Prompts</h2>
		<ol class="prompts">
			{#each C.prompts as prompt}
				<li>
					<h3>{prompt.title}</h3>
					{#each prompt.body as paragraph}
						<p>{paragraph}</p>
					{/each}
					{#if 'ideas' in prompt}
						<ul class="bullets">
							{#each prompt.ideas as idea}
								<li>{idea}</li>
							{/each}
						</ul>
					{/if}
					{#if 'documents' in prompt}
						<ul class="bullets">
							{#each prompt.documents as doc}
								<li>
									<a class="text-link" href={doc.url} target="_blank" rel="noopener noreferrer"
										>{doc.label}</a
									>
								</li>
							{/each}
						</ul>
					{/if}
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
		<ul class="criteria">
			{#each C.criteria as criterion}
				<li>{criterion}</li>
			{/each}
		</ul>
		<p class="note">{C.judgingNote}</p>
	</section>

	<section id="co-writing" class="section" aria-labelledby="co-writing-title">
		<h2 id="co-writing-title">Co-writing sessions</h2>
		<p class="note">{C.coWriting}</p>
		<div class="calendar">
			<div class="months">
				{#each months as month}
					<figure class="month">
						<figcaption>{month.label}</figcaption>
						<div class="month-grid" role="presentation">
							{#each weekdays as weekday}
								<span class="weekday">{weekday}</span>
							{/each}
							{#each month.cells as cell}
								{#if cell}
									<span
										class="day"
										class:is-session={sessionDays.has(cell.iso)}
										class:is-deadline={cell.iso === deadlineDay}
										class:is-today={cell.iso === today}
										class:is-past={today !== '' && cell.iso < today}
										title={sessionDays.has(cell.iso)
											? 'Co-writing session'
											: cell.iso === deadlineDay
												? 'Submission deadline'
												: undefined}>{cell.day}</span
									>
								{:else}
									<span></span>
								{/if}
							{/each}
						</div>
					</figure>
				{/each}
				<p class="legend">
					<span><i class="swatch swatch-session"></i>Co-writing session</span>
					<span><i class="swatch swatch-deadline"></i>Deadline</span>
				</p>
			</div>
			<ul class="sessions">
				{#each sessions as session}
					<li class:is-past={today !== '' && session.date < today}>
						<p class="session-date">
							{formatDate(session.date, { weekday: 'long', month: 'long', day: 'numeric' })}
						</p>
						<p class="session-meta">
							{session.time} · {session.location}
							{#if session.rsvpLink}
								·
								<a
									class="text-link"
									href={session.rsvpLink}
									target="_blank"
									rel="noopener noreferrer">RSVP</a
								>
							{/if}
						</p>
					</li>
				{:else}
					<li class="sessions-soon">Session dates coming soon.</li>
				{/each}
				<li class="session-deadline">
					<p class="session-date">{settings.deadlineDate}</p>
					<p class="session-meta">Submissions due by {settings.deadlineTime}</p>
				</li>
			</ul>
		</div>
	</section>

	<section id="reading" class="section" aria-labelledby="reading-title">
		<h2 id="reading-title">Suggested reading</h2>
		<p class="note">{C.readingsIntro}</p>
		<div class="readings">
			{#each C.readings as group}
				<div>
					<h3>{group.group}</h3>
					<ul class="bullets">
						{#each group.links as link}
							<li>
								<a class="text-link" href={link.url} target="_blank" rel="noopener noreferrer"
									>{link.title}</a
								>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<section id="faq" class="section" aria-labelledby="faq-title">
		<h2 id="faq-title">Questions</h2>
		<div class="faq">
			{#each C.faq as item}
				<details>
					<summary>{item.q}</summary>
					{#each item.a as paragraph}
						<p>{paragraph}</p>
					{/each}
				</details>
			{/each}
		</div>
	</section>

	<div id="submit" class="closing">
		<div class="closing-row">
			<p class="closing-deadline">
				{#if closed}
					Submissions have closed.
				{:else}
					Submit by {deadline}.
				{/if}
			</p>
			{#if canSubmit}
				<a
					class="action-button action-button-large"
					href={settings.submissionLink}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Open the writing contest submission form">Submit your piece</a
				>
			{:else if formPending}
				<span class="action-button action-button-large action-button-pending" aria-disabled="true"
					>Submission form coming soon</span
				>
			{/if}
		</div>
		<p class="closing-questions">
			Questions? Email <a class="text-link" href={`mailto:${C.contactEmail}`}>{C.contactEmail}</a>.
		</p>
	</div>
</PageLayout>

<style>
	/* An editorial single column, matching the Hermes page: one purple accent, Newsreader for
	   display type, hairlines between sections. Every block shares one width (--c-measure). */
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
		/* Desk art: warm ivory paper, muted violet line work, a soft amber flame. */
		--art-paper: #fbf8f2;
		--art-ink: #8a7b9a;
		--art-flame: #d9a85b;
		--art-opacity: 0.75;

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
		--art-paper: #1d1824;
		--art-ink: #8f81a0;
		--art-flame: #c99a4e;
		--art-opacity: 0.6;
	}

	/* Background art: anchored to the right edge of the page's content area, behind the hero,
	   fading out toward the text on the left and toward the bottom. Hidden where the column is
	   too narrow for it to sit beside the text. */
	.desk-art {
		position: absolute;
		top: 2.5rem;
		right: -2rem;
		z-index: -1;
		width: min(38rem, 46vw);
		opacity: var(--art-opacity);
		-webkit-mask-image: linear-gradient(to left, #000 55%, transparent 98%),
			linear-gradient(to bottom, #000 70%, transparent);
		-webkit-mask-composite: source-in;
		mask-image: linear-gradient(to left, #000 55%, transparent 98%),
			linear-gradient(to bottom, #000 70%, transparent);
		mask-composite: intersect;
		pointer-events: none;
	}
	@media (max-width: 69.99rem) {
		.desk-art {
			display: none;
		}
	}

	/* Hero */
	.hero {
		container-type: inline-size;
		position: relative;
		max-width: var(--c-measure);
		padding-block: clamp(2.5rem, 6vw, 4.5rem) clamp(3.5rem, 8vw, 5.5rem);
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
		max-width: 36rem;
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

	/* Key facts: short label and value pairs between hairlines; stacked on phones. */
	.facts {
		display: grid;
		margin: 2.75rem 0 0;
		border-block: 1px solid var(--c-line);
		background: var(--c-bg);
	}
	.facts > div {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.85rem 0;
	}
	.facts > div + div {
		border-top: 1px solid var(--c-line);
	}
	.facts dt,
	.prize-place,
	.month figcaption,
	.weekday,
	.legend {
		font-family: var(--c-mono);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--c-ink-2);
	}
	.facts dd {
		margin: 0;
		font-family: var(--c-display);
		font-size: 1.375rem;
		font-variation-settings: 'opsz' 24;
		font-weight: var(--c-display-weight);
		line-height: 1.2;
		color: var(--c-ink);
	}
	@container (min-width: 36rem) {
		.facts {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
		.facts > div {
			display: block;
			padding: 1rem 1rem 1rem 0;
		}
		.facts > div + div {
			padding-left: 1.25rem;
			border-top: 0;
			border-left: 1px solid var(--c-line);
		}
		.facts dd {
			margin-top: 0.3rem;
		}
	}

	/* Sections */
	.section {
		container-type: inline-size;
		display: grid;
		max-width: var(--c-measure);
		gap: 1.5rem;
		padding-top: clamp(2rem, 4vw, 2.75rem);
		border-top: 1px solid var(--c-line);
		scroll-margin-top: calc(var(--header-height, 4rem) + 1rem);
	}
	.section > * {
		min-width: 0;
	}
	.section + .section {
		margin-top: clamp(3rem, 6vw, 4.5rem);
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
	.note {
		margin: 0;
		font-size: 1.0625rem;
		line-height: 1.65;
		color: var(--c-ink-2);
		text-wrap: pretty;
	}
	h2 + .note {
		margin-top: -0.5rem;
	}
	.note.small {
		font-size: 1rem;
	}
	.bullets {
		margin: 0.6rem 0 0;
		padding-left: 1.25rem;
		list-style: disc;
	}
	.bullets li {
		margin-top: 0.3rem;
		font-size: 1.0625rem;
		line-height: 1.55;
		color: var(--c-ink-2);
	}
	.bullets li::marker {
		color: var(--c-accent);
	}

	/* Prompts */
	.prompts {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.prompts > li {
		padding-block: 1.5rem;
		border-bottom: 1px solid var(--c-line);
	}
	.prompts > li:first-child {
		padding-top: 0;
	}
	.prompts > li:last-child {
		border-bottom: 0;
		padding-bottom: 0;
	}
	.prompts h3 {
		margin: 0;
		font-family: var(--c-display);
		font-size: clamp(1.375rem, 1.2rem + 0.6vw, 1.625rem);
		font-variation-settings: 'opsz' 32;
		font-weight: var(--c-display-weight);
		line-height: 1.2;
		color: var(--c-accent);
	}
	.prompts p {
		margin: 0.6rem 0 0;
		font-size: 1.0625rem;
		line-height: 1.65;
		color: var(--c-ink-2);
		text-wrap: pretty;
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
	.special dt {
		display: flex;
		flex-direction: column;
	}
	.special-amount {
		font-weight: 500;
		color: var(--c-accent);
	}

	/* Judging criteria: the titles in a row between hairlines, like the key facts. */
	.criteria {
		display: grid;
		margin: 0;
		padding: 0;
		list-style: none;
		border-block: 1px solid var(--c-line);
	}
	.criteria li {
		padding: 0.9rem 0;
		font-family: var(--c-display);
		font-size: 1.375rem;
		font-variation-settings: 'opsz' 24;
		font-weight: var(--c-display-weight);
		line-height: 1.2;
		color: var(--c-ink);
	}
	.criteria li + li {
		border-top: 1px solid var(--c-line);
	}
	@container (min-width: 36rem) {
		.criteria {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
		.criteria li + li {
			padding-left: 1.25rem;
			border-top: 0;
			border-left: 1px solid var(--c-line);
		}
	}

	/* Co-writing calendar: month grids beside the list of sessions where there is room. */
	.calendar {
		display: grid;
		gap: 1.75rem;
	}
	.months {
		display: grid;
		gap: 1.25rem;
		align-content: start;
	}
	.month {
		margin: 0;
	}
	.month figcaption {
		margin-bottom: 0.6rem;
		color: var(--c-ink);
	}
	.month-grid {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 2px;
		max-width: 20rem;
	}
	.weekday {
		padding-bottom: 0.25rem;
		font-size: 0.6875rem;
		text-align: center;
	}
	.day {
		display: grid;
		place-items: center;
		aspect-ratio: 1;
		font-size: 0.9375rem;
		font-variant-numeric: tabular-nums;
		color: var(--c-ink);
		background: var(--c-fill);
	}
	.day.is-past {
		opacity: 0.45;
	}
	.day.is-today {
		box-shadow: inset 0 0 0 1.5px var(--c-ink);
	}
	.day.is-session {
		background: var(--c-accent);
		color: var(--c-bg);
		font-weight: 600;
	}
	.day.is-deadline {
		background: var(--c-bg);
		box-shadow: inset 0 0 0 2px var(--c-accent);
		color: var(--c-accent);
		font-weight: 700;
	}
	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.25rem;
		margin: 0;
		font-size: 0.6875rem;
	}
	.legend span {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
	}
	.swatch {
		display: inline-block;
		width: 0.8rem;
		height: 0.8rem;
	}
	.swatch-session {
		background: var(--c-accent);
	}
	.swatch-deadline {
		box-shadow: inset 0 0 0 2px var(--c-accent);
	}
	.sessions {
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--c-line);
	}
	.sessions li {
		padding-block: 0.85rem;
		border-bottom: 1px solid var(--c-line);
	}
	.sessions li.is-past {
		opacity: 0.5;
	}
	.session-date {
		margin: 0;
		font-size: 1.0625rem;
		font-weight: 600;
		line-height: 1.4;
		color: var(--c-ink);
	}
	.session-meta {
		margin: 0.15rem 0 0;
		font-size: 1rem;
		line-height: 1.5;
		color: var(--c-ink-2);
	}
	.session-deadline .session-date {
		color: var(--c-accent);
	}
	.sessions-soon {
		font-size: 1.0625rem;
		font-style: italic;
		color: var(--c-ink-2);
	}
	@container (min-width: 40rem) {
		.calendar {
			grid-template-columns: 18rem minmax(0, 1fr);
			gap: 2.5rem;
		}
	}

	/* Suggested reading: one short bulleted list per prompt. */
	.readings {
		display: grid;
		gap: 1.5rem;
	}
	.readings h3 {
		margin: 0;
		font-size: 1.0625rem;
		font-weight: 600;
		line-height: 1.4;
		color: var(--c-ink);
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
		margin: 0 0 1rem;
		font-size: 1.0625rem;
		line-height: 1.65;
		color: var(--c-ink-2);
		text-wrap: pretty;
	}
	.faq details p:last-child {
		margin-bottom: 1.25rem;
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
	.action-button-pending,
	.action-button-pending:hover {
		background: var(--c-fill);
		color: var(--c-ink-2);
		box-shadow: inset 0 0 0 1px var(--c-line);
		cursor: default;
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
		margin: clamp(3rem, 6vw, 4.5rem) 0 clamp(2rem, 5vw, 4rem);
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
