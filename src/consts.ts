import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Tom Lowndes",
  EMAIL: "hello@tomlowndes.co.uk",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Tom Lowndes | Design lead in Cannock, Staffordshire",
  DESCRIPTION: "Design lead in Cannock, Staffordshire. App, brand and web design, with 13+ years across brand, print and digital.",
};

export const BLOG: Metadata = {
  TITLE: "Blog: Design, Workflow and Self-Hosting",
  DESCRIPTION: "Field notes on designing systems for an AuDHD brain, friction-free everyday carry, self-hosted hardware and calm technology.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done.",
};

export const PROJECTS: Metadata = {
  TITLE: "Design Portfolio: Brand, Print and App Work",
  DESCRIPTION: "Tom Lowndes' design portfolio: brand systems, print production and small apps, with case studies from magazines and posters to websites and desktop tools.",
};

export const USES: Metadata = {
  TITLE: "Uses: Everyday Carry, Tools and Tech",
  DESCRIPTION: "A living index of the physical hardware, everyday carry, digital tools, and self-hosted infrastructure I use daily.",
};

export const NOW: Metadata = {
  TITLE: "Now: What I'm Building and Reading",
  DESCRIPTION: "What I'm focused on right now: building small apps, keeping a calm digital setup, home server plans and current reading.",
};

export const CONTACT: Metadata = {
  TITLE: "Contact Me About Design Projects",
  DESCRIPTION: "Get in touch with Tom Lowndes about projects or collaborations. Use the form or email, and expect a reply within a couple of working days.",
};

// Web3Forms access key. Public by design: it only lets the form send to the inbox it was created for.
export const WEB3FORMS_KEY = "2b88b315-cd04-4d42-81fe-fc3899e7ad14";

export const CV: Metadata = {
  TITLE: "CV: Design Lead, Brand, Print, Digital",
  DESCRIPTION: "Design lead with 13+ years across brand, print, packaging, digital and video. Read the experience, or download the CV and open the portfolio PDF.",
};

export const SOCIALS: Socials = [
  { 
    NAME: "mastodon",
    HREF: "https://defcon.social/@tomlowndes",
  },
  { 
    NAME: "github",
    HREF: "https://github.com/tlowndes"
  },
  { 
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/tomlowndes/",
  }
];
