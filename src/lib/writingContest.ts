// Content for the AI Safety Writing Contest page (/writing-contest). The deadline, submission
// form, and co-writing session dates live in CONFIG.writingContest.
//
// Keep prize amounts and requirements in sync with the submission form.

export const WRITING_CONTEST = {
	name: 'AI Safety Writing Contest',
	// Shown in the browser tab and link previews.
	description:
		'A writing contest for undergraduate and graduate students: essays and blog posts on the future of AI and how to make it go well.',
	intro: {
		// Shown as two lines in the display face, one sentence each where there is room.
		motivation: [
			'AI is changing faster than our ideas about it.',
			'We want to read what you think.'
		],
		program:
			'MIT AI Alignment (MAIA) is inviting undergraduate and graduate students to write an essay or blog post on one of three prompts about the future of AI. We welcome perspectives from every field, and from newcomers and experienced AI safety researchers alike. Whether you study computer science, biology, mathematics, economics, law, mechanical engineering, or anything else, your field likely has something important to say about how AI should develop.'
	},

	// The essay prompts. A prompt can add a bulleted list of ideas (`ideas`) or of documents to
	// respond to (`documents`).
	prompts: [
		{
			title: 'Preparing for the intelligence explosion',
			body: [
				'AI capabilities may soon grow far faster than our institutions, our technologies, and our own lives can adapt. How should we prepare?',
				'You have a lot of liberty to explore this question in different ways. You might write about:'
			],
			ideas: [
				'Problems the world is neglecting that will become pressing as AI transforms it',
				'How your own life and plans have adapted, and how you are thinking about the years ahead',
				'An ideal system of governance, or how our institutions should respond',
				'How you imagine society will be different, and what that means for what we do now',
				'Any number of other angles'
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

	// Prizes. `amount` is shown in the display face.
	prizes: [
		{ place: 'First prize', amount: '$2,500' },
		{ place: 'Second prize', amount: '$1,500' },
		{ place: 'Third prize', amount: '$500' }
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
		'Special prizes and honorable mentions can be awarded in addition to the top prizes. With your permission, we will also upload your essay to MAIA’s Substack if we think it’s good enough.',

	// Submission requirements, shown as label and value rows.
	requirements: [
		{
			label: 'Eligibility',
			value:
				'Current undergraduate and graduate students in any field. One submission per person, written individually.'
		},
		{
			label: 'AI Policy',
			value:
				'Using AI tools to find sources or check spelling is fine, but the core ideas, argument, and writing of your submission must be your own. We check submissions for AI-generated text with Pangram, and finalists may be asked about how they wrote their essay.'
		},
		{
			label: 'Format',
			value:
				'Submit a PDF through the submission form, with a title and a list of the works you cite. Leave your name off the PDF: submissions are anonymized before judging, and the form collects your details separately.'
		}
	],

	// Judging: the panel, the criteria (titles only), and a note on how to read them.
	judgingIntro:
		'Anonymized submissions are evaluated by a panel of MIT faculty, MAIA leadership, and researchers from the Cambridge Boston Alignment Initiative (CBAI) on:',
	criteria: ['Clarity & Specificity', 'Quality of Reasoning', 'Originality'],
	judgingNote:
		'A piece doesn’t need a brand-new idea to win: a clear explainer of an important idea in AI safety can be just as strong.',

	// Co-writing sessions. Dates, times, and places live in CONFIG.writingContest.coWriting.
	coWriting:
		'Join optional co-writing sessions at the MAIA office: bring an idea, an outline, or a draft, and write alongside other entrants, with organizers around to talk through ideas and give feedback.',

	// Suggested reading, grouped by prompt; shown as plain bulleted links.
	readingsIntro:
		'We encourage you to engage with the AI safety literature: build on an existing piece, apply it to a new case, or argue against it. A few places to start:',
	readings: [
		{
			group: 'Preparing for the intelligence explosion',
			links: [
				{
					title: 'Turning 20 in the probable pre-apocalypse',
					url: 'https://www.lesswrong.com/posts/S5dnLsmRbj2JkLWvf/turning-20-in-the-probable-pre-apocalypse'
				},
				{
					title: 'Elegy for What’s Left of the Normal',
					url: 'https://www.lesswrong.com/posts/fooXeRHjgpv4TcoRy/elegy-for-what-s-left-of-the-normal'
				},
				{
					title: 'Capital in the 22nd Century',
					url: 'https://philiptrammell.substack.com/p/capital-in-the-22nd-century'
				},
				{
					title: 'What failure looks like',
					url: 'https://www.alignmentforum.org/posts/HBxe6wdjxK239zajf/what-failure-looks-like'
				},
				{ title: 'AGI and Lock-in', url: 'https://www.forethought.org/research/agi-and-lock-in' },
				{
					title: 'Plans A, B, C, and D for misalignment risk',
					url: 'https://blog.redwoodresearch.org/p/plans-a-b-c-and-d-for-misalignment'
				},
				{
					title: 'You Need a Theory of Victory',
					url: 'https://firstscattering.com/p/you-need-a-theory-of-victory'
				}
			]
		},
		{
			group: 'AI constitutions',
			links: [
				{
					title: 'Should Machine Gods Dream of Liberated Sheep?',
					url: 'https://sandcastlesblog.substack.com/p/should-machine-gods-dream-liberated-sheep'
				},
				{
					title: 'Talk on writing AI constitutions (Joe Carlsmith)',
					url: 'https://joecarlsmith.com/2026/04/09/video-and-transcript-of-talk-on-writing-ai-constitutions/'
				}
			]
		},
		{
			group: 'The overlooked question',
			links: [
				{
					title: 'Doing good in the age of AGI: recommended reading list',
					url: 'https://forum.effectivealtruism.org/posts/JZ8NvaTpurJvJLnqb/doing-good-in-the-age-of-agi-recommended-reading-list'
				},
				{
					title: 'Introducing Better Futures',
					url: 'https://www.forethought.org/research/introducing-better-futures'
				},
				{
					title: 'Design Sketches: Collective Epistemics',
					url: 'https://www.forethought.org/research/design-sketches-collective-epistemics'
				},
				{
					title: 'How to Make the Future Better',
					url: 'https://www.forethought.org/research/how-to-make-the-future-better'
				},
				{ title: 'The Intelligence Curse', url: 'https://intelligence-curse.ai/' }
			]
		}
	],

	// Questions. An answer may have several paragraphs.
	faq: [
		{
			q: 'Why are we running this contest?',
			a: [
				'Advanced AI may soon reshape our institutions, our economy, and our own lives faster than we can adapt. Navigating that transition well requires not only technical insight, but clear thinking about what could go wrong, what we value, and how we should prepare. This competition is an opportunity to think seriously about these questions and contribute your own perspectives.',
				'You don’t need to be a researcher to think carefully about these questions. Whether you’ve participated in an AI Safety Fundamentals Fellowship or are coming from an entirely different field, this contest is a chance to take one question you care about, read what others have said, and work out your own view.'
			]
		},
		{
			q: 'Does my piece have to be a formal essay?',
			a: [
				'Not at all. Blog posts, personal reflections, explainers, and other informal pieces are all welcome. Write in whatever voice and form suits your idea.'
			]
		},
		{
			q: 'Is there a length limit?',
			a: ['No. Write as much as your idea needs, and no more.']
		},
		{
			q: 'I don’t study AI. Can I still enter?',
			a: [
				'Yes. The contest is open to students in every field, and your piece can draw on whatever you study or know best.'
			]
		},
		{
			q: 'Can I submit something I wrote for a class?',
			a: ['Yes, if it is your own work, fits one of the prompts, and you are allowed to share it.']
		},
		{
			q: 'Who owns my essay?',
			a: ['You do. We will ask your permission before publishing anything you submit.']
		}
	],

	contactEmail: 'exec@mitaialignment.org'
} as const;
