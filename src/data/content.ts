/**
 * ALL website copy lives in this file. Edit text here; the page components only read from it.
 * Placeholders to replace before launch: contact details, team names / photos, LinkedIn URL.
 */

export const company = {
  name: 'KRIPTO INFO TECH',
  short: 'Kripto',
  rest: 'Info Tech',
  tagline: 'Building Reliable Digital Solutions Through Technology and Quality.',
  description:
    'KRIPTO INFO TECH is a technology services company providing software development, quality assurance, automation, and digital solutions. We help startups, small businesses, and established organizations transform their ideas into reliable digital products. Our team combines frontend development, backend development, manual QA, automation QA, and business analysis to deliver end-to-end software solutions.',
};

export const contact = {
  email: 'kriptoinfotech@gmail.com',
  whatsappDisplay: '+91 86100 93661',
  whatsapp: 'https://wa.me/918610093661?text=Hello!%20I%20would%20like%20to%20discuss%20a%20project%20with%20your%20team.',
  linkedinDisplay: 'linkedin.com/company/kripto-infotech',
  linkedin: 'https://www.linkedin.com/company/kripto-infotech/',
  // Enquiries are sent to this address through the free FormSubmit service (no account needed).
  formEndpoint: 'https://formsubmit.co/ajax/kriptoinfotech@gmail.com',
};

export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#works' },
  { label: 'Our Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  kicker: 'Software development · QA · Automation',
  // line 1 / line 2 (line 2 is highlighted)
  headingLine1: 'Turning Business Ideas into',
  headingLine2: 'Reliable Digital Solutions.',
  headingLabel: 'Turning Business Ideas into Reliable Digital Solutions.',
  description:
    'We help businesses transform their ideas into powerful digital products through innovative software development, intelligent automation, and quality-driven testing. From concept to deployment, we deliver scalable, secure, and reliable technology solutions that support business growth.',
  ctaPrimary: 'Start a Project',
  ctaSecondary: 'Explore Our Work',
  highlights: ['Web Application Development', 'Mobile App Development', 'Software Testing & QA', 'API Development & Integration', 'Automation Testing'],
};

export const about = {
  kicker: 'About Us',
  heading: 'Who We Are',
  body:
    'KRIPTO INFO TECH is a technology services company focused on software development, quality assurance, and digital transformation. We help businesses build, improve, and maintain their digital products through collaborative development and quality-focused engineering.',
  link: 'Discover the work',
};

export type TeamMember = { role: string; desc: string; name?: string; photo?: string };
export const team: TeamMember[] = [
  { role: 'Frontend Developer', desc: 'Builds responsive user interfaces, implements designs, and creates smooth user experiences.' },
  { role: 'Backend Developer', desc: 'Develops server-side applications, APIs, business logic, and database integrations.' },
  { role: 'Manual QA Engineer', desc: 'Ensures software quality through functional testing, test case preparation, defect reporting, and regression testing.' },
  { role: 'Automation QA Engineer', desc: 'Develops automated test scripts to improve testing efficiency and application reliability.' },
  { role: 'Business Analyst / Sales Executive', desc: 'Understands client requirements, coordinates project discussions, prepares business documentation, and manages client communication.' },
];
export const teamIntro = {
  kicker: 'Our Team',
  heading: 'Meet Our Team',
  description: 'A dedicated team of technology professionals working together to transform business requirements into reliable software solutions.',
};

/** Story scenes (the large type scenes between About and Services). */
export const scenes = {
  process: {
    kicker: 'Our Process',
    line1: 'From idea',
    line2: 'to release.',
    body: 'Requirement Analysis, Planning & Design, Software Development, Quality Assurance & Testing, Deployment, and Maintenance & Support.',
  },
  mission: {
    kicker: 'Our Mission',
    lines: ['Reliable,', 'scalable,', 'tested.'],
    body: 'To deliver reliable, scalable, and high-quality software solutions that help businesses improve efficiency and achieve their goals.',
  },
  why: {
    kicker: 'Why Choose Us',
    line1: 'One team,',
    line2: 'end to end.',
    body: 'A dedicated development and QA team, end-to-end project delivery, business-focused solutions, transparent communication, quality-driven development, and ongoing technical support.',
  },
  vision: {
    kicker: 'Our Vision',
    heading: 'A trusted technology partner.',
    body: 'To become a trusted technology partner by delivering innovative digital solutions and maintaining high standards of software quality.',
  },
};

export const whyUs = [
  { title: 'Dedicated Development & QA Team', desc: 'Development and testing professionals working together.' },
  { title: 'End-to-End Project Delivery', desc: 'From requirements to development, testing, deployment, and maintenance.' },
  { title: 'Business-Focused Solutions', desc: 'Technology solutions designed around real business requirements.' },
  { title: 'Transparent Communication', desc: 'Clear communication, regular updates, and collaboration.' },
  { title: 'Quality-Driven Development', desc: 'Testing and quality assurance throughout the development lifecycle.' },
  { title: 'Ongoing Technical Support', desc: 'Continuous improvements, maintenance, and technical assistance.' },
];

export const process = ['Requirement Analysis', 'Planning & Design', 'Software Development', 'Quality Assurance & Testing', 'Deployment', 'Maintenance & Support'];

export const servicesIntro = { kicker: 'Services', heading: 'Our Services' };
export const services = [
  { title: 'Web Application Development', desc: 'Modern, responsive, and scalable web applications tailored to business requirements.' },
  { title: 'Mobile App Development', desc: 'User-friendly Android and iOS applications with seamless user experiences.' },
  { title: 'Frontend Development', desc: 'Responsive, interactive, and user-friendly interfaces.' },
  { title: 'Backend Development', desc: 'Secure backend systems, business logic, database integration, and scalable architectures.' },
  { title: 'API Development & Integration', desc: 'API development, integration, and validation for seamless application communication.' },
  { title: 'Manual Software Testing', desc: 'Functional, regression, smoke, sanity, positive, negative, and exploratory testing.' },
  { title: 'Automation Testing', desc: 'Automated test scripts to improve testing efficiency and regression coverage.' },
  { title: 'API Testing', desc: 'API functionality, response validation, error handling, and integration testing.' },
  { title: 'Regression & Performance Testing', desc: 'Application stability and performance validation.' },
  { title: 'Website & Application Maintenance', desc: 'Bug fixes, updates, improvements, and ongoing technical support.' },
];

export const tech = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { group: 'Backend', items: ['Python', 'FastAPI', 'Node.js'] },
  { group: 'Mobile Development', items: ['Android', 'Flutter (only if supported)'] },
  { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { group: 'Testing & Automation', items: ['Selenium', 'Playwright', 'Appium', 'Postman', 'Swagger'] },
  { group: 'DevOps & CI/CD', items: ['Git', 'GitHub', 'Docker', 'GitHub Actions'] },
];

export const engagement = [
  { title: 'Fixed-Price Projects', desc: 'Suitable for projects with clearly defined requirements and deliverables.' },
  { title: 'Dedicated Development Team', desc: 'Dedicated development and QA resources for ongoing projects.' },
  { title: 'Hourly Development & Testing', desc: 'Flexible technical assistance for development, bug fixing, and testing.' },
  { title: 'Monthly Maintenance & Support', desc: 'Ongoing application maintenance, updates, and technical support.' },
];

export const portfolioIntro = {
  kicker: 'Portfolio / Case Studies',
  line1: 'Our Portfolio,',
  line2: 'Demo & Concept Projects.',
  note: 'The three projects below are demo and concept projects built to show how we work. They are not completed client projects, and all data in them is sample data.',
  badge: 'Demo / Concept Project',
  disclaimer: 'Demo / concept project. Sample data, not client work.',
};

export type Project = {
  n: string; name: string; short: string; app: string; category: string; overview: string;
  features: string[]; testing: string; stack: string[]; image: string; tone: 'light' | 'dark';
};

export const projects: Project[] = [
  {
    n: '01', name: 'Grocery Store Management System', short: 'Grocery Store Management System', app: 'FreshCart', category: 'Web app · Retail',
    overview: 'A centralized grocery management solution designed to simplify inventory operations, billing, sales management, and customer ordering.',
    features: ['Product and inventory management', 'Billing and sales dashboard', 'Customer ordering system', 'Low-stock notifications', 'Product expiry alerts', 'Sales reports and analytics'],
    testing: 'Functional Testing, UI Testing, API Testing, Regression Testing, Positive and Negative Testing.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Playwright'], image: '/work/work-0.png', tone: 'light',
  },
  {
    n: '02', name: 'Clinic Management System', short: 'Clinic Management System', app: 'CareDesk', category: 'Web app · Healthcare',
    overview: 'A digital clinic management platform designed to simplify patient registration, appointment scheduling, doctor activities, and billing operations.',
    features: ['Patient registration', 'Appointment scheduling', 'Doctor dashboard', 'Billing management', 'Patient history', 'Reports and analytics'],
    testing: 'Functional Testing, Workflow Testing, API Testing, Data Validation, Regression Testing.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Postman'], image: '/work/work-1.png', tone: 'dark',
  },
  {
    n: '03', name: 'Business CRM System', short: 'Business CRM System', app: 'PipelineHQ', category: 'Web app · Sales',
    overview: 'A business CRM platform designed to help organizations manage leads, monitor sales activities, organize tasks, and track business performance.',
    features: ['Lead management', 'Customer information management', 'Sales pipeline tracking', 'Task management', 'Team dashboard', 'Reports and analytics'],
    testing: 'Functional Testing, UI Testing, API Testing, Integration Testing, Regression Testing.',
    stack: ['React', 'Node.js', 'MongoDB', 'PostgreSQL', 'GitHub Actions'], image: '/work/work-2.png', tone: 'dark',
  },
];

export const contactSection = {
  kicker: 'Contact Us',
  line1: "Let's Build Something",
  line2: 'Great Together.',
  headingLabel: "Let's Build Something Great Together.",
  description: 'Have a project idea, business requirement, or software challenge? Share your requirements with us, and our team will get in touch to discuss how we can help.',
  closing: "Your next big idea deserves the right technology partner. Let's make it happen.",
  submit: 'Submit Enquiry',
  success: "Thank you! Your enquiry has been sent. Our team will get back to you soon.",
  error: "Sorry, we could not send your enquiry just now. Please try again in a moment, or",
  projectTypes: ['Web Application', 'Android / iOS App', 'Website / Frontend', 'Backend / API', 'Software Testing / QA', 'Maintenance & Support', 'Other'],
};

export const footer = {
  quickLinks: [
    { label: 'Home', href: '#top' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#works' },
    { label: 'Our Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
  ],
  services: ['Software Development', 'Web & Mobile Applications', 'Manual Testing', 'Automation Testing', 'API Testing', 'Maintenance & Support'],
  copyright: '© 2026 KRIPTO INFO TECH. All Rights Reserved.',
};
