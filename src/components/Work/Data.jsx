import studies from '../CaseStudy/studies.json';
import MovieBanner from '../../assets/Movie-Banner.webp';
import Solar1 from '../../assets/Solar1.webp';
import BankHero from '../../assets/BankHero.webp';
import CategoryStudio from '../../assets/category-studio.png';

export const projectsData = [
        {
            id: 1,
            slug: "category-studio",
            image: CategoryStudio,
            title: "Category Studio",
            category: "Engineering",
            description: studies['category-studio'].intro,
            tags: ["React 19", "TypeScript", "Vite", "Supabase", "Automated tests"],
            links: [
                { label: "Open live app", url: "https://os-template-platform.netlify.app/", primary: true },
                { label: "View source", url: "https://github.com/SCR08/category-template-builder" },
            ],
        },

        {
            id: 2,
            slug: "cinema",
            image: MovieBanner,
            title: "Movie Theater App",
            category: "UX Design",
            description: studies['cinema'].intro,
            tags: ["UX research", "User flows", "Wireframes", "Prototype"],
            links: [],
        },

        {
            id: 3,
            slug: "solar",
            image: Solar1,
            title: "Solar Farm for Social Good",
            category: "UX Design",
            description: studies['solar'].intro,
            tags: ["Responsive UX", "Accessibility", "Information architecture"],
            links: [],
        },

        {
            id: 4,
            slug: "bank",
            image: BankHero,
            title: "Bank Website Concept",
            category: "UX Design",
            description: studies['bank'].intro,
            tags: ["Web UX", "Prototyping", "Usability"],
            links: [],
        },

];

export const projectsNav = [
    {
        name: 'All',
    },

    {
        name: 'Engineering',
    },

    {
        name: 'UX Design',
    },
];
