export type Screenshot = {
  src: string;
  thumbnail?: string;
  alt: string;
  width: number;
  height: number;
  device: "phone" | "browser" | "poster";
  dashboard?: boolean;
};

export type FeaturedProject = {
  title: string;
  category: string;
  status: string;
  overview: string;
  stack: string[];
  problem: string;
  objective: string;
  responsibilities: string;
  features: string[];
  interface: string;
  challenge: string;
  url: string;
  link: string;
  screenshots: Screenshot[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Vaaradhi News",
    category: "Mobile application development",
    status: "Published on Google Play",
    overview:
      "A Telugu news app for following local stories, listening to articles and reporting news from your community.",
    stack: ["Flutter", "Dart", "REST APIs", "Firebase", "Android"],
    problem:
      "Readers need to find stories from their own neighbourhood in a broader stream of Telugu news.",
    objective:
      "Help readers follow the places and topics they care about and give them a way to contribute their own reports.",
    responsibilities:
      "I designed and built the Flutter app, integrated REST APIs, notifications, sharing and multiple ad formats, then tested, debugged and published the Android release on Google Play.",
    features: [
      "Personalized feeds and hyperlocal news",
      "Citizen reporting and interactive polls",
      "Text-to-speech playback and social sharing",
      "Push notifications and deep links",
    ],
    interface:
      "I built reusable layouts for different screen sizes and added custom animations and page transitions between the feed and individual stories.",
    challenge:
      "Opening an alert should take the reader straight to the story. I paired push notifications with deep links so readers can open the relevant article without searching the feed.",
    link: "Google Play Store",
    url: "https://play.google.com/store/apps/details?id=com.varadhi",
    screenshots: [
      {
        src: "/projects/vaaradhi-feed.webp",
        alt: "Vaaradhi Telugu news feed with category tabs and local headlines",
        width: 167,
        height: 370,
        device: "phone",
      },
      {
        src: "/projects/vaaradhi-article.webp",
        alt: "Telugu article about school holidays with sharing and comment controls",
        width: 175,
        height: 370,
        device: "phone",
      },
      {
        src: "/projects/vaaradhi-profile.webp",
        alt: "Vaaradhi profile with saved stories and notification settings",
        width: 173,
        height: 370,
        device: "phone",
      },
      {
        src: "/projects/vaaradhi-launch.webp",
        alt: "Vaaradhi launch screen with the bridge logo",
        width: 173,
        height: 370,
        device: "phone",
      },
      {
        src: "/projects/vaaradhi-overview.webp",
        alt: "Vaaradhi promotional graphic showing the news feed and article views",
        width: 208,
        height: 370,
        device: "poster",
      },
    ],
  },
  {
    title: "Harglim Publishers",
    category: "Web application & e-commerce development",
    status: "Live production website",
    overview:
      "An online bookstore and publishing platform where readers discover books and authors submit manuscripts and track royalties.",
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    problem:
      "Readers need a simple way to find and order books. Authors need to manage submissions and follow the financial side of publishing.",
    objective:
      "Bring book discovery, purchasing and author services together while keeping each workflow easy to navigate.",
    responsibilities:
      "I designed and developed portals for readers, authors and administrators. I built author dashboards for manuscript submissions, publishing management and royalty tracking. I also integrated REST APIs and supported functional testing and debugging.",
    features: [
      "Book search and category browsing",
      "Shopping cart, checkout and order tracking",
      "Reader and author authentication",
      "Author dashboards and manuscript submission",
      "Royalty and settlement management",
      "Administrative dashboard",
    ],
    interface:
      "I built the reader journey from the book catalogue and product pages through checkout and order tracking. I refined each layout for desktop and mobile screens.",
    challenge:
      "The three portals needed a consistent design across devices. I built reusable components for shared interface elements and tested the frontend with the backend APIs.",
    link: "Visit Live Website",
    url: "https://harglimpublishers.com/",
    screenshots: [
      {
        src: "/projects/harglim-1763.webp",
        thumbnail: "/projects/harglim-960.webp",
        alt: "Harglim Publishers homepage with a featured Telugu book, catalogue, categories and author profiles",
        width: 1763,
        height: 3112,
        device: "browser",
      },
    ],
  },
];
