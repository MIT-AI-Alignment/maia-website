import organizerPhotos from './organizerPhotos2026.json';
// Define the Person type with all possible fields
export type Person = {
	id: string; // Unique identifier (kebab-case of name)
	name: string; // Full name
	position?: string; // Current position/role
	imageUrl: string; // Profile picture URL

	// Contact information
	email?: string; // Primary email
	mitEmail?: string; // MIT email if applicable
	workEmail?: string; // Work email
	spamEmail?: string; // Spam email

	// Social media and professional profiles
	github?: string; // GitHub username or URL
	gitlab?: string; // GitLab username or URL
	linkedin?: string; // LinkedIn URL
	personalPage?: string; // Personal website URL
	twitter?: string; // Twitter/X handle or URL
	facebook?: string; // Facebook URL
	instagram?: string; // Instagram URL
	medium?: string; // Medium URL or handle

	// Messaging platforms
	slack?: string; // Slack email or handle
	discord?: string; // Discord handle
	whatsapp?: string; // WhatsApp phone number
	imessage?: string; // iMessage phone number or email

	// Scheduling / booking
	calendly?: string; // cal.com or calendly.com booking link
	isHomepageContact?: boolean;

	// Academic profiles
	googleScholar?: string; // Google Scholar profile
	orcid?: string; // ORCID identifier
	arxiv?: string; // arXiv identifier
	openreview?: string; // OpenReview profile

	// Other information
	phoneNumber?: string; // Phone number
	location?: string; // Location
	bio?: string; // Short biography

	// Contact preferences
	contactPreferences?: Record<string, string>; // Platform -> preference description

	// Project information
	projects?: string[]; // List of project IDs the person is involved with
	projectRoles?: Record<string, string>; // Project-specific roles (projectId -> role)
	projectOrder?: Record<string, number>; // Order in which to display person in project (projectId -> order)

	// Status information
	isActive?: boolean; // Whether the person is currently active
	isAdvisor?: boolean; // Whether the person is an advisor
	isExec?: boolean; // Whether the person is an executive
	isOrg?: boolean; // Whether the person is an organizer
	execOrder?: number; // Order in which to display person on the executive board
	orgOrder?: number; // Order in which to display person in the organizers list
	joinDate?: string; // When they joined MAIA (YYYY-MM format)
};

function initialsAvatar(initials: string): string {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="8" fill="#e5e7eb"/><text x="48" y="50" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-size="32" fill="#4b5563">${initials}</text></svg>`;
	return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// Main people database
export const PEOPLE: Record<string, Person> = {
	// Executives
	'roman-ross': {
		id: 'roman-ross',
		name: 'Roman Ross',
		email: 'roman.alex.ross@gmail.com',
		position: 'Exec Board Member',
		imageUrl: '/images/people/roman-ross-fall-2026.jpg',
		isExec: true,
		isOrg: false,
		isActive: true,
		execOrder: 3,
		linkedin: 'https://www.linkedin.com/in/roman-ross/',
		calendly: 'https://cal.com/roman-ross',
	},

	'jason-chin': {
		id: 'jason-chin',
		name: 'Jason Chin',
		email: 'jasonchin098@gmail.com',
		calendly: 'https://savvycal.com/jasonchin098/intro-chat-with-jason-maia',
		position: 'Exec Board Member',
		imageUrl: '/images/people/jason-chin-fall-2026.jpg',
		isExec: true,
		isOrg: false,
		isActive: true,
		execOrder: 4,
		linkedin: 'https://www.linkedin.com/in/jasonchin9/',
		personalPage: 'https://jasonchin.dev',
	},

	'ionel-chiosa': {
		id: 'ionel-chiosa',
		name: 'Ionel Chiosa',
		position: 'Exec Board Member',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U07A579UA5D-0d8bc847926d-512',
		mitEmail: 'ichiosa@mit.edu',
		linkedin: 'https://www.linkedin.com/in/ionelchiosa/',
		calendly: 'https://cal.com/ionel-chiosa',
		isExec: true,
		isActive: true,
		execOrder: 5,
	},


	'anna-krolik': {
		id: 'anna-krolik',
		name: 'Anna Krolik',
		position: 'Director',
		imageUrl: '/images/people/anna.png',
		mitEmail: 'akrolik@mit.edu',
		linkedin: 'https://www.linkedin.com/in/anna-krolik/',
		calendly: 'https://cal.com/akrolik',
		isExec: true,
		isOrg: false,
		isActive: true,
		execOrder: 1,
	},

	'nixon-hanna': {
		id: 'nixon-hanna',
		name: 'Nixon Hanna',
		position: '',
		imageUrl: '/images/people/nixon-hanna-fall-2026.png',
		mitEmail: 'noxin@mit.edu',
		linkedin: 'https://www.linkedin.com/in/nixon-hanna/',
		personalPage: 'https://nixonhanna.com',
		isExec: false,
		isOrg: true,
		isActive: true,
	},


	// ORGANIZERS 
	'suraj-reddy': {
		id: 'suraj-reddy',
		name: 'Suraj Reddy',
		imageUrl: '/images/people/suraj-reddy-fall-2026.png',
		linkedin: 'https://www.linkedin.com/in/smrdy/',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'surajrdy@mit.edu',
	},

	'sam-warman': {
		id: 'sam-warman',
		name: 'Sam Warman',
		imageUrl: '/images/people/sam-warman-fall-2026.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		linkedin: 'https://www.linkedin.com/in/sam-warman-843964257/',
		mitEmail: 'swarman@mit.edu',
	},

	'adeeb-alshehry': {
		id: 'adeeb-alshehry',
		name: 'Adeeb Alshehry',
		imageUrl: '/images/people/adeeb-alshehry.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'alshehry@mit.edu',
		linkedin: 'https://www.linkedin.com/in/alshehry',
	},

	'amita-shukla': {
		id: 'amita-shukla',
		name: 'Amita Shukla',
		imageUrl: initialsAvatar('AS'),
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'ajshukla@mit.edu',
		linkedin: 'https://www.linkedin.com/in/amita-shukla',
	},

	'anango-prabhat': {
		id: 'anango-prabhat',
		name: 'Anango Prabhat',
		imageUrl: '/images/people/anango-prabhat-fall-2026.png',
		isExec: false,
		isOrg: true,
		isActive: true,
		linkedin: 'https://www.linkedin.com/in/anango-prabhat-28506a361/',
		mitEmail: 'anango@mit.edu',
	},

	'anlan-xu': {
		id: 'anlan-xu',
		name: 'AnLan Xu',
		imageUrl: '/images/people/anlan-xu-fall-2026.png',
		isExec: false,
		isOrg: true,
		isActive: true,
		linkedin: 'https://www.linkedin.com/in/anlan-xu-1658922b6/',
		mitEmail: 'anlanxu@mit.edu',
	},

	'april-sun': {
		id: 'april-sun',
		name: 'April Sun',
		position: 'Exec Board Member',
		imageUrl: '/images/people/april-sun-fall-2026.jpg',
		isExec: true,
		isOrg: false,
		isActive: true,
		execOrder: 7,
		mitEmail: 'aprilsun@mit.edu',
		linkedin: 'https://www.linkedin.com/in/april-sun-67b89b279/',
	},

	'francisco-pernice': {
		id: 'francisco-pernice',
		name: 'Francisco Pernice',
		imageUrl: '/images/people/francisco-pernice.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'fpernice@mit.edu',
	},

	'isabella-wu': {
		id: 'isabella-wu',
		name: 'Isabella Wu',
		imageUrl: initialsAvatar('IW'),
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'isawu888@mit.edu',
		linkedin: 'https://www.linkedin.com/in/isabella-wu-356982279',
	},


	'jer-ren-wong': {
		id: 'jer-ren-wong',
		name: 'Jer Ren Wong',
		imageUrl: '/images/people/jer-ren-wong.png',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'jrwong@mit.edu',
		linkedin: 'https://www.linkedin.com/in/jerrenwong',
	},

	'leon-chen': {
		id: 'leon-chen',
		name: 'Leon Chen',
		imageUrl: '/images/people/leon-chen.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'leoncgy@mit.edu',
		linkedin: 'https://www.linkedin.com/in/guangyuan-leon-chen',
	},

	'linda-xue': {
		id: 'linda-xue',
		name: 'Linda Xue',
		imageUrl: '/images/people/linda-xue-fall-2026.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'lexue28@mit.edu',
		linkedin: 'https://www.linkedin.com/in/linda-xue-24b6a1265/',
	},

	'melat-ghebreselassie': {
		id: 'melat-ghebreselassie',
		name: 'Melat Ghebreselassie',
		imageUrl: '/images/people/melat-ghebreselassie-fall-2026.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		linkedin: 'https://www.linkedin.com/in/melatg/',
		mitEmail: 'melatg@mit.edu',
	},

	'melissa-li': {
		id: 'melissa-li',
		name: 'Melissa Li',
		imageUrl: '/images/people/melissa-li-fall-2026.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'li_me@mit.edu',
		linkedin: 'https://www.linkedin.com/in/melissa-li-16271b272',
	},

	'michelle-gao': {
		id: 'michelle-gao',
		name: 'Michelle Gao',
		imageUrl: initialsAvatar('MG'),
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'mgao7@mit.edu',
		linkedin: 'https://www.linkedin.com/in/michelle-gao-6aa8a2262',
	},

	'paulius-aleknavicius': {
		id: 'paulius-aleknavicius',
		name: 'Paulius Aleknavicius',
		imageUrl: '/images/people/paulius-aleknavicius.jpg',
		mitEmail: 'paulius@mit.edu',
		linkedin: 'https://www.linkedin.com/in/paulius-aleknavicius-a14904291/',
		isExec: false,
		isOrg: true,
		isActive: true,
	},

	'ray-zhang': {
		id: 'ray-zhang',
		name: 'Ray Zhang',
		imageUrl: '/images/people/ray-zhang-fall-2026.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'rayzhang@mit.edu',
		linkedin: 'https://www.linkedin.com/in/ray-y-zhang',
	},

	'thanush-patlolla': {
		id: 'thanush-patlolla',
		name: 'Thanush Patlolla',
		imageUrl: '/images/people/thanush-patlolla-fall-2026.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		linkedin: 'https://www.linkedin.com/in/thanush-patlolla/',
		mitEmail: 'thanush@mit.edu',
	},

	'weian-xie': {
		id: 'weian-xie',
		name: 'Weian Xie (Andrew)',
		imageUrl: '/images/people/weian-xie-fall-2026.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'weianxie@mit.edu',
		linkedin: 'https://www.linkedin.com/in/weian-andrew-xie-7583392b6/',
	},

	'david-turturean': {
		id: 'david-turturean',
		name: 'David Turturean',
		position: '',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U07QX294TRR-12923a51bae9-192',

		// Contact information
		// mitEmail: 'davidct@mit.edu',
		isExec: false,
		isActive: true,
		isOrg: false,
		projects: ['phone-line-attacks'],
		projectRoles: {
			'phone-line-attacks': 'Phone-line Attacks - Lead'
		},
		projectOrder: {
			'phone-line-attacks': 1 // First in the phone-line attacks project
		}
	},

	'atticus-wang': {
		id: 'atticus-wang',
		name: 'Atticus Wang',
		position: '',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U05TF6CE28K-gcaa68241fce-512',
		isExec: false,
		isOrg: false,
		isActive: true,
	},

	'david-zhang': {
		id: 'david-zhang',
		name: 'David Zhang',
		position: 'Exec Board Member',
		imageUrl: '/images/people/david-zhang-fall-2026.jpg',
		isExec: true,
		isOrg: false,
		isActive: true,
		execOrder: 8,
		mitEmail: 'djzhang@mit.edu',
	},

	'anooshka-pendyal': {
		id: 'anooshka-pendyal',
		name: 'Anooshka Pendyal',
		position: '',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U08ETD9HPAP-37443c44c576-512',
		mitEmail: 'anpen118@mit.edu',
		linkedin: 'https://www.linkedin.com/in/anooshka-pendyal',
		isExec: false,
		isOrg: false,
		isActive: true,
	},


	'angela-ho': {
		id: 'angela-ho',
		name: 'Angela Ho',
		position: '',
		imageUrl: '/images/people/angela-ho-fall-2026.jpg',
		mitEmail: 'angela_h@mit.edu',
		linkedin: 'https://www.linkedin.com/in/angela-ho-4289992b2',
		isExec: false,
		isOrg: true,
		isActive: true,
	},

	'emily-yu': {
		id: 'emily-yu',
		name: 'Emily Yu',
		position: '',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U09V27LGPJ5-ecfcf8190bfa-512',
		mitEmail: 'emily_yu@mit.edu',
		linkedin: 'https://www.linkedin.com/in/emily-yu-398249278/',
		isExec: false,
		isOrg: true,
		isActive: true,
	},

	'talha-ashraf': {
		id: 'talha-ashraf',
		name: 'Talha Ashraf',
		position: '',
		imageUrl: '/images/people/talha-ashraf-fall-2026.jpg',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'talha05@mit.edu',
		linkedin: 'https://pk.linkedin.com/in/talha-ashraf-885b7a270',
	},

	'daniel-wu': {
		id: 'daniel-wu',
		name: 'Daniel Wu',
		position: '',
		imageUrl: '/images/people/daniel-wu-fall-2026.jpg',
		mitEmail: 'ddwu@mit.edu',
		calendly: 'https://cal.com/daniel-wu-qnhszk/30min',
		linkedin: 'https://www.linkedin.com/in/daniel-wu-925445324/',
		isExec: false,
		isOrg: true,
		isActive: true,
	},

	'nikhil-vemuri': {
		id: 'nikhil-vemuri',
		name: 'Nikhil Vemuri',
		position: '',
		imageUrl: '/images/people/nikhil.jpeg',
		linkedin: 'https://www.linkedin.com/in/nikhil-vemuri-',
		mitEmail: 'nvemuri@mit.edu',
		isExec: false,
		isOrg: true,
		isActive: true,
		orgOrder: 1,
	},

	'zsofia-keresztely': {
		id: 'zsofia-keresztely',
		name: 'Zsófia Keresztély',
		position: '',
		imageUrl: '/images/people/zsofia.jpeg',
		isExec: false,
		isOrg: false,
		isActive: true,
	},

	'elliott-slaughter': {
		id: 'elliott-slaughter',
		name: 'Elliott Slaughter',
		position: '',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U09ULGG720N-b291471f94d6-512',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'erslaugh@mit.edu',
		linkedin: 'https://www.linkedin.com/in/erslaugh',
	},

	'jurgis-kemeklis': {
		id: 'jurgis-kemeklis',
		name: 'Jurgis Kemeklis',
		position: 'Exec Board Member',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U09FX8P4TF0-ba6bbeca07d6-512',
		mitEmail: 'kemeklis@mit.edu',
		calendly: 'https://cal.com/jurgis/30min',
		linkedin: 'https://www.linkedin.com/in/jurgis-kemeklis-739b73236/',
		isExec: true,
		isOrg: false,
		isActive: true,
		execOrder: 2,
	},

	'ionut-gabriel-stan': {
		id: 'ionut-gabriel-stan',
		name: 'Ionut Stan',
		position: 'Exec Board Member',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U09HZL7LYGN-757fb16f89da-512',
		mitEmail: 'igstan@mit.edu',
		calendly: 'https://calendly.com/noponupu/30min',
		linkedin: 'https://www.linkedin.com/in/stan-ionut-gabriel-3a8aa71a5/',
		isExec: true,
		isOrg: false,
		isActive: true,
		execOrder: 6,
	},

	'reshma-kosaraju': {
		id: 'reshma-kosaraju',
		name: 'Reshma Kosaraju',
		position: '',
		imageUrl: '/images/people/reshma.jpeg',
		isExec: false,
		isOrg: false,
		isActive: true,
	},

	'neha-muramalla': {
		id: 'neha-muramalla',
		name: 'Neha Muramalla',
		position: '',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U08F5JNU22V-0b2283c2aaf6-512',
		isExec: false,
		isOrg: true,
		isActive: true,
		mitEmail: 'neham@mit.edu',
		linkedin: 'https://www.linkedin.com/in/nehamuramalla',
	},

	// ADVISORS
	'max-tegmark': {
		id: 'max-tegmark',
		name: 'Professor Max Tegmark',
		position: 'Faculty Advisor',
		imageUrl:
			'https://www.vbqspeakers.com/wp-content/uploads/2022/10/Max-Tegmark-Keynote-Speaker.jpg',
		personalPage: 'https://space.mit.edu/home/tegmark/',
		isAdvisor: true,
		isActive: true
	},


	// PAST EXECS/ ORGANIZERS
	'eleni-shor': {
		id: 'eleni-shor',
		name: 'Eleni Shor',
		position: 'Student Advisor',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U040KLXL7NK-88e0aed77925-192',
		// email: 'eleni.shor@proton.me',
		isExec: false,
		isActive: false,
		isAdvisor: false
	},

	'asher-parker-sartori': {
		id: 'asher-parker-sartori',
		name: 'Asher Parker Sartori',
		position: 'Student Advisor',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U05Q6J86544-7e9e371eb5f6-512',
		// mitEmail: 'aparkersartori@gmail.com',
		isAdvisor: false,
		isActive: true
	},

	'daria-ivanova': {
		id: 'daria-ivanova',
		name: 'Daria Ivanova',
		position: 'Deputy Director',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U07P4HG9HHD-a4c9c78c57f2-512',
		// mitEmail: 'divanova@mit.edu',
		isExec: false,
		isActive: true
	},

	'sam-prieto-lima': {
		id: 'sam-prieto-lima',
		name: 'Samuel Prieto Lima',
		position: 'Academic Coordinator',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U063WMLHLNT-481134342f1c-512',
		isExec: false,
		isActive: true,
	},

	'kaivu-hariharan': {
		id: 'kaivu-hariharan',
		name: 'Kaivu Hariharan',
		position: '',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U040TKYD3QE-dbf946acd13c-512',
		// mitEmail: 'kaivu@mit.edu',
		isExec: false,
		isActive: true
	},

	// 'emre-yavuz': {
	// 	id: 'emre-yavuz',
	// 	name: 'Emre Yavuz',
	// 	position: 'Operations Director; Workshops and Socials Co-Lead',
	// 	imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U07SY97CP6V-bb515f01bed7-192',
	// 	email: 'y.emreyavuz@outlook.com.tr',
	// 	isExec: true,
	// 	isActive: true
	// },

	'duru-ozer': {
		id: 'duru-ozer',
		name: 'Duru Ozer',
		position: 'AI Safety Fundamentals Co-Lead; Workshops Co-Lead',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U07PXQ78WQZ-4273ee2db04d-192',
		mitEmail: 'duru@mit.edu',
		isExec: false,
		isActive: true
	},

	'gatlen-culp': {
		id: 'gatlen-culp',
		name: 'Gatlen Culp',
		position: 'Board Member',
		imageUrl: '/images/people/gatlen-culp.png',

		// Contact information
		email: 'GatlenCulp@gmail.com',
		mitEmail: 'gculp@mit.edu',

		// Social media and professional profiles
		github: 'https://github.com/GatlenCulp',
		gitlab: 'https://gitlab.com/GatlenCulp',
		linkedin: 'https://www.linkedin.com/in/gatlen-culp/',
		personalPage: 'https://gatlen.notion.site',
		instagram: 'https://www.instagram.com/gatl0n/',
		medium: '@gatlenculp',

		// Messaging platforms
		slack: 'GatlenCulp@gmail.com',

		// Academic profiles
		googleScholar: 'https://scholar.google.com/citations?user=_rnqEboAAAAJ&hl=en',
		orcid: 'https://orcid.org/0000-0001-5704-6251',
		arxiv: 'GatlenCulp',
		openreview: 'https://openreview.net/profile?id=~Gatlen_Culp1',

		// Display preferences
		contactPreferences: {
			showAllSocials: 'false',
			showAllContacts: 'false'
		},

		// Project information
		isExec: false,
		isActive: true,
		projects: ['phone-line-attacks'],
		projectRoles: {
			'phone-line-attacks': 'Phone-line Attacks'
		},
		projectOrder: {
			'phone-line-attacks': 2 // Second in the phone-line attacks project
		}
	},

	'jen-ben-arye': {
		id: 'jen-ben-arye',
		name: 'Jen Ben Arye',
		position: '',
		// mitEmail: 'jen_ben@mit.edu',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U07R37ZFM9S-bcc7a7d4a31c-192',
		isExec: false,
		isActive: true
	},

	'tara-rezaei-kheirkhah': {
		id: 'tara-rezaei-kheirkhah',
		name: 'Tara Rezaei Kheirkhah',
		position: '',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U0524UVD1J4-b15bb5cabe16-192',
		// mitEmail: 'tarark@mit.edu',
		isExec: false,
		isActive: true
	},

	// CAIP Exhibition Team Members
	'alek-westover': {
		id: 'alek-westover',
		name: 'Alek Westover',
		position: 'Strategic Deception - Lead',
		imageUrl: '/images/people/alek-westover.jpg',

		// Contact information
		// mitEmail: 'alekw@mit.edu',

		isActive: true,
		projects: ['strategic-deception'],
		projectRoles: {
			'strategic-deception': 'Strategic Deception - Lead'
		},
		projectOrder: {
			'strategic-deception': 1 // First in the strategic deception project
		}
	},
	'alice-blair': {
		id: 'alice-blair',
		name: 'Alice Blair',
		position: 'Strategic Deception',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U06LUEP04FN-c59b408a7d62-512',

		isActive: true,
		projects: ['strategic-deception'],
		projectRoles: {
			'strategic-deception': 'Strategic Deception'
		},
		projectOrder: {
			'strategic-deception': 2 // Second in the strategic deception project
		}
	},
	'riya-tyagi': {
		id: 'riya-tyagi',
		name: 'Riya Tyagi',
		position: 'Board Member',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U07QK7455PB-4d530d106a81-512',
		isExec: false,
		isActive: true,
	},
	'sebastian-prasanna': {
		id: 'sebastian-prasanna',
		name: 'Sebastian Prasanna',
		position: 'Board Member',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U083B4BFX5H-ab118c5ba1b8-512',
		linkedin: 'https://www.linkedin.com/in/sebastian-prasanna-6b3910301/',
		isExec: false,
		isActive: true,
	},

	'brianna-adewinmbi': {
		id: 'brianna-adewinmbi',
		name: 'Brianna Adewinmbi',
		position: 'Board Member',
		imageUrl: 'https://ca.slack-edge.com/T040KLU5EHM-U09FAM14ZFE-7d16a01e5baa-512',
		isExec: false,
		isActive: true,
	},
};

// Consented Fall 2026 submissions update existing profiles without replacing contact details.
for (const submitted of organizerPhotos) {
 const existing = Object.values(PEOPLE).find(person => person.name.toLowerCase() === submitted.name.toLowerCase());
 if (existing) existing.imageUrl = submitted.imageUrl;
 else PEOPLE[submitted.id] = { ...submitted, position: 'Organizer', isOrg: true, isActive: true };
}

// Keep the legacy fallback rank consistent across board, organizer, and project lists.
function compareDisplayOrder(a: number | undefined, b: number | undefined): number {
	return (a ?? 999) - (b ?? 999);
}

// Sorting uses fresh arrays, leaving the shared profile records in place.
export const getActiveExecs = () =>
	Object.values(PEOPLE)
		.filter((person) => person.isExec && person.isActive)
		.sort((a, b) => compareDisplayOrder(a.execOrder, b.execOrder));

export const getInactiveExecs = () =>
	Object.values(PEOPLE).filter((person) => person.isExec && !person.isActive);

export const getAdvisors = () => Object.values(PEOPLE).filter((person) => person.isAdvisor);

export const getOrganizers = () =>
	Object.values(PEOPLE)
		.filter((person) => person.isOrg && person.isActive)
		.sort((a, b) => compareDisplayOrder(a.orgOrder, b.orgOrder));

export const getPeopleByProject = (projectId: string) =>
	Object.values(PEOPLE).filter((person) => person.projects?.includes(projectId));

// Active executives and designated organizers with contact details appear on the homepage.
export const getBookablePeople = () =>
	Object.values(PEOPLE)
		.filter((person) => person.isActive && (person.isExec || person.isHomepageContact) && !!(person.calendly || person.mitEmail || person.email))
		.sort((a, b) => compareDisplayOrder(a.execOrder, b.execOrder) || a.name.localeCompare(b.name));

// For backward compatibility with existing code
export const ACTIVE_EXECS = getActiveExecs();
export const TEMP_LEAVE_EXECS = getInactiveExecs();

// Helper function to get a person's role in a specific project
export function getPersonProjectRole(person: Person, projectId: string): string | undefined {
	return person.projectRoles?.[projectId];
}

// Helper function to get a person's contact preference for a platform
export function getContactPreference(person: Person, platform: string): string | undefined {
	return person.contactPreferences?.[platform];
}

// Helper function to get people by project and sort them by their project order
export function getSortedPeopleByProject(projectId: string): Person[] {
	const people = getPeopleByProject(projectId);

	return people.sort((a, b) =>
		compareDisplayOrder(a.projectOrder?.[projectId], b.projectOrder?.[projectId])
	);
}
