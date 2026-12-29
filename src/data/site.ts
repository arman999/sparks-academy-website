/* ==================================================================
   SPARKS ACADEMY: HOMEPAGE CONTENT
   ------------------------------------------------------------------
   All the words on the homepage live in this file. Edit the text
   between the quotes, save, and push to GitHub; the site updates
   itself. Keep the quotes, commas and brackets as they are.
   ================================================================== */

import type { IconName } from "./icons";

export const site = {
  name: "Sparks Academy Enrichment",
  tagline: "Team Learning Homeschool Enrichment Center",
  description:
    "A joyful project-based learning enrichment center for K–6th graders in Riverside, CA, combining academic excellence with deep character building.",
  url: "https://sparksacademyenrichment.com",
  location: "Riverside, CA",
  phone: "559.905.1237",
  phoneHref: "tel:+15599051237",
  joinPath: "/join",
};

/* ---------- Top navigation (each link scrolls to a section) ---------- */
export const nav = [
  { label: "Vision", href: "/#vision" },
  { label: "Programs", href: "/#programs" },
  { label: "Schedule", href: "/#schedule" },
  { label: "Why Sparks", href: "/#why-sparks" },
  { label: "FAQ", href: "/#faq" },
];

/* ---------- Hero (top of the page) ---------- */
export const hero = {
  eyebrow: "Team Learning Homeschool Enrichment Center · Riverside, CA",
  // The word in `highlight` gets the yellow swash. It must appear in `title`.
    title: "Sparking joy in every child’s heart.",
  highlight: "joy",
  rotatingWords: ["joy", "confidence", "curiosity", "excellence", "teamwork", "kindness", "wonder"],
  subtitle:
    "Sparks Academy Enrichment is a project-based enrichment center for K–6th graders, sparking academic and personal growth through collaboration, hands-on learning, and joy.",
  primaryCta: "Join Sparks Today",
  secondaryCta: { label: "Explore our programs", href: "#programs" },
  facts: [
    { icon: "users", text: "Grades K–6" },
    { icon: "calendar", text: "Fridays & Mondays, 9:30 AM–3 PM" },
    { icon: "mapPin", text: "Riverside, CA" },
  ] satisfies { icon: IconName; text: string }[],
  // Describe the hero photo for screen readers (used once src/assets/hero.jpg exists)
  photoAlt: "Sparks Academy Enrichment students working together on a hands-on project",
  // Floating labels around the hero picture
  orbit: ["Public speaking", "Science", "Entrepreneurship", "Character", "Math", "Cultural studies", "Teamwork", "ELA", "Theater"],
};

/* ---------- Scrolling cards (loop forever, pause on hover) ---------- */
// type "feature" = white card with an icon
// type "quote"   = blue card with a testimonial
export const cards: (
  | { type: "feature"; icon: IconName; text: string }
  | { type: "quote"; text: string; author: string }
)[] = [
  { type: "feature", icon: "mic", text: "Kids develop public speaking skills" },
  { type: "quote", text: "My son gained so much confidence last year", author: "Sparks Mom" },
    { type: "quote", text: "My daughter feels so comfortable here, it's like a second home now.", author: "Sparks Mom" },
  { type: "feature", icon: "sprout", text: "Cultivating the innate talents and abilities of children" },
  { type: "quote", text: "My child came completely out of his shell!", author: "Sparks Mom" },
  {
    type: "quote",
    text: "I love this place because we learn things we can actually use in real life",
    author: "Sparks Student",
  },
  {
    type: "quote",
    text: "My child is now challenging himself at home and tackles harder things. It's really a testament to what you're doing at Sparks.",
    author: "Sparks Mom",
  },
];

/* ---------- Vision & mission ---------- */
export const vision = {
  eyebrow: "Sparks Academy Enrichment vision",
  title: "Sparking academic and personal growth through collaboration, hands-on learning and joy.",
  vision:
    "Our vision is to spark the joy of learning in every child's heart, helping them grow into confident, curious individuals who contribute positively to their families, communities, and the world.",
  mission:
    "Our mission is to empower learners to become excellent team members and challenge themselves through an innovative, student-led enrichment experience. We are committed to fostering academic and personal growth through hands-on projects and interactive activities that support what they are learning at home and through their school.",
  subjects: [
    { icon: "briefcase", label: "Entrepreneurship" },
    { icon: "flask", label: "Applied STEM" },
    { icon: "palette", label: "Creative arts" },
    { icon: "globe", label: "Cultural studies" },
    { icon: "mic", label: "Public speaking" },
    { icon: "heart", label: "Character & life skills" },
  ] satisfies { icon: IconName; label: string }[],
};

/* ---------- What we offer (the two teams) ---------- */
export const teams = {
  eyebrow: "What we offer",
  title: "Two teams, one spark.",
  intro: "Students learn in two teams matched to their grade level, so every child can lead, collaborate and grow.",
  items: [
    {
      name: "Big Sparks Team",
      grades: "Grades 4–6",
      tone: "brand" as const,
      body: "The Big Sparks engage in project-based enrichment applying language arts, cultural studies, science, math, strong character & life skills, and cultivating an entrepreneur-like mindset in every project. The projects and their layered learning are led by the students as much as possible, with the guidance of Sparks facilitators. Students have innate abilities and talents; our unique project-based learning approach gives our kids opportunities to rise to their potential as leaders and collaborators.",
      tags: ["Entrepreneurship", "Leadership", "Life skills", "Arts & Digital arts", "Applied STEM", "Cultural studies", "Public speaking"],
    },
    {
      name: "Little Sparks Team",
      grades: "Grades K–3",
      tone: "spark" as const,
      body: "In Little Sparks, young learners build confidence, communication and leadership skills by helping lead group workshops and collaborative projects. Through hands-on, project-based enrichment, they work together as a team applying reading, writing, science, cultural studies, personal development, entrepreneurship, and Spanish in ways that draw on multiple skills and abilities.",
      tags: ["Entrepreneurship", "Communication skills", "Creative arts", "Personal development", "Conversational Spanish", "Hands-on science", "Reading & writing"],
    },
  ],
};

/* ---------- Schedule, location & enrichment fees ---------- */
export const program = {
  eyebrow: "Schedule, location & enrichment fees",
  title: "Fridays and Mondays are for sparking JOY.",
  schedule: {
    day: "Fridays & Mondays",
    time: "10:00 AM – 3:00 PM",
    note: "Project-based learning",
  },
  character: {
    time: "9:30 – 10:00 AM",
    title: "Mindset & Character Building session",
    body: "Before our project-based learning begins at 10:00 AM, we host a session focused exclusively on character development. This inclusive space welcomes families of all backgrounds to explore the timeless qualities that build strong, ethical, and resilient character.",
    characterTags: ["Integrity", "Courage", "Curiosity", "Generosity", "Truthfulness", "Empathy", "Responsibility", "Focus", "Confidence", "Kindness", "Self-discipline", "Initiative", "Respect", "Patience", "Wisdom", "Teamwork"],
  },
  location: {
    city: "Riverside, CA",
    note: "Questions about the location? Call us anytime.",
  },
   enrichmentFees: [
    { label: "1 session a week enrichment", price: "$150", unit: "per month, per child" },
    { label: "2 sessions a week enrichment", price: "$250", unit: "per month, per child" },
  ],
  peanutFree:
    "Sparks is a peanut-free space. To help keep all learners safe, please make sure all snacks and lunches are peanut-free.",
};

/* ---------- Comparison table ---------- */
export const comparison = {
  eyebrow: "Why Sparks?",
  title: "Learning that fits your child, not the other way around.",
  leftTitle: "Conventional learning",
  rightTitle: "Sparks Academy",
  // Each pair is [left column, right column] on the same row.
  rows: [
    [
      "Every student moves through the same lessons at the same pace, regardless of their readiness or interest",
      "Personalized enrichment experiences that meet every learner at their own pace, unique personal interests, and skill level (whether below, at, or above grade level)",
    ],
    [
      "Passive, textbook-heavy routines that can feel disconnected from real life",
      "Hands-on, student-led project-based sessions that bring learning to life through real-world applications",
    ],
    [
      "Hard tasks and mistakes feel like something to avoid under the fear and pressure of getting the wrong answer",
      "Character and resilience building: embracing challenges, sparking the joy of doing hard things, and stretching ourselves to apply our skills or learn new ones",
    ],
    [
      "A rigid, fixed schedule that leaves little room for curiosity",
      "Real-time adaptive learning experiences that build on each learner’s curiosity, readiness, and natural interests while helping them apply what they are learning at home and through their school",
    ],
  ] as [string, string][],
};

/* ---------- Frequently asked questions ---------- */
// Write [JOIN] to insert a "Join Sparks Today" link, and [PHONE] for the phone number.
export const faq = {
  eyebrow: "FAQ",
  title: "Questions parents ask us",
  items: [
    {
      q: "How do I register and enroll?",
      a: "To join Sparks Academy Enrichment, fill out our registration form: [JOIN]. After you register, one of our coordinators will be happy to call you and answer any follow-up questions. You can also call us at [PHONE].",
    },
    {
      q: "How much are the enrichment fees?",
      a: "Our weekly enrichment sessions are $150 a month per student for one session per week, or $250 a month for two sessions per week (Mondays and Fridays).",
    },
    {
      q: "Will I be able to watch my student during sessions?",
      a: " Sparks Academy Enrichment runs independent, student-focused sessions for both Little Sparks and Big Sparks. Parents are welcome to observe from our designated waiting area, though parents do not participate directly in the workshop activities.",
    },
    {
      q: "Does my child bring lunch?",
      a: "Yes. Please pack a peanut-free lunch for your child, along with a snack for between activities. And don't forget a water bottle for each session.",
    },
    {
      q: "Is your enrichment center aligned with state standards?",
      a: "Yes. Our supplemental enrichment sessions reinforce core academic thinking, communication, character development, and real-world readiness by applying them to hands-on projects. While your charter school’s credentialed teacher (your Homeschool Teacher or Educational Facilitator, often called an HST or EF) leads your child’s independent study plan, we complement their work and make documenting student progress effortless.",
    },
    {
      q: "Do you work with students with special needs?",
      a: "Yes. We welcome learners of all abilities and tailor our instruction to individual needs and family requests, provided students are able to follow center safety and conduct guidelines. Reach out to discuss a customized plan for your child.",
    },
    {
      q: "What homeschool charters are you affiliated with?",
      a: "Several of our parents have recommended us to their charter schools and asked us to apply, so we are currently in the process of becoming an approved educational vendor with a few local charters. If you'd like to request Sparks Academy Enrichment as a vendor with yours, please call us at [PHONE].",
    },
    {
      q: "What is the Mindset & Character Building session at 9:30 AM?",
      // A blank line (\n\n) starts a new paragraph.
      a:
        "Simply put: A morning session designed to nurture strong character, build self-confidence, and foster a can-do mindset, empowering children to discover their greatest potential." +
        "\n\n" +
        "We know mornings look a little different for every family. That's why we open our doors at 9:30 AM, giving you the flexibility to drop off your child anytime between 9:30 and 10:00 AM. Whatever works best for your family's morning routine." +
        "\n\n" +
        "During this window, students participate in a nonsectarian social-emotional learning (SEL) session centered on universal human values and everyday character development, helping students build strong character and a confident, capable mindset. Designed to welcome students from all backgrounds, it sets a grounded, positive tone for the day through reading, discussions, reflections, and practical habits." +
        "\n\n" +
        "Throughout the year, this will be the morning space where students explore core character traits such as integrity, courage, self-discipline, empathy, kindness, generosity, initiative, responsibility, respect, patience, teamwork, confidence, humility, and other qualities, practicing how to apply them in friendships, projects, and daily life.",
    },
  ],
};

/* ---------- Final call to action ---------- */
export const finalCta = {
  title: "Ready to spark the joy of learning?",
  body: "Registration takes about 10–15 minutes. After you register, one of our coordinators will reach out to welcome your family and answer any questions.",
  cta: "Join Sparks Today",
};
