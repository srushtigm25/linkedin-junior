/**
 * Career pathway content. Overviews are general introductions written for this prototype.
 * Review with Code 4 Hood program staff before launch.
 * Links point to free public career resources (pending staff approval).
 */
window.LJ_CAREERS = [
  {
    id: "tech", name: "Software & Technology", icon: "code", color: "#2563EB",
    tagline: "Build the apps, websites and tools people use every day.",
    overview: "Technology careers involve designing, building and maintaining software, websites and computer systems. Roles range from web developers and app builders to IT support and cybersecurity analysts.",
    roles: ["Web Developer", "Software Engineer", "IT Support Specialist", "Cybersecurity Analyst"],
    skills: ["Problem solving", "Coding (HTML, JavaScript, Python)", "Logical thinking", "Collaboration"],
    education: ["High school computer science or coding clubs", "Community college certificates", "Bootcamps", "Bachelor's in Computer Science"],
    projects: ["Build a personal website with HTML and CSS", "Make a simple quiz game in JavaScript", "Fix up an old computer and document the steps"],
    resources: [{ label: "Explore tech careers (CareerOneStop)", url: "https://www.careeronestop.org/" }]
  },
  {
    id: "ai-data", name: "AI & Data Science", icon: "chart", color: "#7C3AED",
    tagline: "Find patterns in data and teach computers to help solve problems.",
    overview: "Data and AI professionals collect, clean and analyze information to answer questions and build smart tools. They work in nearly every industry, from health to sports to city planning.",
    roles: ["Data Analyst", "Data Scientist", "Machine Learning Engineer", "Data Engineer"],
    skills: ["Math and statistics", "Spreadsheets", "Python", "Curiosity and asking good questions"],
    education: ["Statistics and math courses", "Online data courses", "Bachelor's in Data Science, CS or Math"],
    projects: ["Chart your own screen time for a month", "Analyze a public dataset about your city", "Train a simple image classifier with a no-code tool"],
    resources: [{ label: "Occupational Outlook Handbook (BLS)", url: "https://www.bls.gov/ooh/" }]
  },
  {
    id: "engineering", name: "Engineering & Robotics", icon: "gear", color: "#0891B2",
    tagline: "Design machines, structures and systems that move the world.",
    overview: "Engineers apply science and math to design and build things, from bridges and robots to medical devices. Robotics combines mechanical design, electronics and programming.",
    roles: ["Mechanical Engineer", "Robotics Technician", "Civil Engineer", "Electrical Engineer"],
    skills: ["Math and physics", "Design thinking", "Hands-on building", "Persistence"],
    education: ["Robotics teams and maker clubs", "Engineering technology certificates", "Bachelor's in Engineering"],
    projects: ["Build a bridge from craft sticks and test its strength", "Program a microcontroller to blink LEDs", "Join or start a robotics team"],
    resources: [{ label: "Explore engineering careers (My Next Move)", url: "https://www.mynextmove.org/" }]
  },
  {
    id: "auto", name: "Automotive & EV Technology", icon: "bolt", color: "#16A34A",
    tagline: "Service and build the next generation of electric vehicles.",
    overview: "Automotive technicians diagnose and repair vehicles. As electric vehicles grow, technicians increasingly work with batteries, sensors and software alongside traditional mechanics.",
    roles: ["Automotive Technician", "EV Technician", "Diagnostics Specialist", "Fleet Maintenance Tech"],
    skills: ["Mechanical aptitude", "Electrical basics", "Safety practices", "Troubleshooting"],
    education: ["High school auto shop or CTE courses", "Community college automotive programs", "Manufacturer certification programs"],
    projects: ["Learn and explain how a battery stores energy", "Shadow a technician for a day", "Build a small circuit with a motor"],
    resources: [{ label: "Automotive careers (CareerOneStop)", url: "https://www.careeronestop.org/" }]
  },
  {
    id: "business", name: "Entrepreneurship & Business", icon: "rocket", color: "#EA580C",
    tagline: "Turn ideas into products, services and businesses.",
    overview: "Entrepreneurs identify needs and build businesses to meet them. Business careers include marketing, management, sales and operations in companies of every size.",
    roles: ["Small Business Owner", "Marketing Coordinator", "Operations Manager", "Sales Associate"],
    skills: ["Communication", "Creativity", "Planning", "Handling money"],
    education: ["Business or entrepreneurship classes", "Youth business programs", "Associate or Bachelor's in Business"],
    projects: ["Run a small bake sale and track costs and profit", "Write a one-page business plan", "Interview a local business owner"],
    resources: [{ label: "Business career profiles (BLS)", url: "https://www.bls.gov/ooh/" }]
  },
  {
    id: "finance", name: "Finance & Financial Literacy", icon: "coin", color: "#CA8A04",
    tagline: "Understand money, budgeting and how financial systems work.",
    overview: "Finance careers involve managing money for individuals and organizations, including banking, accounting and financial planning. Financial literacy is a valuable life skill for everyone.",
    roles: ["Bank Teller", "Accountant", "Financial Analyst", "Bookkeeper"],
    skills: ["Math", "Attention to detail", "Trustworthiness", "Spreadsheets"],
    education: ["Personal finance classes", "Accounting courses", "Bachelor's in Finance or Accounting"],
    projects: ["Build a monthly budget in a spreadsheet", "Compare two savings accounts", "Track spending for two weeks"],
    resources: [{ label: "Financial literacy lessons (Khan Academy)", url: "https://www.khanacademy.org/college-careers-more/financial-literacy" }]
  },
  {
    id: "design", name: "Digital Media & Design", icon: "palette", color: "#DB2777",
    tagline: "Create visuals, videos and experiences that tell stories.",
    overview: "Digital media careers include graphic design, video production, animation, photography and user experience (UX) design for websites and apps.",
    roles: ["Graphic Designer", "Video Editor", "UX Designer", "Social Media Producer"],
    skills: ["Visual creativity", "Storytelling", "Design software", "Taking feedback"],
    education: ["Art, media or yearbook classes", "Online design courses", "Degrees or certificates in Design or Media"],
    projects: ["Design a poster for a school event", "Edit a one-minute video story", "Redesign your favorite app screen on paper"],
    resources: [{ label: "Arts and design careers (BLS)", url: "https://www.bls.gov/ooh/" }]
  },
  {
    id: "health", name: "Healthcare", icon: "heart", color: "#DC2626",
    tagline: "Help people stay healthy and care for communities.",
    overview: "Healthcare careers range from nurses and medical assistants to lab technicians, therapists and health IT specialists. Many roles offer entry points through certificates.",
    roles: ["Registered Nurse", "Medical Assistant", "Lab Technician", "Health IT Specialist"],
    skills: ["Biology and science", "Empathy", "Communication", "Attention to detail"],
    education: ["Health science courses", "CPR and first aid certification", "Medical assistant certificates", "Nursing or health degrees"],
    projects: ["Get CPR certified", "Research a health career and present it", "Volunteer at a community health event"],
    resources: [{ label: "Healthcare career profiles (My Next Move)", url: "https://www.mynextmove.org/" }]
  },
  {
    id: "trades", name: "Skilled Trades", icon: "tool", color: "#475569",
    tagline: "Build, wire and fix the places where we live and work.",
    overview: "Skilled trades include electricians, plumbers, carpenters, HVAC technicians and welders. Many trades offer paid apprenticeships where you earn while you learn.",
    roles: ["Electrician", "Carpenter", "HVAC Technician", "Welder"],
    skills: ["Hands-on work", "Math and measurement", "Safety", "Reliability"],
    education: ["Shop and CTE courses", "Pre-apprenticeship programs", "Registered apprenticeships"],
    projects: ["Build a small shelf or birdhouse", "Learn to read a tape measure and blueprint", "Talk with a union apprenticeship coordinator"],
    resources: [{ label: "Find apprenticeships (Apprenticeship.gov)", url: "https://www.apprenticeship.gov/" }]
  }
];
