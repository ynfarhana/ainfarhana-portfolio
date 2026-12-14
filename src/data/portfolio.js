// ---------------------------------------------------------------------------
// All portfolio content lives here. Edit this file to update the website.
// Source of truth: NurulAinFarhana_Resume.pdf. Do not add claims that are not
// in the resume or that you cannot show evidence for.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Nurul Ain Farhana',
  fullName: 'Nurul Ain Farhana Binti Mohd Paras',
  initials: 'AF',
  photo: '/profile.jpg',
  location: 'Penang, Malaysia',
  eyebrow: 'Software Engineering Student · USM',
  headline: 'Building thoughtful digital solutions through software and data.',
  intro:
    "Hi, I'm Nurul Ain Farhana, a Software Engineering undergraduate at Universiti Sains Malaysia. I enjoy developing web applications, working with databases and exploring how technology can solve practical problems.",
  availability:
    'Currently seeking a Software Development or Data Analytics internship from February to August 2027.',
  resumeUrl: '/resume/NurulAinFarhana_Resume.pdf',
  resumeFileName: 'NurulAinFarhana_Resume.pdf',
  // Shown publicly in the Contact section. Phone number is intentionally not displayed.
  email: 'nufahana05@gmail.com',
  links: {
    github: 'https://github.com/ynfarhana',
    linkedin: 'https://www.linkedin.com/in/ain-farhana-89a761344',
  },
};

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'achievements', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  paragraphs: [
    'I am a Software Engineering undergraduate at Universiti Sains Malaysia (USM), with academic project experience in web development, database management and system design.',
    'Through university projects, I have worked with React, SQL and Oracle Database, while developing my understanding of software engineering practices and collaborative development. I am interested in building useful, user-focused applications and continuing to strengthen my technical and problem-solving skills.',
  ],
  education: [
    {
      school: 'Universiti Sains Malaysia (USM)',
      place: 'Pulau Pinang',
      qualification: 'Bachelor of Software Engineering (Hons.)',
      dates: 'Oct 2024 – Present',
    },
    {
      school: 'Kolej Matrikulasi Selangor (KMS)',
      qualification: 'Physical Science Matriculation',
      detail: 'CGPA 4.00',
      dates: 'July 2023 – May 2024',
    },
  ],
  interests: [
    'Software Development',
    'Data Analytics',
    'Web Development',
    'Database Management',
    'Relational Database Design',
  ],
};

export const skillGroups = [
  { title: 'Programming Languages', icon: 'code', items: ['C++', 'Java', 'JavaScript', 'Python', 'Dart'] },
  { title: 'Web & App Development', icon: 'layout', items: ['HTML', 'CSS', 'React', 'Flutter'] },
  {
    title: 'Database Management',
    icon: 'database',
    items: ['SQL', 'Oracle Database', 'Oracle APEX', 'Relational Database Design', 'SQL Transactions'],
  },
  {
    title: 'Development Tools & IDEs',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'Visual Studio Code', 'Dev-C++', 'jGRASP', 'Scene Builder', 'Figma', 'Antigravity'],
  },
  {
    title: 'Software Engineering',
    icon: 'layers',
    items: ['Object-Oriented Programming (OOP)', 'Data Structures and Algorithms', 'System Development Life Cycle (SDLC)'],
  },
  {
    title: 'Soft Skills',
    icon: 'users',
    items: ['Leadership', 'Teamwork', 'Communication', 'Problem-Solving', 'Time Management', 'Adaptability'],
  },
];

// ---------------------------------------------------------------------------
// PROJECTS
// To add screenshots of your assignments:
//   1. Put the image in public/projects/<slug>/  (e.g. public/projects/barethrift/home.png)
//   2. Add an entry to that project's `images` array:
//        { src: '/projects/barethrift/home.png', alt: 'BareThrift homepage showing ...', caption: 'Homepage' }
//   The first image is also used as the project card thumbnail.
// To add links, fill in `links.github` / `links.demo` (leave as null to hide).
// ---------------------------------------------------------------------------

export const projects = [
  {
    slug: 'asibily',
    title: 'Asibily',
    subtitle: 'Inclusive Student Employment Marketplace',
    dates: 'Oct 2026 – Present',
    status: 'In progress',
    context: 'Team project',
    featured: true,
    summary:
      'An inclusive micro-gig marketplace that matches university students with job opportunities based on their skills and accommodation needs.',
    overview:
      'Asibily is an inclusive micro-gig marketplace being designed to match university students with job opportunities based on their skills and accommodation needs. The project is ongoing, and the design and development work is still in progress.',
    purpose:
      'Help university students find job opportunities that suit both their skills and their accommodation needs, and support safer student employment.',
    contribution: [
      'Designing an inclusive micro-gig marketplace that matches university students with job opportunities based on their skills and accommodation needs.',
      'Contributing to the system design of job recommendations and simulated escrow transactions to support safer student employment.',
    ],
    caseStudy: [
      {
        heading: 'Target users and accessibility context',
        body: 'University students looking for short-term work. Matching takes into account not only skills but also accommodation needs, so opportunities can suit students with different requirements.',
      },
      {
        heading: 'Matching concept',
        body: 'Job recommendations are based on a student’s skills and accommodation needs. I am contributing to the system design of this recommendation approach.',
      },
      {
        heading: 'Simulated escrow concept',
        body: 'The design includes simulated escrow transactions to support safer student employment. This is a simulation for the project, not a live payment gateway.',
      },
      {
        heading: 'Current status',
        body: 'In progress. The system design and development are ongoing.',
      },
    ],
    tech: ['Flutter (Dart)', 'VS Code', 'Git', 'GitHub'],
    images: [
      {
        src: '/projects/asibily/recommended-jobs.png',
        alt: 'Asibily mobile mockup of the Recommended Accessible Jobs feed, with job cards showing location, accessibility features such as wheelchair access and interpreters, salary range and accessibility rating',
        caption: 'Design mockup (Figma): recommended accessible jobs for students',
      },
      {
        src: '/projects/asibily/filter-options.png',
        alt: 'Three Asibily mobile mockups of the filter search screen: sort and location range options, an expanded disability type and support needed checklist, and an accessibility rating filter',
        caption: 'Design mockup (Figma): filtering jobs by accessibility needs',
      },
      {
        src: '/projects/asibily/onboarding.jpg',
        alt: 'Three Asibily mobile mockups of onboarding: create an account, choose a role as job seeker or employer, and profile setup with disability type, accessibility needs and resume upload',
        caption: 'Design mockup (Figma): sign-up, role selection and profile setup',
      },
      {
        src: '/projects/asibily/company-dashboard.png',
        alt: 'Asibily mobile mockup of the employer Company Dashboard with summary cards for active jobs, new applicants, matched candidates and accessibility score, above a job management list',
        caption: 'Design mockup (Figma): employer dashboard',
      },
      {
        src: '/projects/asibily/job-management.png',
        alt: 'Two Asibily mobile mockups: an employer job management list with active and closed postings, and an applicants list showing each applicant’s match percentage and accommodation tags',
        caption: 'Design mockup (Figma): job management and matched applicants',
      },
    ],
    links: { github: null, demo: null },
  },
  {
    slug: 'ecommerce-db',
    title: 'E-Commerce Database Management System',
    subtitle: 'Relational database design & SQL transactions',
    dates: 'Oct 2026 – Nov 2026',
    status: 'Completed',
    context: 'Team academic project',
    summary:
      'A relational database structure for an e-commerce platform, with demonstrated SQL transaction processing and concurrency control.',
    overview:
      'A team academic project to design a relational database for an e-commerce platform. The database covers customers, products, inventory, shopping carts, orders, payments and delivery, and was used to demonstrate SQL transaction handling.',
    purpose:
      'Model the data an e-commerce platform needs and demonstrate how transactions keep that data consistent.',
    contribution: [
      'Collaborated with a team to design a relational database structure for an e-commerce platform, covering customers, products, inventory, shopping carts, orders, payments and delivery.',
      'Developed and demonstrated SQL operations involving transaction processing, concurrency control, COMMIT, ROLLBACK and SAVEPOINT.',
    ],
    keyWork: [
      'Relational schema covering customers, products, inventory, shopping carts, orders, payments and delivery',
      'SQL transaction processing with COMMIT, ROLLBACK and SAVEPOINT',
      'Concurrency control demonstrations',
    ],
    explored: [
      'Database security',
      'Recovery mechanisms',
      'Indexing and query optimization (Oracle database concepts)',
    ],
    tech: ['SQL', 'Oracle Database', 'Relational Database Design'],
    images: [
      {
        src: '/projects/ecommerce-db/er-diagram.png',
        alt: 'Entity-relationship diagram of the e-commerce database with ten entities: Category, Product, Inventory, Cart, Cart_Item, Customer, Order, Order_Item, Payment and Delivery, showing primary keys, foreign keys and relationship cardinalities',
        caption: 'ER diagram: customers, products, inventory, carts, orders, payments and delivery',
      },
      {
        src: '/projects/ecommerce-db/sp-buy-item.png',
        alt: 'PL/SQL stored procedure sp_buy_item that locks the inventory row with SELECT FOR UPDATE WAIT 30, rolls back and raises an out-of-stock error if stock is insufficient, otherwise reduces quantity on hand and commits',
        caption: 'Concurrency control: stored procedure using a row lock (SELECT … FOR UPDATE), ROLLBACK and COMMIT',
      },
      {
        src: '/projects/ecommerce-db/inventory-test-script.png',
        alt: 'SQL script that creates an inventory table with a CHECK constraint keeping quantity on hand at zero or above, inserts a product with one unit in stock, and runs updates and a select with COMMIT to set up the concurrency test',
        caption: 'Test setup: inventory table with a CHECK constraint and committed updates',
      },
      {
        src: '/projects/ecommerce-db/execution-plan.png',
        alt: 'Oracle execution plan output for a product search query filtered by category and product name and limited to the first 20 rows, showing a full table access on PRODUCT followed by a window sort, with actual rows, time and buffer statistics',
        caption: 'Query optimization: execution plan analysis with GATHER_PLAN_STATISTICS',
      },
    ],
    links: { github: null, demo: null },
  },
  {
    slug: 'barethrift',
    title: 'BareThrift',
    subtitle: 'E-commerce Website',
    dates: 'Oct 2025 – Jan 2026',
    status: 'Completed',
    context: 'Academic project',
    summary:
      'An e-commerce website built with React that provides an online platform for browsing and purchasing products.',
    overview:
      'BareThrift is an e-commerce website developed with React. It provides an online platform for browsing and purchasing products, built from reusable frontend components.',
    purpose: 'Provide an online platform for browsing and purchasing products.',
    contribution: [
      'Developed an e-commerce website using React to provide an online platform for browsing and purchasing products.',
      'Created reusable frontend components to structure website content and present product information.',
      'Designed user interface elements to support website navigation and improve the overall shopping experience.',
    ],
    keyWork: [
      'Reusable React components for structuring content',
      'Product information presentation',
      'Navigation and shopping-experience UI elements',
    ],
    tech: ['React', 'JavaScript', 'HTML', 'CSS'],
    images: [
      {
        src: '/projects/barethrift/home.png',
        alt: 'BareThrift homepage with a navigation bar for Shop, Men, Women and Kids, a Login button and cart icon, and a hero banner reading Discover Your Style, Curated Vintage and Thrift for Every Style',
        caption: 'Homepage with navigation bar and hero banner',
      },
      {
        src: '/projects/barethrift/product-listing.png',
        alt: 'BareThrift Women category page showing a grid of thrift clothing product cards, each with a photo, product name and price',
        caption: 'Product listing: category page built from reusable product cards',
      },
      {
        src: '/projects/barethrift/product-detail.png',
        alt: 'BareThrift product detail page for Cute Blue Dress priced at RM 25.99, with description, category, sub-category, sizes, condition and an Add to Cart button',
        caption: 'Product detail page',
      },
      {
        src: '/projects/barethrift/shopping-bag.png',
        alt: 'BareThrift shopping bag page listing two items with prices, quantities and Remove buttons, next to a summary of subtotal, shipping and total with a Checkout button',
        caption: 'Shopping bag with order total',
      },
      {
        src: '/projects/barethrift/checkout.jpg',
        alt: 'BareThrift checkout page with delivery address, a note for admin, payment method selection with bank options, a limited-time add-on offer, and an order summary with a Place Order button',
        caption: 'Checkout page interface',
      },
    ],
    links: { github: null, demo: null },
  },
  {
    slug: 'nextgen-it',
    title: 'NextGen IT',
    subtitle: 'IT Consultancy and Software House Website',
    dates: 'Dec 2025 – Jan 2026',
    status: 'Completed',
    context: 'Academic project',
    summary:
      'A company website built with React to showcase IT consultancy services and software development solutions.',
    overview:
      'NextGen IT is a company website developed with React for an IT consultancy and software house. It presents company information and service offerings across structured pages.',
    purpose: 'Showcase IT consultancy services and software development solutions.',
    contribution: [
      'Developed a company website using React to showcase IT consultancy services and software development solutions.',
      'Designed and structured website pages to present company information and service offerings.',
      'Implemented frontend components to create a consistent and user-friendly browsing experience.',
    ],
    keyWork: [
      'Page structure for company information and service offerings',
      'Frontend components for a consistent browsing experience',
    ],
    tech: ['React', 'JavaScript', 'HTML', 'CSS'],
    images: [
      {
        src: '/projects/nextgen-it/home.png',
        alt: 'NextGen IT homepage with a navigation bar for About Us, Services, Portfolio, Feedback and Contact Us, a Consult Now button, and a hero section headed Professional Web Design and Mobile App Development in Malaysia with Our Services and View Portfolio buttons beside an office photo',
        caption: 'Homepage with navigation bar and hero section',
      },
      {
        src: '/projects/nextgen-it/services.png',
        alt: 'NextGen IT Solutions We Provide section with four service cards: Custom Website Design, iOS and Android Apps, IT Strategy and Consulting, and Secure Cloud Migration, each with an icon, short description and Learn More link',
        caption: 'Services section built from reusable service cards',
      },
      {
        src: '/projects/nextgen-it/contact.png',
        alt: 'NextGen IT Contact page with location and email details on the left and a contact form on the right with name, email, service selection and project message fields and a Send Message button',
        caption: 'Contact page with enquiry form layout',
      },
    ],
    links: { github: null, demo: null },
  },
  {
    slug: 'rentify',
    title: 'Rentify',
    subtitle: 'Car Rental Management System',
    dates: 'Nov 2025 – Jan 2026',
    status: 'Completed',
    context: 'Team academic project',
    summary:
      'A car rental management application built with Oracle APEX, with database modules and report generation.',
    overview:
      'Rentify is a car rental management application developed using Oracle APEX. I worked on its database-related modules and contributed to database operations and report generation.',
    purpose: 'Support car rental management activities.',
    contribution: [
      'Developed a car rental management application using Oracle APEX.',
      'Worked on database-related modules involving customer reviews, maintenance activities, spare parts and supplier information.',
      'Contributed to database operations and report generation to support car rental management activities.',
    ],
    keyWork: [
      'Customer reviews module',
      'Maintenance activities module',
      'Spare parts and supplier information modules',
      'Report generation',
    ],
    tech: ['Oracle APEX', 'Oracle Database', 'SQL'],
    images: [
      {
        src: '/projects/rentify/maintenance-cost-report.png',
        alt: 'Rentify Maintenance Cost Report in Oracle APEX listing maintenance records with ID, date, cost in RM, action taken, vehicle and staff, with a total cost row',
        caption: 'Maintenance cost report with total cost',
      },
      {
        src: '/projects/rentify/supplier-activation-report.png',
        alt: 'Rentify Supplier Activation Report in Oracle APEX joining suppliers with their spare parts, showing supplier ID and name, part ID, name and type, quantity, availability and active or inactive supplier status',
        caption: 'Supplier activation report: suppliers, their spare parts and status',
      },
      {
        src: '/projects/rentify/maintenance-form.png',
        alt: 'Rentify Maintenance Activity Form in Oracle APEX with required fields for maintenance date, vehicle ID, staff ID, action taken and maintenance cost',
        caption: 'Maintenance activity form',
      },
      {
        src: '/projects/rentify/spare-parts-form.png',
        alt: 'Rentify Spare Parts Management Form in Oracle APEX with fields for part name, part type, availability, quantity available, unit price and supplier ID',
        caption: 'Spare parts management form',
      },
      {
        src: '/projects/rentify/customer-review-form.png',
        alt: 'Rentify Customer Review Form in Oracle APEX with required fields for review date, review type, customer ID and vehicle ID',
        caption: 'Customer review form',
      },
    ],
    links: { github: null, demo: null },
  },
];

export const experience = [
  {
    role: 'F&B Service Crew',
    org: '4Fingers Crispy Chicken',
    dates: 'Jul 2026 – Oct 2026',
    points: [
      'Provided customer service and handled customer enquiries in a fast-paced environment.',
      'Maintained food hygiene standards while collaborating with team members to ensure smooth daily operations.',
    ],
  },
  {
    role: 'Sales Assistant',
    org: 'Home Furniture Shop',
    dates: 'Jun 2024 – Sep 2024',
    points: [
      'Assisted customers in selecting suitable mattresses, pillows, bolsters and bed frames based on their needs.',
      'Explained product features and benefits to support customers in making purchasing decisions.',
    ],
  },
];

export const leadership = [
  {
    role: 'Secretary',
    org: 'Karnival Keusahawanan & Kerjaya Pulau Pinang (3KPP26)',
    dates: 'Aug 2026 – Present',
    points: [
      'Coordinated meeting minutes, official correspondence and letters to external organisations and stakeholders.',
      'Tracked secretariat attendance and coordinated departmental progress to support event preparations.',
      'Oversaw departmental progress, particularly the Stage Management & Activities (PEPA) department, to ensure tasks were completed according to schedule.',
    ],
    image: {
      src: '/leadership/secretary-glow-paint-run.jpg',
      alt: 'Large group photo of the event committee in matching black and orange shirts, standing and seated in front of a stage screen reading Glow Paint Run 2026',
      caption: 'Committee photo at Glow Paint Run 2026',
    },
  },
  {
    role: 'Head of Department, Stage Management & Activities (PEPA)',
    org: '3KPP26',
    dates: 'Feb 2026 – Jul 2026',
    points: [
      'Prepared and managed the three-day event itinerary, coordinating approved activities and stage programmes.',
      'Delegated tasks to department members and supervised on-ground operations during event days.',
      'Tracked and calculated revenue generated from departmental activities.',
      'Coordinated with performing artists to ensure smooth stage performances and event transitions.',
    ],
    image: {
      src: '/leadership/pepa-koridor-niaga.jpg',
      alt: 'Committee members in matching teal event shirts posing on stage with performing artists, in front of a large screen showing the Koridor Niaga 2026 line-up',
      caption: 'With the team and performing artists on stage at Koridor Niaga 2026',
    },
  },
];

export const awards = [
  {
    title: "Dean's List Award",
    org: 'Universiti Sains Malaysia (USM)',
    detail: 'Semester I, Academic Session 2025/2026',
    image: {
      src: '/awards/deans-list.jpg',
      alt: 'Nurul Ain Farhana smiling and holding her Sijil Dekan (Dean\'s List certificate) on the USM campus',
      caption: "Receiving my Dean's List certificate (Sijil Dekan)",
      width: 640,
      height: 800,
    },
  },
  {
    title: 'Athlete',
    org: 'SUKAPPS (Sukan Antara Pusat Pengajian Sains) 2026',
    detail: '2026',
    icon: 'medal',
    points: [
      'Represented my academic school as a participant in the Mixed Frisbee Indoor competition.',
      'Collaborated with teammates and demonstrated teamwork and sportsmanship throughout the competition.',
      'Achieved 2nd Place in the Mixed Frisbee Indoor competition.',
    ],
    image: {
      src: '/awards/sukapps-frisbee.jpg',
      alt: 'Mixed frisbee team of ten students in an indoor sports hall, smiling and holding up their medals',
      caption: 'Mixed Frisbee Indoor team with our 2nd place medals',
      width: 720,
      height: 576,
    },
  },
];
