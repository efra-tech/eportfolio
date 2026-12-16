export const profile = {
  name: "Efra Ahsan",
  role: "Full-stack engineer",
  location: "Portland, Oregon",
  email: "efra.ahsan23@gmail.com",
  phone: "+1 (360) 949-9164",
  phoneHref: "tel:+13609499164",
  linkedin: "https://www.linkedin.com/in/efra-ahsan-4b49a0228/",
  github: "https://github.com/efra-tech",
  resume: "/Efra-Ahsan-Resume.pdf",
};

export const roles = [
  {
    org: "Fiverr",
    title: "Freelance full-stack software developer",
    place: "Portland, Oregon",
    dates: "Dec 2024 – present",
    bullets: [
      "Build websites, databases, and infrastructure for 8 or more clients in SaaS, e-commerce, retail, and consumer products, using React, Node, TypeScript, noSQL, Docker, Kubernetes, GCP, and AWS.",
      "Support 4 or more early-stage startups through App Store releases.",
      "Run requirements, release planning, and delivery.",
    ],
  },
  {
    org: "MexiKhana LLC",
    title: "Freelance software developer",
    place: "Portland, Oregon",
    dates: "May 2024 – Nov 2024",
    bullets: [
      "Built a React and TypeScript platform with the CEO, from first version to production. Monthly revenue rose 20%.",
      "Produced digital assets and automated operations, cutting time-to-delivery by 80% and operating costs by 70%.",
    ],
  },
  {
    org: "Veeve",
    title: "Freelance UX application engineer",
    place: "Austin, Texas",
    dates: "Aug 2023 – Jan 2024",
    bullets: [
      "Designed smart-cart touch screens for retail pilots with Kroger, Albertsons, and Safeway.",
      "Set the technical approach for an opportunity-design system and aligned it with the business goals.",
      "Interface work tied to 9–11% revenue growth per basket and 60% repeat engagement in the client surveys.",
    ],
  },
  {
    org: "YouFeed",
    title: "Freelance web developer and UI designer",
    place: "Austin, Texas",
    dates: "Jul 2023 – Nov 2023",
    bullets: [
      "Sole hire for the first software and design system of a mobile app for people who cook and eat out.",
      "Shaped a React, Bootstrap, and Python codebase, and covered product planning through implementation.",
    ],
  },
  {
    org: "Hewlett Packard Enterprise",
    title: "IT business operations consultant",
    place: "Seattle, Washington",
    dates: "Apr 2023 – Jun 2023",
    bullets: [
      "Assessed distribution systems for inefficiencies, missing data, and places the operation could scale.",
      "Proposed a modernization plan that connected day-to-day GCP operations with longer-term reporting.",
    ],
  },
  {
    org: "Quasistatics",
    title: "Independent marketing contractor",
    place: "Seattle, Washington",
    dates: "Apr 2022 – Jun 2022",
    bullets: [
      "Early hire on Ixana, a wearables computer-vision startup.",
      "Built marketing campaigns, demos, and closed-loop test environments for the first product release.",
      "Turned client feedback into engineering requirements.",
    ],
  },
];

export const projects = [
  {
    id: "slp",
    title: "SLP Game Engine",
    place: "Portland, Oregon",
    dates: "2026 – present",
    group: "now",
    featured: true,
    summary:
      "A Minecraft-style voxel engine in C++20 and OpenGL 3.3. Physics, AABB collision, DDA raycasting, and chunk meshing are custom. Math goes through GLM, not a from-scratch linear-algebra library.",
    stack: ["C++20", "OpenGL 3.3", "GLM", "AABB collision", "DDA raycasting", "Chunk meshing"],
    note: "In progress. No public release yet.",
  },
  {
    id: "veeve",
    title: "Veeve smart cart",
    place: "Austin, Texas",
    dates: "Aug 2023 – Jan 2024",
    group: "client",
    featured: true,
    image: "/images/veeve.webp",
    alt: "Supermarket News article about Albertsons testing the Veeve smart shopping cart",
    summary:
      "Touch-screen software for a smart shopping cart, piloted with large US grocers including Albertsons. Supermarket News covered the Albertsons test.",
    links: [
      { label: "Veeve", href: "https://veeve.io/" },
      {
        label: "Supermarket News",
        href: "https://www.supermarketnews.com/grocery-technology/albertsons-to-test-veeve-smart-shopping-cart",
      },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/veeveai/" },
    ],
  },
  {
    id: "mexikhana",
    title: "MexiKhana",
    place: "Portland, Oregon",
    dates: "May 2024 – Nov 2024",
    group: "client",
    featured: true,
    image: "/images/mexikhana.webp",
    alt: "MexiKhana wordmark on a dark brown field",
    summary:
      "Site and brand for a Portland restaurant group, in React and TypeScript, built with the CEO from the first version through production.",
    links: [{ label: "Instagram", href: "https://www.instagram.com/eatmexikhana/" }],
  },
  {
    id: "gardenspace",
    title: "GardenSpace",
    place: "Seattle, Washington",
    dates: "Jan 2023 – Jun 2023",
    group: "school",
    featured: true,
    image: "/images/gardenspace.webp",
    alt: "GardenSpace homepage with a garden photograph and navigation for Home, Map, Get Involved, and About",
    summary:
      "Information School capstone. A web app that connects people to urban gardening in Seattle, including API-backed event and map views. iSchool Capstone Research Award, 2023. The repository is on the order of 17,000 lines.",
    links: [
      { label: "Site", href: "https://gardenspace-muse.web.app/home" },
      { label: "GitHub", href: "https://github.com/efra-tech/icapstone" },
    ],
  },
  {
    id: "youfeed",
    title: "YouFeed",
    place: "Austin, Texas",
    dates: "Jul 2023 – Nov 2023",
    group: "client",
    featured: true,
    image: "/images/youfeed.webp",
    alt: "YouFeed product screenshot",
    summary:
      "First software and interface for an early mobile food app. React, Bootstrap, and Python.",
    links: [{ label: "youfeed.io", href: "https://youfeed.io/" }],
  },
  {
    id: "synaptech",
    title: "Synaptech @ UW",
    place: "Seattle, Washington",
    dates: "Sep 2021 – May 2023",
    group: "school",
    featured: true,
    image: "/images/synaptech.webp",
    alt: "Synaptech at UW logo, a blue brain beside the club name",
    summary:
      "Programming and design lead for the undergraduate neurotechnology club. React site and brand system, plus SmartMusic, a classifier for whether a listener was enjoying a music clip, trained on EEG from a headband.",
    links: [
      { label: "synaptechuw.org", href: "https://synaptechuw.org/" },
      { label: "GitHub", href: "https://github.com/synaptech-uw/uwsynaptech-website" },
    ],
  },
  {
    id: "ixana",
    title: "Ixana / 10XAR",
    place: "Seattle, Washington",
    dates: "Apr 2022 – Jun 2022",
    group: "client",
    image: "/images/ixana.webp",
    alt: "Ixana advertisement with two phones and the line Smartphones Just Got Smarter",
    summary:
      "Marketing, demos, and closed-loop testing for the first release of a wearables computer-vision startup. Client notes were turned into engineering requirements.",
    links: [
      { label: "ixana.ai", href: "https://www.ixana.ai/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/ixanahq/" },
    ],
  },
  {
    id: "atlas",
    title: "Atlas",
    place: "Seattle, Washington",
    group: "client",
    image: "/images/atlas.webp",
    alt: "Atlas product site",
    summary: "Site work for an early-stage startup.",
    links: [
      { label: "theatlasapp.co", href: "https://theatlasapp.co/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/theatlasapp/" },
    ],
  },
  {
    id: "langpal",
    title: "LangPal",
    place: "Camas, Washington",
    group: "client",
    image: "/images/langpal.webp",
    alt: "LangPal site",
    summary: "Site and mobile app development.",
    links: [
      { label: "lang-pal.com", href: "https://www.lang-pal.com/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/langpalapp/" },
    ],
  },
  {
    id: "shades",
    title: "Shades",
    place: "Seattle, Washington",
    group: "client",
    image: "/images/shades.webp",
    alt: "Shades news app landing page",
    summary: "Landing page for a news and lifestyle app.",
    links: [
      { label: "App listing", href: "https://apptopia.com/ios/app/1581205588/about" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/shades-news/" },
    ],
  },
  {
    id: "roland",
    title: "Roland York Hair",
    place: "Seattle, Washington",
    group: "client",
    image: "/images/roland.webp",
    alt: "Roland York Hair landing page",
    summary: "Landing page and gallery site.",
    links: [{ label: "rolandyorkhair.com", href: "https://www.rolandyorkhair.com/" }],
  },
  {
    id: "dirtmasters",
    title: "Dirt Masters",
    place: "Seattle, Washington",
    group: "client",
    image: "/images/dirtmasters.webp",
    alt: "Dirt Masters website",
    summary:
      "IT consulting alongside Hewlett Packard Enterprise and the Buerk Center for Entrepreneurship.",
    links: [{ label: "dirtmastersinc.com", href: "https://www.dirtmastersinc.com/" }],
  },
  {
    id: "ourfamily",
    title: "OurFamily",
    place: "Seattle, Washington",
    dates: "Jan 2023 – Mar 2023",
    group: "school",
    image: "/images/ourfamily.webp",
    alt: "OurFamily app interface",
    summary:
      "Cloud archive for family records. React front end over a REST API. Jest coverage on the project was reported at 100%, and the repository is on the order of 22,000 lines.",
    links: [
      { label: "App", href: "https://family-app-7c595.web.app/" },
      { label: "GitHub", href: "https://github.com/info340b-wi23/project-efra-tech" },
    ],
  },
  {
    id: "nodejs",
    title: "Node.js architecture notes",
    place: "Seattle, Washington",
    dates: "Mar 2023 – Jun 2023",
    group: "school",
    image: "/images/nodejs.webp",
    alt: "GitHub readme for the INFO 443 Node.js architecture project, listing Efra Ahsan among the collaborators",
    summary:
      "University of Washington INFO 443 project. A written model of Node.js: how the code is laid out, how dependencies move, and how clients use it.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Info-443-Spring-2023/project-2-NodeJS",
      },
    ],
  },
  {
    id: "habitat",
    title: "Habitat",
    place: "Seattle, Washington",
    group: "school",
    image: "/images/habitat.webp",
    alt: "Slides for Habitat, a mobile app prototype",
    summary: "Mobile app prototype from the UW Women in Informatics 10th annual hackathon.",
    links: [
      {
        label: "Slides",
        href: "https://docs.google.com/presentation/d/1E36n9jn_-QYEovrSV2GTvDzJF1sB1dRnxEPbqeOCc68/edit",
      },
    ],
  },
  {
    id: "ev",
    title: "Electric vehicles in Washington",
    place: "Seattle, Washington",
    group: "school",
    image: "/images/ev-wa.webp",
    alt: "Shiny app analyzing electric vehicles in Washington",
    summary: "Interactive data analysis of electric vehicles in Washington, published as a Shiny app.",
    links: [
      { label: "App", href: "https://j9ivbt-lily-shen.shinyapps.io/final-project-safjam/" },
      {
        label: "GitHub",
        href: "https://github.com/info-201a-sp22/final-project-safjam",
      },
    ],
  },
  {
    id: "password",
    title: "Password generator",
    place: "Camas, Washington",
    group: "school",
    image: "/images/password.webp",
    alt: "A small web page that generates a password",
    summary: "A short JavaScript exercise: a page that generates a password.",
    links: [{ label: "Site", href: "https://precious-pixie-1d2d84.netlify.app/" }],
  },
];

export const publication = {
  title:
    "Hacking Consciousness: Mindfulness, Meditation, Ego Death, and Enlightenment Engineering",
  venue: "Grey Matters Undergraduate Neuroscience Journal, Issue 25",
  date: "15 Oct 2023",
  image: "/images/publication.webp",
  alt: "Illustration from the article, titled Free From Ego",
  href: "https://greymattersjournal.org/hacking-consciousness-mindfulness-meditation-ego-death-and-enlightenment-engineering/",
  linkedin:
    "https://www.linkedin.com/posts/efra-ahsan-4b49a0228_hacking-consciousness-mindfulness-meditation-activity-7138436623712600064-NQeI",
  summary:
    "A collaborative editorial on the neuroscience of mindfulness and consciousness, written while Efra was in the undergraduate neurotechnology community at the University of Washington.",
};

export const activities = [
  {
    org: "Scrimba",
    title: "Programming certifications",
    dates: "Sep 2025 – present",
    text: "Coursework alongside Mozilla MDN, with small projects built while studying.",
  },
  {
    org: "Polling and Open Data Initiative @ UW",
    title: "Data analyst initiate",
    dates: "Dec 2022",
    text: "Exploratory analysis of crisis-contact trends in Seattle’s University District, for a public-safety data project.",
  },
  {
    org: "Neuroscience Undergraduate Reading Program",
    title: "Educational presenter",
    dates: "Sep 2022 – Dec 2022",
    text: "Presented a survey of research on voice interfaces and human-computer interaction.",
  },
  {
    org: "The Citizens Foundation–USA, UW chapter",
    title: "Events coordinator",
    dates: "Mar 2022 – Dec 2022",
    text: "Ran fundraising from the idea through the event. The campaign raised $13K for children’s education in Pakistan.",
  },
  {
    org: "Pakistani Students Association",
    title: "Social media and design coordinator",
    dates: "Sep 2021 – Jun 2022",
    text: "Instagram infographics, day-to-day social channels, and relationships with other campus groups and sponsors.",
  },
  {
    org: "Synaptech @ UW",
    title: "Programming lead, design lead, website lead",
    dates: "Sep 2021 – Jun 2023",
    text: "Sep 2022 – Jun 2023: React site and brand book for the club. Mar 2022 – Sep 2022: high-fidelity brand prototype. Sep 2021 – Feb 2022: SmartMusic, a model that classified enjoyment of a music segment from EEG headband data.",
  },
];

export const education = {
  school: "University of Washington Information School",
  place: "Seattle, Washington",
  degree: "B.S. Informatics",
  dates: "Sep 2020 – Jun 2023",
  awards: [
    "iSchool Capstone Research Award, 2023",
    "TCF-USA Award of Recognition, 2022",
    "Annual Dean’s List, 2022–2023",
  ],
};

export const skillGroups = [
  {
    label: "Languages",
    items: "Python, C#, TypeScript, JavaScript, CSS, HTML, R, SQL, YAML",
  },
  {
    label: "Libraries and frameworks",
    items: "React, Next.js, Node.js, Vue, .NET, Jest, Bootstrap, Firebase, Pandas, statsmodels, scikit-learn",
  },
  {
    label: "Tools",
    items: "Docker, Kubernetes, Git, Vite, Webpack, GraphQL, Postgres, Azure SQL, AWS, GCP",
  },
  {
    label: "In progress, on SLP",
    items: "C++20, OpenGL 3.3, GLM",
  },
];

export const certifications = [
  "Docker",
  "TypeScript",
  "Next.js",
  "Vue",
  "Kubernetes",
  "C#",
  "AWS Certified Cloud Practitioner (enrolled, not yet completed)",
];
