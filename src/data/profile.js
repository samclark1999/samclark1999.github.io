// Edit this file to update the hero copy, bio, stats, and every contact/
// social link on the site — Hero, About, Contact, and Footer all read from
// here, so there's one place to keep them in sync.
export const profile = {
  name: "Sam Clark",
  role: "Full Stack Developer",
  company: {
    name: "Level Agency",
    url: "https://www.level.agency/",
  },
  tagline:
    "I build custom solutions for clients, then teach their teams to get the most out of them",
  bio: [
    "Over five years at Level Agency, I've grown from web developer to the primary technical contact on 50+ client accounts, including 15+ full site redesigns. I build custom plugins, React-based Gutenberg blocks, and integrations like a 3D web app that pulls live inventory from a client's ERP and rental system through REST APIs.Not only have I built these solutions for clients, I train client teams so they can manage it on their own, and I write clear documentation so the code and workflows can be maintained long after launch, by the client or next developer. If you need someone who can build it, launch it, train your team on it, and keep it running, let's connect!",
  ],
  stats: [
    { value: 1000, suffix: "+", decimals: 0, label: "Tasks Completed" },
    { value: 3.5, suffix: "+", decimals: 1, label: "Years Experience" },
    { value: 10, suffix: "+", decimals: 0, label: "Client Retainers" },
  ],
  socials: [
    {
      // href/description built at render time from src/utils/email.js —
      // keeping the address out of this file keeps it out of the plain-text
      // build output too, which cuts down on scraper-harvested spam.
      name: "Email",
      icon: "mail",
      href: null,
      description: null,
    },
    {
      name: "LinkedIn",
      icon: "linkedin",
      href: "https://www.linkedin.com/in/samclark99/",
      description: "Connect with me",
    },
    {
      name: "GitHub",
      icon: "github",
      href: "https://github.com/samclark1999?tab=repositories",
      description: "View my repositories",
    },
  ],
  navigation: [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Achievements", id: "achievements" },
    { label: "Work", id: "portfolio" },
    { label: "Contact", id: "contact" },
  ],
};
