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
  {name:"Flowmerce",category:"Inventory & POS",image:"/images/projects/flowmerce-dashboard.webp",repo:"Flowmerce",stack:"Laravel / Livewire / PHP / Tailwind CSS",problem:"Separate stock, sales and transaction records make daily retail operations harder to coordinate.",solution:"Connect inventory, checkout and financial records in one role-based workspace.",summary:"An integrated workspace for small retail businesses.",role:"Full-stack developer · Primary contributor",contribution:"Transactional checkout, locked product rows and inventory management.",details:"Product inventory, warehouse operations, point-of-sale checkout, financial records and role-based access."},
  {name:"SIPANDU",category:"Community health",image:"/images/projects/sipandu.png",repo:"SIPANDU",stack:"Laravel / Inertia / React",problem:"Community health workers need a consistent way to track child growth and immunization visits.",solution:"Organize child records, measurements and immunization queues in one platform.",summary:"Community health and child growth workflows.",role:"Full-stack developer · Primary contributor",contribution:"Role-based access, child records, measurement and immunization queue workflows.",details:"Child registration, growth measurements, immunization queues and role-specific user, volunteer and admin areas."},
  {name:"EduTalent",category:"Education",image:"/images/projects/edutalent.png",repo:"EduTalent",stack:"Laravel / Inertia / React / Recharts",problem:"Academic grades and extracurricular progress can be difficult to track together.",solution:"Combine school records, schedules and progress dashboards across user roles.",summary:"Academic and extracurricular progress platform.",role:"Full-stack developer · Primary contributor",contribution:"Role-specific dashboards, grade and talent updates, and schedule-overlap validation.",details:"Academic grades, talent records, schedules, role-specific dashboards and data visualization."},
  {name:"M-Natsir",category:"Website & CMS",image:"/images/projects/m-natsir.webp",repo:"M-Natsir",stack:"Laravel / Livewire / Blade / Pest",problem:"A content-rich professional website needs a clear structure and manageable publishing workflow.",solution:"Provide organized public content and protected administration with technical SEO.",summary:"Content website and administration system.",role:"Full-stack developer · Primary contributor",contribution:"Content administration, canonical URLs, sitemap and indexing-policy tests.",details:"Public articles, media and library; protected content administration, technical SEO and dedicated feature tests."},
  {name:"Marketplace Kampus",category:"Student marketplace",image:"/images/projects/marketplace.webp",repo:"marketplace-kampus",stack:"Laravel / Livewire / Eloquent",problem:"Campus buyers and sellers need a straightforward way to find products and coordinate orders.",solution:"Connect listings, carts, order status and conversations in one marketplace.",summary:"A marketplace designed around campus communities.",role:"Full-stack developer · Primary contributor",contribution:"Livewire components for product listings, carts, order workflows and messaging.",details:"Product listings, carts, order status workflows, and buyer-seller conversations."},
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
