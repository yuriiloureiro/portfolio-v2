export type TechCategory = "frontend" | "tools" | "backend" | "cms" | "design";

export interface Tech {
  name: string;
  icon: string; // slug do simple-icons OU "ui" pra itens sem ícone
  color: string; // cor da marca
}

export interface TechGroup {
  category: TechCategory;
  label: { pt: string; en: string };
  items: Tech[];
}

export const techStack: TechGroup[] = [
  {
    category: "frontend",
    label: { pt: "Frontend", en: "Frontend" },
    items: [
      { name: "React", icon: "react", color: "#61DAFB" },
      { name: "Next.js", icon: "nextdotjs", color: "#FFFFFF" },
      { name: "TypeScript", icon: "typescript", color: "#3178C6" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "HTML5", icon: "html5", color: "#E34F26" },
      { name: "CSS3", icon: "css3", color: "#1572B6" },
      { name: "Tailwind CSS", icon: "tailwindcss", color: "#06B6D4" },
      { name: "Framer Motion", icon: "framer", color: "#0055FF" },
      { name: "next-intl", icon: "ui", color: "#D4F542" },
    ],
  },
  {
    category: "backend",
    label: { pt: "Backend", en: "Backend" },
    items: [
      { name: "Node.js", icon: "nodedotjs", color: "#5FA04E" },
      { name: "Express", icon: "express", color: "#FFFFFF" },
      { name: "MongoDB", icon: "mongodb", color: "#47A248" },
      { name: "PHP", icon: "php", color: "#777BB4" },
      { name: "MySQL", icon: "mysql", color: "#4479A1" },
      { name: "Resend", icon: "resend", color: "#FFFFFF" },
    ],
  },
  {
    category: "cms",
    label: { pt: "CMS & E-commerce", en: "CMS & E-commerce" },
    items: [
      { name: "Shopify", icon: "shopify", color: "#7AB55C" },
      { name: "WordPress", icon: "wordpress", color: "#21759B" },
    ],
  },
  {
    category: "tools",
    label: { pt: "Ferramentas", en: "Tools" },
    items: [
      { name: "Git", icon: "git", color: "#F05032" },
      { name: "GitHub", icon: "github", color: "#FFFFFF" },
      { name: "VS Code", icon: "vscodium", color: "#007ACC" },
      { name: "Vercel", icon: "vercel", color: "#FFFFFF" },
      { name: "npm", icon: "npm", color: "#CB3837" },
    ],
  },
  {
    category: "design",
    label: { pt: "Design & UX", en: "Design & UX" },
    items: [
      { name: "Figma", icon: "figma", color: "#F24E1E" },
      { name: "Wireframing", icon: "ui", color: "#D4F542" },
      { name: "Prototyping", icon: "ui", color: "#D4F542" },
      { name: "UI/UX Design", icon: "ui", color: "#D4F542" },
      { name: "Design Systems", icon: "ui", color: "#D4F542" },
      { name: "Responsive Design", icon: "ui", color: "#D4F542" },
    ],
  },
];
