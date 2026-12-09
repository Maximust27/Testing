export const profile = {
  name: "Pradipa D Ahnaf",
  role: "Software Engineer",
  github: "https://github.com/Maximust27",
  linkedin: "https://www.linkedin.com/in/pradipa-d-ahnaf-6794a9347",
  cv: "https://drive.google.com/drive/folders/12vTUafJP82FSp1LkC1t0UXD8vnoMlt52?usp=sharing",
  email: "pradipaanf16@gmail.com",
} as const;
export const nav = [["About","#about"],["Projects","#projects"],["Experience","#experience"],["Contact","#contact"]] as const;
export const projects = [
  {name:"Flowmerce",category:"Inventory & POS",image:"/images/projects/flowmerce.webp",repo:"Flowmerce",stack:"Laravel / Livewire / PHP / Tailwind CSS",summary:"An integrated workspace for small retail businesses.",details:"Product inventory, warehouse operations, point-of-sale checkout, financial records and role-based access."},
  {name:"SIPANDU",category:"Community health",image:"/images/projects/sipandu.png",repo:"SIPANDU",stack:"Laravel / Inertia / React",summary:"Community health and child growth workflows.",details:"Child registration, growth measurements, immunization queues and role-specific user, volunteer and admin areas."},
  {name:"EduTalent",category:"Education",image:"/images/projects/edutalent.png",repo:"EduTalent",stack:"Laravel / Inertia / React / Recharts",summary:"Academic and extracurricular progress platform.",details:"Academic grades, talent records, schedules, role-specific dashboards and data visualization."},
  {name:"M-Natsir",category:"Website & CMS",image:"/images/projects/m-natsir.webp",repo:"M-Natsir",stack:"Laravel / Livewire / Blade / Pest",summary:"Content website and administration system.",details:"Public articles, media and library; protected content administration, technical SEO and dedicated feature tests."},
  {name:"Marketplace Kampus",category:"Student marketplace",image:"/images/projects/marketplace.webp",repo:"marketplace-kampus",stack:"Laravel / Livewire / Eloquent",summary:"A marketplace designed around campus communities.",details:"Product listings, carts, order status workflows, and buyer-seller conversations."},
] as const;
export const skills = [
  {name:"Frontend",stack:"HTML · CSS · JavaScript · TypeScript · React · Next.js · Tailwind CSS"},
  {name:"Backend",stack:"PHP · Laravel · Livewire · Inertia.js"},
  {name:"Data & systems",stack:"MySQL · SQL · Eloquent ORM"},
  {name:"Engineering workflow",stack:"Git · GitHub · Vite · PHPUnit · Pest"},
] as const;
export const experience = [
  {date:"AUG – DEC 2026",organization:"PPATK",role:"Full-Stack Developer Intern",detail:"Developed M-Natsir and a second project covered by an NDA."},
  {date:"SINCE SEP 2025",organization:"PROTIC",role:"Web Team Member",detail:"Worked on login, loading and admin dashboard for a company-profile website."},
  {date:"SINCE AUG 2024",organization:"Politeknik Negeri Cilacap",role:"D3 Informatics Engineering",detail:"Academic study in informatics and collaborative web engineering projects."},
] as const;
