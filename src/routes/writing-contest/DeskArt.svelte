<script lang="ts">
	// Background art for the contest hero: old letters on a desk, a quill and inkwell, and a lit
	// candle, drawn as a quiet line illustration in the page's art colors (set by the parent
	// through --art-paper, --art-ink, and --art-flame) so it follows the light and dark themes.

	// Deterministic pseudo-random numbers, so the "handwriting" is identical on every render.
	let seed = 7;
	const rand = () => {
		seed = (seed * 16807) % 2147483647;
		return (seed - 1) / 2147483646;
	};

	// One wavy line of "handwriting" from x0 to x1 at height y.
	function scribble(x0: number, x1: number, y: number) {
		let d = `M${x0} ${y}`;
		for (let x = x0; x < x1; x += 9) {
			const dy = (rand() - 0.5) * 5;
			d += ` q4.5 ${dy.toFixed(1)} 9 0`;
		}
		return d;
	}

	// Lines of writing for a page whose text block starts at (x, y).
	function page(x: number, y: number, width: number, lines: number, gap = 21) {
		return Array.from({ length: lines }, (_, i) => {
			const indent = i === 0 ? 0 : rand() < 0.15 ? 18 : 0;
			const end = i === lines - 1 ? width * 0.45 : width * (0.72 + rand() * 0.28);
			return scribble(x + indent, x + end, y + i * gap);
		});
	}

	const backLines = page(140, 110, 240, 14);
	const middleLines = page(220, 140, 230, 14);
	const frontLines = page(178, 232, 210, 11);
</script>

<svg viewBox="0 0 640 580" aria-hidden="true" focusable="false">
	<defs>
		<radialGradient id="desk-glow" cx="0.5" cy="0.5" r="0.5">
			<stop offset="0" style="stop-color: var(--art-flame)" stop-opacity="0.45" />
			<stop offset="1" style="stop-color: var(--art-flame)" stop-opacity="0" />
		</radialGradient>
	</defs>

	<!-- Candlelight, behind everything -->
	<circle cx="566" cy="292" r="170" fill="url(#desk-glow)" />

	<g
		style="fill: var(--art-paper); stroke: var(--art-ink)"
		stroke-width="1.6"
		stroke-linejoin="round"
	>
		<!-- Back letter -->
		<g transform="rotate(-9 260 260)">
			<rect x="118" y="70" width="290" height="380" rx="2" />
			<g fill="none" stroke-width="1.1" stroke-linecap="round">
				{#each backLines as d}<path {d} />{/each}
			</g>
		</g>
		<!-- Middle letter -->
		<g transform="rotate(6 340 300)">
			<rect x="200" y="100" width="280" height="370" rx="2" />
			<g fill="none" stroke-width="1.1" stroke-linecap="round">
				{#each middleLines as d}<path {d} />{/each}
			</g>
		</g>
		<!-- Envelope with a wax seal -->
		<g transform="rotate(-13 170 440)">
			<rect x="40" y="370" width="260" height="150" rx="2" />
			<path d="M40 370 L170 452 L300 370" fill="none" />
			<path d="M40 520 L140 440 M300 520 L200 440" fill="none" stroke-width="1" />
			<circle cx="170" cy="452" r="15" style="fill: var(--art-ink)" stroke="none" />
			<circle
				cx="170"
				cy="452"
				r="9"
				fill="none"
				style="stroke: var(--art-paper)"
				stroke-width="1.2"
			/>
		</g>
		<!-- Front letter, with a salutation and a signature -->
		<g transform="rotate(-2 290 360)">
			<rect x="160" y="180" width="255" height="335" rx="2" />
			<g fill="none" stroke-width="1.2" stroke-linecap="round">
				<path d="M178 208 q6 -9 12 0 q5 8 11 -2 q4 -7 9 1 q6 7 12 -1" stroke-width="1.5" />
				{#each frontLines as d}<path {d} />{/each}
				<path d="M300 488 q8 -14 16 -2 q6 9 13 -4 q5 -8 11 2 q8 10 26 -6" stroke-width="1.5" />
			</g>
		</g>

		<!-- Inkwell -->
		<path
			d="M402 548 h80 q6 0 6 -6 v-34 q0 -14 -14 -18 h-12 v-12 h-36 v12 h-12 q-14 4 -14 18 v34 q0 6 6 6 z"
		/>
		<path d="M422 478 h40" fill="none" />
		<!-- Quill: a feather resting in the inkwell -->
		<path
			d="M444 482 C 470 400, 505 300, 560 210 C 556 270, 520 360, 452 482 Z"
			stroke-width="1.4"
		/>
		<path d="M446 488 L 556 218" fill="none" stroke-width="1" />
		<g fill="none" stroke-width="0.9" stroke-linecap="round">
			<path
				d="M478 410 l18 -16 M490 382 l20 -18 M503 352 l20 -20 M517 322 l19 -21 M530 292 l18 -22 M544 262 l13 -20"
			/>
			<path d="M470 402 l-6 -16 M482 372 l-6 -18 M495 342 l-5 -18 M508 312 l-4 -18" />
		</g>

		<!-- Candle in a dish -->
		<ellipse cx="566" cy="540" rx="62" ry="15" />
		<path d="M540 536 v-168 h52 v168" />
		<ellipse cx="566" cy="368" rx="26" ry="6" />
		<path d="M545 370 q-3 22 2 30 q4 -10 3 -28" style="fill: var(--art-paper)" stroke-width="1.2" />
		<path
			d="M588 371 q3 34 -2 46 q-5 -16 -3 -44"
			style="fill: var(--art-paper)"
			stroke-width="1.2"
		/>
		<path d="M566 364 v-12" fill="none" stroke-width="1.6" stroke-linecap="round" />
		<!-- Flame -->
		<path
			d="M566 300 C 578 318, 582 336, 566 352 C 550 336, 554 318, 566 300 Z"
			style="fill: var(--art-flame)"
			stroke="none"
		/>
		<path
			d="M566 322 C 571 331, 572 340, 566 347 C 560 340, 561 331, 566 322 Z"
			style="fill: var(--art-paper)"
			stroke="none"
		/>
	</g>
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: auto;
	}
</style>
