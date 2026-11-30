<script lang="ts">
	import { CONFIG } from '$lib/config';
	import fellows from '$lib/fall-2026-fellows.json';
	import Button from '../../components/Button.svelte';
</script>

<section>
	<h3 class="text-3xl font-heading text-maia-800 dark:text-maia-500">
		Fundamentals Fellowship
	</h3>
	<p class="pt-2">
		The AI Safety Fundamentals Fellowship (AISF) is MAIA's flagship introduction to AI safety and the
		main way people get involved with MIT AI Alignment. It's an 8-week reading group designed to help
		you understand why the field matters and what researchers and policymakers are doing about it.
	</p>
	<p class="pt-2">Over the course of the fellowship, you'll explore:</p>
	<ul class="list-disc pl-6 mt-1 space-y-1">
		<li>The current trajectory of AI development</li>
		<li>Empirical evidence for misalignment</li>
		<li>Threat models for how misalignment could cause harm</li>
		<li>Technical approaches to AI safety</li>
		<li>The AI policy landscape</li>
		<li>Opportunities and careers in AI safety</li>
	</ul>
	<p class="mt-2">
		The fellowship is facilitated by top MAIA members with experience in AI safety research. During the
		fall and spring, sections of about 10 fellows meet weekly in our office with two facilitators, and
		dinner is provided. The summer program runs virtually with one facilitator and around 6 fellows per
		section. No work is assigned outside of weekly meetings, making the fellowship easy to fit alongside
		a full course load.
	</p>
	<p class="mt-2">
		The program is open to anyone, with preference given to MIT undergraduate and graduate students.
		Applicants with machine learning experience are especially encouraged to apply, but no prior
		background is required—just curiosity and a willingness to engage with hard, open questions.
	</p>
	<p class="mt-2">
		<strong>Applications for Fall 2026 AISF are closed.</strong>
		The eight-week fellowship began the week of September 28.
	</p>
	<div class="mt-8 flex items-stretch gap-3 text-center">
		<Button text="Interest for Spring 2027" type="purple" href={CONFIG.aisf_ml.interestFormLink}
			target="_blank" rel="noopener noreferrer" />
		<Button
			text="See the curriculum"
			icon="fa-solid fa-book-open"
			type="purple"
			size="md"
			href="/aisf/"
		/>
	</div>

	{#if fellows.length}
		<section id="fall-2026-fellows" aria-label="Fall 2026 Fellows" class="mt-6 scroll-mt-24">
			<details class="fellows-box">
				<summary>
					<span class="font-heading">Fall 2026 Fellows</span>
					<i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
				</summary>
				<div class="fellows-content">
					<p>The following people attended six or more of the eight sessions.</p>
					<ul role="list" class="fellow-names mt-4 columns-1 gap-6 text-sm leading-6 sm:columns-2 lg:columns-4">
						{#each fellows as name (name)}
							<li class="break-inside-avoid pb-1">{name}</li>
						{/each}
					</ul>
				</div>
			</details>
		</section>
	{/if}
</section>

<style>
	.fellows-box {
		border: 1px solid var(--maia-border);
		border-radius: 8px;
		background: var(--maia-card);
	}

	summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.875rem 1rem;
		list-style: none;
		cursor: pointer;
		color: var(--maia-accent);
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary:focus-visible {
		outline: 2px solid var(--maia-accent);
		outline-offset: 2px;
		border-radius: 8px;
	}

	summary i {
		font-size: 0.8rem;
	}

	.fellows-box[open] summary i {
		transform: rotate(180deg);
	}

	.fellows-content {
		border-top: 1px solid var(--maia-border);
		padding: 1rem;
	}

	.fellow-names {
		margin-left: 0;
		padding-left: 0;
		list-style: none;
	}
</style>
