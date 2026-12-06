/*
 * English site text.
 * Strings starting with "TODO:" are placeholders and must be replaced with real information.
 * The key structure must match in kk.js, ru.js and en.js (checked by tests/check.mjs).
 */
window.SITE_CONTENT = window.SITE_CONTENT || {};
window.SITE_CONTENT.en = {
  site: {
    name: "arman.zone",
    langName: "English"
  },
  ui: {
    skip: "Skip to content",
    langLabel: "Site language",
    navTitle: "navigation.exe",
    navLabel: "Main menu",
    ticker: "✦ welcome to my little corner of the web ✦ three languages: қазақша · русский · english ✦ handmade, no trackers ✦ thanks for stopping by ✦",
    tagline: "Arman's little corner of the web",
    updatesTitle: "updates",
    updates: [
      { date: "06.12.2026", text: "New design: sunset, Fuji, sakura and a torii gate" },
      { date: "06.12.2026", text: "Added subjects, projects and plans" },
      { date: "06.12.2026", text: "Site opened: 7 pages in three languages" }
    ],
    nowTitle: "now",
    now: [
      "listening to Eurobeat (thanks, Initial D)",
      "studying machine learning and cybersecurity",
      "planning Work and Travel in the USA"
    ],
    kanjiTitle: "kanji of the day",
    kanji: [
      { k: "星", reading: "hoshi", meaning: "star" },
      { k: "夢", reading: "yume", meaning: "dream (in Kazakh: “arman”)" },
      { k: "夜", reading: "yoru", meaning: "night" },
      { k: "音楽", reading: "ongaku", meaning: "music" },
      { k: "桜", reading: "sakura", meaning: "cherry blossom" },
      { k: "山", reading: "yama", meaning: "mountain" },
      { k: "道", reading: "michi", meaning: "way, path" }
    ],
    githubFooter: "my GitHub",
    pauseAnim: "Pause or play the animation",
    sideTitle: "hi there!",
    linksTitle: "links",
    sideText: "Arman, a third-year KBTU student. I build this site myself and improve it bit by bit.",
    avatarAlt: "A red pixel-art electric guitar among sakura petals, the site's avatar",
    construction: "always a little under construction",
    updatedLabel: "Last updated:",
    dateFormat: "{d} {m} {y}",
    months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    footerText: "Handmade with HTML, CSS and JavaScript for the TSIS #01 course project at KBTU.",
    backToTop: "Back to top ↑",
    noscript: "Turn on JavaScript to switch languages."
  },
  nav: {
    home: "Home",
    education: "Education",
    subjects: "Subjects",
    life: "Hobbies",
    projects: "Projects",
    plans: "Plans",
    contact: "Contact"
  },
  pages: {
    home: {
      title: "Home",
      description: "Personal website of Arman, a KBTU student: studies, projects, hobbies and future plans.",
      hello: "Hi! I'm Arman",
      intro: "I study at Kazakh-British Technical University (KBTU). This site collects my studies, projects and hobbies, plus where I'm heading next.",
      about: "I'm a third-year Information Systems student. In my free time I play guitar and dombra, listen to all kinds of music, write code and rice my Linux setup.",
      factsTitle: "about me",
      facts: [
        { label: "Name", value: "Arman, but you can call me Areke" },
        { label: "Age", value: "21" },
        { label: "Born in", value: "Russia" },
        { label: "Studying", value: "KBTU, Information Systems, 3rd year" },
        { label: "Interests", value: "guitar & dombra, music, code, Linux" }
      ],
      exploreTitle: "What's on the site",
      explore: [
        { href: "education.html", name: "Education", text: "KBTU, my major and the school I went to before." },
        { href: "subjects.html", name: "Subjects", text: "Courses I've completed and what they taught me." },
        { href: "life.html", name: "Hobbies", text: "Hobbies, achievements and life outside class." },
        { href: "projects.html", name: "Projects", text: "Things I've built alone or with a team." },
        { href: "plans.html", name: "Plans", text: "Study and career: what comes next." },
        { href: "contact.html", name: "Contact", text: "How to reach me and how I handle your data." }
      ]
    },
    education: {
      title: "Education",
      description: "Arman's education: KBTU, major and previous school.",
      heading: "Education",
      kbtuTitle: "University",
      kbtuName: "Kazakh-British Technical University (KBTU)",
      kbtuCity: "Almaty, Kazakhstan",
      kbtuRows: [
        { label: "Major", value: "Information Systems" },
        { label: "School", value: "School of Information Technologies and Engineering (SITE)" },
        { label: "Year", value: "3rd year" }
      ],
      schoolTitle: "Before university",
      schoolRows: [
        { label: "Grades 1–6", value: "Secondary School No. 24 (MBOU SOSh No. 24)" },
        { label: "Grades 7–11", value: "Astrakhan Technical Lyceum (ATL)" }
      ]
    },
    subjects: {
      title: "Subjects",
      description: "Subjects Arman has completed at KBTU, with short descriptions.",
      heading: "Subjects",
      intro: "Courses I've completed at KBTU and what they cover. I don't publish grades.",
      completedTitle: "Completed",
      items: [
        { name: "Principles of Programming I and II", text: "Programming basics: from variables, loops and functions to working with data and structuring programs." },
        { name: "Discrete Structures", text: "Logic, sets, combinatorics and graphs: the maths behind computer science." },
        { name: "Maths: Calculus 1–2, Linear Algebra, Statistics", text: "Limits, derivatives and integrals, matrices and vectors, probability and data analysis." },
        { name: "Algorithms and Data Structures", text: "Sorting, searching, lists, trees, graphs and algorithm complexity." },
        { name: "Databases", text: "Relational database design and SQL queries." },
        { name: "Computer Systems Architecture", text: "How a computer works: processor, memory, data representation." },
        { name: "Object-Oriented Programming and Design", text: "Classes, inheritance, polymorphism and code design principles." },
        { name: "Web Development", text: "Building websites and web applications." },
        { name: "IT Infrastructure and Computer Networks", text: "How networks and IT infrastructure work: protocols, addressing, servers." },
        { name: "Unity Game Engine II", text: "Making games with Unity." },
        { name: "Languages", text: "English (C1 level) and Kazakh (A1)." }
      ],
      currentTitle: "Studying now (fall 2026)",
      current: [
        "Introduction to Machine Learning",
        "Software Development Tools",
        "Fundamentals of Cybersecurity",
        "Business Fundamentals for Information Systems",
        "Fundamentals of Information Systems",
        "Presentation Skills"
      ]
    },
    life: {
      title: "Hobbies",
      description: "Arman's hobbies, achievements and extracurricular activities.",
      heading: "Hobbies and achievements",
      intro: "What I do outside the classroom.",
      hobbiesTitle: "Hobbies",
      hobbies: [
        { name: "Guitar", text: "I play songs by Viktor Tsoi, Linkin Park, Pisse, Deftones, My Chemical Romance, The Killers and Green Day." },
        { name: "Dombra", text: "I play \"Erke Sylqym\" and \"Kelinshek\"." },
        { name: "Music", text: "I listen to Mindless Self Indulgence, Nirvana, MF DOOM, IOWA, Playboi Carti, Muse and Skeelo. Lately it's a lot of Eurobeat, thanks to Initial D." },
        { name: "Films and series", text: "Tokyo Vice, Peaky Blinders, Marvel films, Lanterns and Arcane." },
        { name: "Military topics", text: "I'm into anything military-related." },
        { name: "Code and Linux", text: "I love programming and ricing Linux: tuning how my desktop looks and works." }
      ],
      achievementsTitle: "Achievements and sport",
      achievements: [
        { name: "Judo", text: "Orange belt." }
      ]
    },
    projects: {
      title: "Projects",
      description: "Projects by Arman and evidence of skills.",
      heading: "Projects",
      intro: "Things I've built alone or with a team. I only link to what is safe to publish.",
      linkLabel: "Open →",
      items: [
        {
          name: "This website",
          text: "A personal website in Kazakh, Russian and English, built for TSIS #01 in Software Engineering. No frameworks or third-party libraries.",
          tech: "HTML · CSS · JavaScript",
          link: ""
        },
        {
          name: "Family Budget Tracker",
          text: "Team project: a shared family budget. Family members record income and expenses and see the common balance right away; the admin sets monthly limits per category and reads the audit log. The interface is in three languages. My role: developer.",
          tech: "Python · Streamlit · PostgreSQL / SQLite",
          link: "https://github.com/NoName376/basics-IS-project"
        },
        {
          name: "Fairly — a proctoring app",
          text: "At the planning stage, built by a team of two. The idea: quizzes on the student's phone with built-in anti-cheat — the app detects leaving the quiz, screenshots and screen recording, shuffles questions, and the teacher can stop a quiz live. A pitch for investors is ready.",
          tech: "mobile app · project plan",
          link: ""
        },
        {
          name: "Uni Portal",
          text: "A university portal with student, teacher and admin roles: courses, JWT sign-in and a REST API. My role: developer.",
          tech: "Django REST Framework · Angular",
          link: "https://github.com/1he0den/uni-portal"
        },
        {
          name: "Smart Campus",
          text: "Checks which campus rooms are free: capacity and equipment filters, booking rules and automated tests. My role: developer.",
          tech: "React · TypeScript · Vite · Tailwind CSS · Vitest",
          link: "https://github.com/MneLEEEn/smart-campus-checker"
        },
        {
          name: "Midnight Rampage",
          text: "A team game made with Unity. My role: developer.",
          tech: "Unity · C#",
          link: "https://github.com/nurbolik/Project-Midnight-Rampage-"
        }
      ]
    },
    plans: {
      title: "Plans",
      description: "Arman's study and career plans.",
      heading: "Future plans",
      intro: "Where I want to get to and what I'm doing about it.",
      shortTitle: "This semester",
      short: [
        { name: "Finish the fall semester with top marks", text: "Machine learning, cybersecurity, information systems and the other fall 2026 courses." }
      ],
      longTitle: "Next",
      long: [
        { name: "Work and Travel in the USA", text: "I want to go to the USA on the Work and Travel programme." }
      ]
    },
    contact: {
      title: "Contact",
      description: "How to contact Arman, and the site's privacy statement.",
      heading: "Contact",
      intro: "You can reach me through the links below or the form. I don't publish my phone number or address.",
      linksTitle: "Links",
      linkMissing: "TODO: add link",
      formTitle: "Write to me",
      formNote: "The form doesn't send anything to a server: it opens your email app with a ready-made message.",
      nameLabel: "Your name",
      emailLabel: "Your email",
      messageLabel: "Message",
      submit: "Send ✉",
      errorSummary: "Please check the form fields.",
      errorName: "Please enter your name (2–80 characters).",
      errorEmail: "Please enter a valid email, e.g. name@example.com.",
      errorMessage: "Your message must be 10–1000 characters long.",
      success: "Opening your email app…",
      noEmail: "The contact email isn't set yet, so the form doesn't work for now.",
      mailSubject: "Message from arman.zone",
      privacyTitle: "Privacy",
      privacy: [
        "The site itself uses no cookies, analytics or trackers. Your chosen language is stored only in your browser's localStorage.",
        "The InfinityFree host may set a technical cookie to block bots; I don't control or use it.",
        "The form doesn't collect or store data: you send the email yourself from your own mail app.",
        "I only publish what I'm comfortable sharing: no phone number, home address, grades or documents."
      ]
    },
    notFound: {
      title: "Page not found",
      description: "Error 404: this page doesn't exist.",
      heading: "404: page not found",
      text: "This page got lost somewhere in cyberspace. Try the menu or go back home.",
      back: "← Back home"
    }
  }
};
