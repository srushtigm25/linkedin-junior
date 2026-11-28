/**
 * DEMONSTRATION DATA. These are illustrative examples, not real or active listings.
 * Organization names are placeholders. Replace with approved, verified listings before launch.
 *
 * Field guide:
 *  id          unique slug
 *  category    one of: Internship, Youth Employment, Volunteer, Scholarship, Apprenticeship,
 *              Summer Program, Competition, Community
 *  mode        In-person | Remote | Hybrid
 *  grades      eligibility text shown to users; gradeMin/gradeMax used for filtering (6 to 12, 13 = post-HS)
 *  deadline    YYYY-MM-DD
 *  pathways    career pathway ids from careers.js (links listings to pathways)
 *  applyUrl    official application link (blank in demo)
 *  verified    false until staff confirm the listing with the provider
 */
window.LJ_OPPORTUNITIES = [
  {
    id: "web-dev-intern", title: "Junior Web Development Intern", org: "Sample Tech Studio",
    category: "Internship", location: "Sacramento, CA", mode: "Hybrid",
    grades: "Grades 10 to 12", gradeMin: 10, gradeMax: 12, deadline: "2027-01-15",
    description: "Help build and test pages for small business websites alongside a mentor developer.",
    details: "Interns work 6 to 8 hours per week on HTML, CSS and accessibility testing, and present a final project at the end of the term.",
    skills: ["HTML & CSS", "Teamwork", "Problem solving"], pathways: ["tech"], applyUrl: "", verified: false
  },
  {
    id: "ev-shop-apprentice", title: "EV Technician Shop Apprentice", org: "Example Auto Training Center",
    category: "Apprenticeship", location: "West Sacramento, CA", mode: "In-person",
    grades: "Ages 16+", gradeMin: 11, gradeMax: 13, deadline: "2027-02-01",
    description: "Hands-on introduction to electric vehicle systems, safety and diagnostics.",
    details: "A supervised, safety-first program covering battery basics, diagnostic tools and shop procedures. Proof of guardian consent required for minors.",
    skills: ["Mechanical aptitude", "Safety awareness", "Electronics basics"], pathways: ["auto", "engineering"], applyUrl: "", verified: false
  },
  {
    id: "stem-scholarship", title: "Future Innovators STEM Scholarship", org: "Sample Community Foundation",
    category: "Scholarship", location: "California", mode: "Remote",
    grades: "Grade 12", gradeMin: 12, gradeMax: 12, deadline: "2027-03-01",
    description: "A scholarship for graduating seniors planning to study a STEM field.",
    details: "Applicants submit a short essay about a problem they want to solve with science or technology, plus one recommendation.",
    skills: ["Writing", "STEM interest"], pathways: ["tech", "ai-data", "engineering", "health"], applyUrl: "", verified: false
  },
  {
    id: "library-tech-volunteer", title: "Library Tech Help Volunteer", org: "Example Public Library",
    category: "Volunteer", location: "Sacramento, CA", mode: "In-person",
    grades: "Grades 8 to 12", gradeMin: 8, gradeMax: 12, deadline: "2026-12-20",
    description: "Help community members use computers, phones and online services.",
    details: "Volunteers commit to two Saturday shifts per month and receive training in patient, clear communication.",
    skills: ["Communication", "Digital literacy", "Patience"], pathways: ["tech"], applyUrl: "", verified: false
  },
  {
    id: "youth-hackathon", title: "Youth Civic Hackathon", org: "Sample Civic Tech Group",
    category: "Competition", location: "Online", mode: "Remote",
    grades: "Grades 7 to 12", gradeMin: 7, gradeMax: 12, deadline: "2027-01-30",
    description: "A weekend challenge to design apps that solve neighborhood problems.",
    details: "Teams of 2 to 4 build a prototype over one weekend. No experience required; beginner workshops are offered on day one.",
    skills: ["Creativity", "Coding", "Presenting"], pathways: ["tech", "ai-data", "design"], applyUrl: "", verified: false
  },
  {
    id: "summer-robotics", title: "Summer Robotics Camp", org: "Example Engineering Academy",
    category: "Summer Program", location: "Davis, CA", mode: "In-person",
    grades: "Grades 6 to 9", gradeMin: 6, gradeMax: 9, deadline: "2027-04-15",
    description: "Two weeks of building and programming robots in small teams.",
    details: "Campers design, wire and program a robot for a final showcase. Scholarships listed as available in this example.",
    skills: ["Engineering design", "Coding", "Teamwork"], pathways: ["engineering", "tech"], applyUrl: "", verified: false
  },
  {
    id: "retail-associate", title: "Part-Time Youth Store Associate", org: "Sample Neighborhood Market",
    category: "Youth Employment", location: "Sacramento, CA", mode: "In-person",
    grades: "Ages 16+", gradeMin: 11, gradeMax: 13, deadline: "2027-01-10",
    description: "A first job opportunity with flexible after-school hours.",
    details: "Customer service, stocking and register training. Work permit required for minors under California law.",
    skills: ["Customer service", "Reliability", "Money handling"], pathways: ["business", "finance"], applyUrl: "", verified: false
  },
  {
    id: "teen-entrepreneur", title: "Teen Business Pitch Challenge", org: "Example Small Business Center",
    category: "Competition", location: "Sacramento, CA", mode: "Hybrid",
    grades: "Grades 9 to 12", gradeMin: 9, gradeMax: 12, deadline: "2027-02-20",
    description: "Develop a business idea and pitch it to a panel of local business owners.",
    details: "Participants attend three coaching sessions on customers, pricing and pitching before the final event.",
    skills: ["Public speaking", "Business planning", "Creativity"], pathways: ["business", "finance"], applyUrl: "", verified: false
  },
  {
    id: "media-intern", title: "Youth Media & Design Internship", org: "Sample Creative Agency",
    category: "Internship", location: "Online", mode: "Remote",
    grades: "Grades 11 to 12", gradeMin: 11, gradeMax: 12, deadline: "2027-01-25",
    description: "Create social graphics and short videos for community nonprofits.",
    details: "Interns learn basic design principles and video editing, building three portfolio pieces.",
    skills: ["Graphic design", "Video editing", "Storytelling"], pathways: ["design"], applyUrl: "", verified: false
  },
  {
    id: "health-explorers", title: "Health Careers Explorer Program", org: "Example Regional Health Network",
    category: "Summer Program", location: "Sacramento, CA", mode: "In-person",
    grades: "Grades 10 to 12", gradeMin: 10, gradeMax: 12, deadline: "2027-03-15",
    description: "Shadow professionals and explore careers in nursing, lab science and health IT.",
    details: "Weekly sessions with hospital staff, CPR certification, and a career panel. Guardian consent required.",
    skills: ["Science", "Empathy", "Communication"], pathways: ["health"], applyUrl: "", verified: false
  },
  {
    id: "park-cleanup", title: "Community Garden & Park Crew", org: "Sample Neighborhood Association",
    category: "Community", location: "Sacramento, CA", mode: "In-person",
    grades: "All grades", gradeMin: 6, gradeMax: 13, deadline: "2026-12-31",
    description: "Monthly volunteer days improving local green spaces.",
    details: "Volunteers earn service hours and learn about community planning and sustainability.",
    skills: ["Teamwork", "Leadership", "Reliability"], pathways: ["trades"], applyUrl: "", verified: false
  },
  {
    id: "data-camp", title: "Intro to Data Science Bootcamp", org: "Example University Outreach",
    category: "Summer Program", location: "Online", mode: "Remote",
    grades: "Grades 9 to 12", gradeMin: 9, gradeMax: 12, deadline: "2027-04-01",
    description: "Learn to explore real public datasets and tell stories with charts.",
    details: "Four weeks of live online sessions using spreadsheets and beginner Python. Laptop loaner program listed in this example.",
    skills: ["Spreadsheets", "Python basics", "Critical thinking"], pathways: ["ai-data"], applyUrl: "", verified: false
  }
];
