import { contact } from "./profile";

/** Primary navigation, shared by every page. */
export const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
];

/** Verified public profiles. Keep these as the only social destinations. */
export const socialProfiles = {
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lord-ivan-johannes-bautista-a69a9740a/",
    icon: "linkedin",
  },
  github: {
    label: "GitHub",
    href: "https://github.com/rawr7819369",
    icon: "github",
  },
} as const;

export const socialLinks = [socialProfiles.linkedin, socialProfiles.github];

/** Footer columns, shared by every page. */
export const footerColumns = [
  {
    title: "Site",
    items: [
      { label: "Home", to: "/" },
      { label: "About", to: "/about" },
      { label: "Projects", to: "/projects" },
    ],
  },
  {
    title: "Elsewhere",
    items: [{ label: "Email", href: `mailto:${contact.email}` }],
  },
];
