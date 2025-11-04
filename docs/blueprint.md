# **App Name**: Portfolio Pro

## Core Features:

- Hero Section: Display the developer's name, a professional avatar, and a brief, impactful tagline like 'React.js Developer & Aspiring Intern'. Include a prominent call-to-action button ('View My Work' or 'Download Resume').
- About Me Section: A concise narrative of the developer's background, passions, and academic pursuits, explicitly mentioning the search for internship opportunities.
- Skills Showcase: Visually represent technical skills (React.js, JavaScript, HTML, CSS, Firebase, Git, Tailwind CSS) through icon-based displays or interactive progress bars.
- Projects Gallery: Curate a portfolio of at least three React.js projects, each highlighted with a title, succinct description, tech stack overview, and direct links to live demos and GitHub repositories. Storing projects on Firestore is suitable if updates should be deployed continuously without re-building and re-deploying. In this way new projects could appear without a formal deployment. Otherwise the simpler JSON file option should be used.
- Interactive Resume Access: Provide users with immediate access to the developer's resume via a prominent 'View Resume' button or a direct 'Download PDF' link.
- Dynamic Contact Form: Implement a streamlined contact form (name, email, message fields) with integrated email functionality powered by Firebase Functions. Ensure the inclusion of social media links (GitHub, LinkedIn).

## Style Guidelines:

- Primary color: Dark gray (#282c34), mimicking a code editor background for a familiar feel.
- Secondary color: Light gray (#abb2bf), for text and subtle UI elements.
- Accent color: Teal (#61dafb), the React color, for interactive highlights and links.
- Body text and headline font: 'Fira Code', a monospaced font that enhances readability and provides a coding-focused aesthetic.
- Implement a clean, section-based layout for easy navigation.
- Utilize smooth scroll animations and subtle hover effects.
- Incorporate modern icons relevant to skills and technologies.