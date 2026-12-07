// Use this to make high-level changes to the website in one place.
export const CONFIG = {
    banner: {
        visible: true,
        text: "Events, programs, and opportunities from MAIA.",
        link: "https://airtable.com/app3u6UqyNPuDm3bn/pagGaVOc5VOJO8pIF/form",
        ctaText: "Join mailing list"
    },
    // Modal shown the first time someone opens one of `showOnPaths` (or any page, if that list is
    // empty). Dismissal is remembered per `remember`: "device" = once ever in that browser
    // (localStorage), "session" = once per browser tab session. The key includes `href`, so
    // pointing it at a new campaign shows it again to people who dismissed the old one.
    // Never shown on the page `href` points to when that is an internal path.
    popup: {
        visible: false,
        showOnPaths: ["/"],
        remember: "device",
        icon: "fa-solid fa-graduation-cap",
        title: "AISF applications are closed",
        text: "Register your interest in AISF for Spring 2027.",
        ctaText: "Register interest",
        dismissText: "Maybe later",
        href: "https://airtable.com/app3u6UqyNPuDm3bn/pagGaVOc5VOJO8pIF/form"
    },
    orientation: {
        // Linked from the /orientation26 QR short link, the banner, and the Orientation 2026 page.
        interestFormLink: "https://airtable.com/app3u6UqyNPuDm3bn/pagGaVOc5VOJO8pIF/form",
        // The printed banner + foam-board QR codes encode the bare homepage URL (and MIT's http->https
        // redirect drops any path), so the homepage sends phone visitors that arrive with no referrer
        // (= QR scans) straight to the form, once per device. Set to "" to turn this off.
        homepageQrRedirectUntil: ""
    },
    // TODO: See if up to date.
    mailingListLink: "https://mailchi.mp/0b6484dd282e/public",
    membership: {
        applicationLink: "https://airtable.com/app3u6UqyNPuDm3bn/pag84Tv4M9yp4YGJp/form"
    },
    events: {
        // This is the public MAIA calendar, separate from the organizers' planning calendar.
        calendarIcalLink:
            "https://calendar.google.com/calendar/ical/e11a0576562133f0383f64cbca8dad84b0de285f16008b48eed6e80ea3d1f468%40group.calendar.google.com/public/basic.ics",
        calendarLink:
            "https://calendar.google.com/calendar/u/0?cid=ZTExYTA1NzY1NjIxMzNmMDM4M2Y2NGNiY2E4ZGFkODRiMGRlMjg1ZjE2MDA4YjQ4ZWVkNmU4MGVhM2QxZjQ2OEBncm91cC5jYWxlbmRhci5nb29nbGUuY29t"
    },
    aisf_ml: {
        // General MAIA interest form; visitors can note AISF Spring 2027 in the comments field.
        interestFormLink: "https://airtable.com/app3u6UqyNPuDm3bn/pagGaVOc5VOJO8pIF/form",
        visible: true,
        deadline: "Wednesday, September 23 at 11:59 PM Eastern Time",
        deadline_short: "September 23",
        applicationLink: "https://airtable.com/appl0nOt45L6eUfMu/pagJvamt09btxpfB3/form"
    },
    aisf_gov: {
        visible: true,
        deadline: "",
        deadline_short: "",
        applicationLink: ""
    },
    // Hermes Fellowship (/hermes page). Mentor profiles and copy live in src/lib/hermes.ts.
    hermes: {
        // Extended application deadline, displayed with the time on the Hermes page.
        deadlineDate: "Friday, October 9",
        deadlineTime: "11:59 PM ET",
        // After this moment show the closed notice and hide application buttons. Boston is on EDT (-04:00) until November 1.
        deadlineAt: "2026-10-09T23:59:00-04:00",
        // Leave empty to hide the Apply buttons until the form is ready.
        applicationLink: "https://airtable.com/app2QxPIfTjgZX8Ih/pagqFpIYrvzDCS8J6/form"
    },
    // Doing Good in the Age of AGI reading group (/doing-good page). Copy lives in the page file.
    doingGood: {
        // General MAIA interest form, shown while applications are closed.
        interestFormLink: "https://airtable.com/app3u6UqyNPuDm3bn/pagGaVOc5VOJO8pIF/form",
        syllabusLink: "https://docs.google.com/document/d/1WkOK42lTGx-til2rAZqH3caxaJ8MaT-FNtwryNrphXc/edit?tab=t.0"
    },
    // AI Safety Writing Contest (/writing-contest page). Prompts, prizes, and copy live in
    // src/lib/writingContest.ts.
    writingContest: {
        // Submission deadline (extended from December 13, 2026).
        deadlineDate: "Sunday, January 24",
        deadlineTime: "11:59 PM ET",
        // After this moment show the closed notice and hide the submit buttons. Use -05:00 for
        // Eastern Standard Time (November to March) and -04:00 for daylight time.
        deadlineAt: "2027-01-24T23:59:00-05:00",
        // Leave empty to hide the Submit buttons until the form is ready.
        submissionLink: "https://airtable.com/appUgSgiVhJcpiV8P/pagcfiwyj8p1uFVWG/form",
        // Co-writing sessions, shown on the page's calendar in date order. Check the organizers'
        // calendar for conflicts before adding one. `date` is YYYY-MM-DD; `rsvpLink` is optional.
        // Example: { date: "2026-12-05", time: "2–5 PM", location: "MAIA office", rsvpLink: "" }
        coWriting: [] as { date: string; time: string; location: string; rsvpLink?: string }[]
    },
} as const;
