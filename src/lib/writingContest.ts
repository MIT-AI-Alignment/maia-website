// Content for the AI Safety Writing Contest page (/writing-contest). Dates, the submission form,
// and the workshop RSVP link live in CONFIG.writingContest.
//
// Copy follows the contest proposal. Keep prize amounts, eligibility, and the word limit in sync
// with the submission form. Links can be written inline as [text](https://...) in any string the
// page renders as prose (prompt bodies, requirement values, judging and resource text).

export const WRITING_CONTEST = {
	name: 'AI Safety Writing Contest',
	// Shown in the browser tab and link previews.
	description:
		'An essay contest for undergraduate and graduate students: up to 1,500 words on the future of AI and how to make it go well.',
	intro: {
		// Shown as two lines in the display face, one sentence each where there is room.
		motivation: [
			'AI is changing faster than our ideas about it.',
			'We want to read what you think.'
		],
		program:
			'MIT AI Alignment (MAIA) is inviting undergraduate and graduate students to write a short essay, up to 1,500 words, on one of four prompts about the future of AI. We welcome perspectives from every field, and from newcomers and experienced AI safety researchers alike. Whether you study computer science, biology, mathematics, economics, law, mechanical engineering, or anything else, your field likely has something important to say about how AI should develop.'
	},

	// Why the contest exists, shown at the top of the About section.
	about: [
		'Advanced AI may soon reshape our institutions, our economy, and our own lives faster than we can adapt. Navigating that transition well requires not only technical insight, but clear thinking about what could go wrong, what we value, and how we should prepare. This competition is an opportunity to think seriously about these questions and contribute your own perspectives.',
		'You don’t need to be a researcher to think carefully about these questions. Whether you’ve participated in an AI Safety Fundamentals Fellowship or are coming from an entirely different field, this contest is a chance to take one question you care about, read what others have said, and work out your own view.'
	],

	// The four essay prompts. `body` paragraphs may contain inline links.
	prompts: [
		{
			title: 'Preparing for the intelligence explosion',
			body: [
				'AI capabilities may soon grow far faster than our institutions, our technologies, and our own lives can adapt. How should we prepare? This could mean what society should be doing now, or what it means for your own choices and outlook.'
			]
		},
		{
			title: 'Trusting what we cannot verify',
			body: [
				'We increasingly rely on AI systems we don’t fully understand and can’t fully verify. How and where should we trust them: as a society, in our work, or in our own lives?'
			]
		},
		{
			title: 'AI constitutions',
			body: [
				'Pick one of the documents below. Where do you think it is wrong? Make the case using a concrete example.'
			],
			documents: [
				{ label: 'OpenAI Model Spec', url: 'https://model-spec.openai.com/' },
				{
					label: 'Anthropic: Claude’s Constitution',
					url: 'https://www.anthropic.com/constitution'
				},
				{
					label:
						'China’s national standard on generative AI safety (GB/T 45654–2025, CSET translation)',
					url: 'https://cset.georgetown.edu/publication/china-gen-ai-safety-standard-final/'
				}
			]
		},
		{
			title: 'The overlooked question',
			body: [
				'What is the most important AI safety problem nobody is working on? Or: what is the question about AI’s future you think about most, and rarely see addressed?'
			]
		}
	],

	// Submission requirements, shown as label and value rows.
	requirements: [
		{
			label: 'Eligibility',
			value:
				'Open to current undergraduate and graduate students in any field. Fall 2026 AISF fellows are especially encouraged to enter. Each person may submit one essay, written individually.'
		},
		{
			label: 'Length',
			value: 'At most 1,500 words, not counting the title, citations, and bibliography.'
		},
		{
			label: 'AI Policy',
			value:
				'Using AI tools to find sources or check spelling is fine, but the core ideas, argument, and writing of your submission must be your own. Finalists may be asked about how they wrote their essay.'
		},
		{
			label: 'Format',
			value:
				'Submit a PDF through the submission form. Include a title and a list of the works you cite; any consistent citation style is fine.'
		}
	],

	// Prizes. `amount` is shown in the display face; keep the total in `intro.program` in sync.
	prizes: [
		{ place: 'First prize', amount: '$3,000' },
		{ place: 'Second prize', amount: '$2,000' },
		{ place: 'Third prize', amount: '$1,000' }
	],
	specialPrizes: [
		{
			title: 'Best Fall 2026 AISF entry',
			amount: '$500',
			text: 'For the strongest essay by a fellow in MAIA’s Fall 2026 AI Safety Fundamentals program.'
		},
		{
			title: 'Most original perspective',
			amount: '$500',
			text: 'For the essay that approaches its question from the most distinctive angle.'
		},
		{
			title: 'Honorable mentions',
			amount: '$500 each',
			text: 'For other essays the judges want to recognize.'
		}
	],
	prizesNote:
		'Special prizes and honorable mentions can be awarded in addition to the top prizes. With the authors’ permission, we hope to publish the winning essays and encourage their authors to share them.',

	// Judging criteria: a title and one guiding question each.
	judgingIntro:
		'Submissions will be evaluated by a panel of MIT faculty, MAIA leadership, and researchers from the Cambridge Boston Alignment Initiative (CBAI) on:',
	criteria: [
		{
			title: 'Clarity & Specificity',
			question: 'Does the essay make a clear claim and support it with concrete examples?'
		},
		{
			title: 'Quality of Reasoning',
			question: 'Do the arguments hold up, and does the essay take objections seriously?'
		},
		{
			title: 'Originality',
			question: 'Does the essay bring a personal, creative perspective rather than a summary?'
		},
		{
			title: 'Engagement with the Prompt',
			question: 'Does the essay answer the question it chose, in conversation with existing work?'
		}
	],

	// Optional workshop and starting points for reading.
	workshop:
		'Before the deadline, we will host an optional AI safety writing session at the MAIA office: half a talk from someone who writes about AI safety, half a workshop on your own draft. Come with an idea, an outline, or nothing at all.',
	readingsIntro:
		'We encourage participants to engage with the AI safety literature: build on an existing work, apply it to a new case, or argue against it. Below are a few starting points, not a required list.',
	readings: [
		{
			title: 'Preparing for the Intelligence Explosion',
			author: 'William MacAskill and Fin Moorhouse (Forethought, 2025)',
			url: 'https://www.forethought.org/research/preparing-for-the-intelligence-explosion'
		},
		{
			title: 'Gradual Disempowerment',
			author: 'Jan Kulveit, Raymond Douglas, et al. (2025)',
			url: 'https://gradual-disempowerment.ai/'
		},
		{
			title: 'AI 2027',
			author: 'Daniel Kokotajlo, Scott Alexander, et al. (2025)',
			url: 'https://ai-2027.com/'
		},
		{
			title: 'Alignment Faking in Large Language Models',
			author: 'Ryan Greenblatt et al. (Anthropic and Redwood Research, 2024)',
			url: 'https://www.anthropic.com/research/alignment-faking'
		},
		{
			title: 'AI Control: Improving Safety Despite Intentional Subversion',
			author: 'Ryan Greenblatt, Buck Shlegeris, et al. (2023)',
			url: 'https://arxiv.org/abs/2312.06942'
		},
		{
			title: 'Concrete Problems in AI Safety',
			author: 'Dario Amodei, Chris Olah, et al. (2016)',
			url: 'https://arxiv.org/abs/1606.06565'
		}
	],
	readingsMore:
		'The [MAIA AISF curriculum](/aisf/) collects many more, organized by topic, and the [AI Alignment Forum](https://www.alignmentforum.org/) and [LessWrong](https://www.lesswrong.com/) are good places to see current debates.',

	faq: [
		{
			q: 'I don’t study AI. Can I still enter?',
			a: 'Yes. The contest is open to students in every field, and your essay can draw on whatever you study or know best.'
		},
		{
			q: 'Can I write with a partner?',
			a: 'No. Essays must be written individually, though you are welcome to discuss your ideas with others, including at the writing workshop.'
		},
		{
			q: 'Can I submit something I wrote for a class?',
			a: 'Yes, if it is your own work, meets the requirements, and you are allowed to share it. Please revise it for the prompt you choose.'
		},
		{
			q: 'Who owns my essay?',
			a: 'You do. If you win, we will ask your permission before publishing your essay.'
		}
	],

	contactEmail: 'peytonli@mit.edu'
} as const;
