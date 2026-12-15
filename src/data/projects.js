// Projects shown on the Home and Work pages, and on each project's detail page (/work/:slug).
// Text in [brackets] is a placeholder — replace it with the real details.
// A shot is either a label (shows a placeholder) or { label, img } to show a screenshot.
// Desktop screenshots fill the slide; add mobile: true for a phone screenshot.
import nexuxMobile from '../assets/images/nexuximg.webp'
import nexuxhome from '../assets/images/nexuxhome.webp'
import nexuxservices from '../assets/images/nexuxservices.webp'
import nexuxinsights from '../assets/images/nexuxinsights.webp'
import scHome from '../assets/images/sportsconnecthome.webp'
import scAthletes from '../assets/images/sportsconnect2.webp'
import scRecruiters from '../assets/images/sportsconnect3.webp'
import scMobile from '../assets/images/scmobile.webp'
import lrHome from '../assets/images/ledgerockhome.webp'
import lrLiving from '../assets/images/ledgerock2.webp'
import lrContact from '../assets/images/ledgerock3.webp'
import lrMobile from '../assets/images/ledgerockmobile.webp'
import pgHome from '../assets/images/philgoodhome.webp'
import pgMobile from '../assets/images/philgoodmobile.webp'
import pgGallery from '../assets/images/philgoodgallery.webp'
import pgContact from '../assets/images/philgoodcontact.webp'
import akHome from '../assets/images/aklasshome.webp'
import akMobile from '../assets/images/aklassmobile.webp'
import akApartment from '../assets/images/aklassapartment.webp'
import akBooking from '../assets/images/aklassbooking.webp'
import nkCover from '../assets/images/nexkudicover.webp'
import nkDashboard from '../assets/images/nexkudidashboard.webp'
import nkTransactions from '../assets/images/nexkuditransactions.webp'
import nkReports from '../assets/images/nexkudireports.webp'
import ddHome from '../assets/images/deardecemberhome.webp'
import ddWall from '../assets/images/deardecemberwall.webp'
import ddShare from '../assets/images/deardecembershare.webp'
import ddMobile from '../assets/images/deardecembermobile.webp'
import drcHome from '../assets/images/drchome.webp'
import drcEvents from '../assets/images/drcevents.webp'
import drcRecap from '../assets/images/drcrecap.webp'
import drcMobile from '../assets/images/drcmobile.webp'
import owHome from '../assets/images/owurakuhome.webp'
import owProjects from '../assets/images/owurakuprojects.webp'
import owExperience from '../assets/images/owurakuexperience.webp'
import owMobile from '../assets/images/owurakumobile.webp'
import elHome from '../assets/images/emmanuellahome.webp'
import elWork from '../assets/images/emmanuellawork.webp'
import elProjects from '../assets/images/emmanuellaprojects.webp'
import elMobile from '../assets/images/emmanuellamobile.webp'

export const projects = [
  {
    slug: 'sportsconnect', name: 'SportsConnect', client: 'Student-athlete recruitment', cat: 'product', type: 'Platform', mono: 'Sc', tint: '#0F7A52',
    desc: 'Recruitment platform connecting Ghanaian student-athletes with opportunities.', stack: ['React', 'Tailwind', 'Node.js', 'Express'],
    tagline: 'Connecting Ghanaian student-athletes with recruiters and opportunities.',
    role: 'UI/UX design, frontend & backend development', year: '2025',
    shots: [
      { label: 'Home', img: scHome },
      { label: 'For athletes', img: scAthletes },
      { label: 'For recruiters', img: scRecruiters },
      { label: 'Mobile view', img: scMobile, mobile: true },
    ],
    story: [
      { label: 'Challenge', title: 'Talented student-athletes were hard for recruiters to find.', body: 'Student-athletes in Ghana needed a way to show their talent and get in front of schools, scouts and programmes — and recruiters needed a simple way to discover them.' },
      { label: 'Approach', title: 'Clear profiles and easy discovery.', body: 'I designed the UI and built both ends: a React and Tailwind frontend with athlete dashboards, profiles, search and filters, and a Node.js and Express REST API with the data model and authentication behind profiles and recruitment.' },
    ],
  },
  {
    slug: 'philgood-homes', name: 'PhilGood Homes', client: 'East Legon Hills, Accra', cat: 'booking', type: 'Booking', mono: 'Pg', tint: '#5B3FA0',
    desc: 'Short-stay apartment booking site with availability and enquiries.', stack: ['React', 'Tailwind'],
    tagline: 'Short-stay apartments in East Legon Hills, ready to book.',
    role: 'UI/UX design, frontend & backend development', year: '2026',
    shots: [
      { label: 'Home', img: pgHome },
      { label: 'Apartments', img: pgGallery },
      { label: 'Availability', img: pgContact },
      { label: 'Mobile view', img: pgMobile, mobile: true },
    ],
    story: [
      { label: 'Challenge', title: 'Guests needed a simple way to check availability and get in touch.', body: 'PhilGood Homes wanted its own website where guests could browse the apartments, see when they are free and send an enquiry directly.' },
      { label: 'Approach', title: 'A clean, mobile-first booking experience.', body: 'I designed and built the site end to end — clear apartment listings, detail pages with amenities and pricing, an availability view and the guest booking flow, with the backend that powers them.' },
    ],
  },
  {
    slug: 'dear-december', name: 'Dear December', client: 'Public wall of appreciation', cat: 'product', type: 'Web app', mono: 'Dd', tint: '#E8604F',
    desc: 'A public wall where anyone can thank the people who made their year — a name, a message and a photo, no sign-up.', stack: ['React','Node.js', 'Express', "R2 Cloudflare"],
    tagline: 'Some people made this year worth remembering. Say thank you out loud.',
    role: 'UI/UX design, frontend & backend development', year: '2026',
    shots: [
      { label: 'Home', img: ddHome },
      { label: 'The December Wall', img: ddWall },
      { label: 'Share a moment', img: ddShare },
      { label: 'Mobile view', img: ddMobile, mobile: true },
    ],
    story: [
      { label: 'Challenge', title: 'Thank-yous usually stay private, or never get said.', body: 'At the end of the year people look back on who made it good — a friend, a teacher, a mum, a colleague — but there was no simple, public place to say thank you with a photo. It had to feel warm and personal, and be quick enough that people would actually do it.' },
      { label: 'Approach', title: 'From idea to published in about a minute.', body: 'I designed and built it end to end, including the backend that stores moments and photo uploads. The share flow has three steps — write, preview, share — with a live preview of how the moment will look on the wall and up to two photo uploads. There are no accounts: a display name is remembered on the device. The December Wall shows every moment newest first, with category filters, name search, reactions, a shareable link for each moment and a report option so it stays kind.' },
    ],
  },
  {
    slug: 'nexkudi', name: 'NexKudi', client: 'Small-business money tracker', cat: 'product', type: 'Mobile app', mono: 'Nk', tint: '#0E6E78',
    desc: 'A mobile app for small businesses in Ghana to record sales and expenses, track cash, MoMo and bank balances, and see daily reports.', stack: ['React Native', 'Node.js', 'Express'],
    tagline: 'Sales, expenses and balances across cash, MoMo and bank, in one simple app.',
    role: 'UI/UX design, frontend & backend development', year: '2026',
    shots: [
      { label: 'Overview', img: nkCover },
      { label: 'Dashboard', img: nkDashboard, mobile: true },
      { label: 'Transactions', img: nkTransactions, mobile: true },
      { label: 'Reports', img: nkReports, mobile: true },
    ],
    story: [
      { label: 'Challenge', title: 'Small business owners lose track of where their money goes.', body: 'Shop owners in Ghana take payments in cash, MoMo and bank transfers, often with staff selling on their behalf and patchy internet. Sales, expenses and balances end up spread across notebooks and phone messages, so it is hard to know what came in, what went out and what is left at the end of the day.' },
      { label: 'Approach', title: 'Record a sale in seconds, see the whole day at a glance.', body: 'I designed and built the app end to end — onboarding, recording sales, expenses, other income and transfers, transaction history, reports, staff and settings. Every entry is tagged to the account it moved through, so cash, MoMo and bank balances stay accurate. Entries save offline and sync once without duplicates, owners invite staff with set permissions, and daily reports can be shared as a PDF or a WhatsApp summary.' },
    ],
  },
  {
    slug: 'aklass-luxury-stay', name: 'Aklass Luxury Stay', client: 'Wolverhampton, UK', cat: 'booking', type: 'Booking', mono: 'Ak', tint: '#8A5A22',
    desc: 'Direct-booking website for an entire-home luxury stay in the UK.', stack: ['React', 'Tailwind', 'Node.js', 'Express'],
    tagline: 'A direct-booking home for an entire-home luxury stay in Wolverhampton.',
    role: 'UI/UX design, frontend & backend development', year: '2026',
    shots: [
      { label: 'Home', img: akHome },
      { label: 'The property', img: akApartment },
      { label: 'Booking flow', img: akBooking },
      { label: 'Mobile view', img: akMobile, mobile: true },
    ],
    story: [
      { label: 'Challenge', title: 'Bookings depended on third-party platforms.', body: 'Aklass Luxury Stay wanted its own website so guests could book the property directly.' },
      { label: 'Approach', title: 'Show the property, then make booking easy.', body: 'I designed the UI and built both ends: a gallery-led property page and a step-by-step direct-booking flow in React, plus a Node.js and Express API and data model for properties, availability and bookings, with an admin side for managing listings.' },
    ],
  },
  {
    slug: 'dansoman-run-club', name: 'Dansoman Run Club', client: 'Running community, Accra', cat: 'web', type: 'Community site', mono: 'Dr', tint: '#1A47C4',
    desc: 'The home of a sports, fitness and lifestyle running community in Dansoman, Accra — runs, adventures, gallery and club kit.', stack: ['React', 'React Router'],
    tagline: 'Breathe. Run. Connect. A home online for a Saturday-morning running community.',
    role: 'UI/UX design, frontend & backend development', year: '2026',
    shots: [
      { label: 'Home', img: drcHome },
      { label: 'Adventures & race days', img: drcEvents },
      { label: 'Event recap', img: drcRecap },
      { label: 'Mobile view', img: drcMobile, mobile: true },
    ],
    story: [
      { label: 'Challenge', title: 'A growing club lived in a WhatsApp chat.', body: 'Dansoman Run Club meets every Saturday at 5AM at Cal Bank Dansoman Roundabout and takes trips out of the city, but new runners had nowhere to see what the club is about, when it runs or how to join. The site had to feel as bold and energetic as the club — and keep joining as easy as it already was.' },
      { label: 'Approach', title: 'Bold, photo-led and one tap to join.', body: 'I designed and built the site end to end, frontend and backend, with a big, poster-style look in the club\'s black-and-blue kit colours. It covers the Saturday runs and pace groups, an events page with upcoming and past adventures and a recap for each trip, a photo and video gallery, and a club kit page where you flip each piece to see the back print. Joining is one tap into the WhatsApp run chat — no forms.' },
    ],
  },
  {
    slug: 'owuraku-arhin', name: 'Owuraku Arhin', client: 'Brand strategist, Accra', cat: 'web', type: 'Portfolio site', mono: 'Oa', tint: '#B8693A',
    desc: 'A personal portfolio for a communications and brand strategist — story, experience, education and client work.', stack: ['React', 'Tailwind', 'React Router'],
    tagline: 'Connecting people and brands through story and strategy.',
    role: 'UI/UX design & frontend development', year: '2026',
    shots: [
      { label: 'Home', img: owHome },
      { label: 'Projects & work', img: owProjects },
      { label: 'Experience', img: owExperience },
      { label: 'Mobile view', img: owMobile, mobile: true },
    ],
    story: [
      { label: 'Challenge', title: 'A strategist with big-name clients needed a site that matched them.', body: 'Owuraku works across event planning, digital marketing and client relations, with engagements spanning fintech, energy, pensions, UN agencies and manufacturing. He needed one place that tells his story and presents that work with the polish his clients expect.' },
      { label: 'Approach', title: 'Editorial, warm and easy to scan.', body: 'I designed and built a multi-page site in React and Tailwind with an editorial feel — serif headlines, a warm cream-and-terracotta palette and large portrait photography. Separate pages cover his story, education, professional journey and contact, and the projects page lists each client engagement with its sector, dates and the services he delivered.' },
    ],
  },
  {
    slug: 'emmanuella-aidoo', name: 'Emmanuella Aidoo', client: 'Administrative assistant & business analyst', cat: 'web', type: 'Portfolio site', mono: 'Ea', tint: '#D9649E',
    desc: 'A personal portfolio for an administrative assistant and business analyst — work history, education, projects and a downloadable CV.', stack: ['HTML', 'Tailwind'],
    tagline: 'A clean, simple home for a professional profile and CV.',
    role: 'UI/UX design & frontend development', year: '2026',
    shots: [
      { label: 'Home', img: elHome },
      { label: 'Work history & education', img: elWork },
      { label: 'Projects', img: elProjects },
      { label: 'Mobile view', img: elMobile, mobile: true },
    ],
    story: [
      { label: 'Challenge', title: 'A CV alone did not show the whole picture.', body: 'Emmanuella supports senior management with documentation, reporting and stakeholder communication, and needed a professional online presence that recruiters could find — with her experience, education and real examples of her work, not just a PDF.' },
      { label: 'Approach', title: 'Clear, light and quick to read.', body: 'I designed and built a lightweight three-page site — home, projects and about — with HTML and Tailwind. The home page leads with her introduction and a one-click CV download, then her work history and education; the projects page shows photo-led cards for her work, and every page reads well on a phone.' },
    ],
  },
  {
    slug: 'ledge-rock', name: 'Ledge Rock', client: 'Lakeside development, Missouri', cat: 'web', type: 'Brand + web', mono: 'Lr', tint: '#3F5A3A',
    desc: 'Website and brand for a lakeside land development near Table Rock Lake.', stack: ['React','Node.js', 'Express'],
    tagline: 'Brand and website for a lakeside land development near Table Rock Lake.',
    role: 'Brand, UI/UX design, frontend & backend development', year: '2026',
    shots: [
      { label: 'Home', img: lrHome },
      { label: 'Table Rock Living', img: lrLiving },
      { label: 'Contact', img: lrContact },
      { label: 'Mobile view', img: lrMobile, mobile: true },
    ],
    story: [
      { label: 'Challenge', title: 'A new development needed an identity and a home online.', body: 'Ledge Rock, a lakeside land development in Missouri, needed a brand and a website to introduce the project to buyers.' },
      { label: 'Approach', title: 'Brand and site designed together.', body: 'I created the brand, designed the UI and built the website and its backend, so the look and feel stay consistent from logo to landing page.' },
    ],
  },
  {
    slug: 'nexux', name: 'Nexux', client: 'Marketing technology agency', cat: 'web', type: 'Agency site', mono: 'Nx', tint: '#111111',
    desc: 'The website for Nexux, a marketing technology agency.', stack: ['React', 'Vite', 'Tailwind'],
    tagline: 'A fast, focused website for Nexux, a marketing technology agency.',
    role: 'UI/UX design, frontend & backend development', year: '2026',
    shots: [
      { label: 'Home', img: nexuxhome },
      { label: 'Services', img: nexuxservices },
      { label: 'Insights', img: nexuxinsights },
      { label: 'Mobile view', img: nexuxMobile, mobile: true },
    ],
    story: [
      { label: 'Challenge', title: 'A new agency needed to show what it does.', body: 'Nexux needed a website that explains its services clearly and gives potential clients a reason to get in touch.' },
      { label: 'Approach', title: 'Fast, focused and easy to update.', body: 'I designed and built the site end to end in React, Vite and Tailwind, including an SEO-ready articles system, with reusable sections so new services and work can be added quickly.' },
    ],
  },
]

export const projectHref = (p) => `/work/${p.slug}`

// First desktop and phone screenshots of a project, used as covers on the Work page
const shotImg = (p, mobile) => p.shots.find((s) => typeof s === 'object' && s.img && !!s.mobile === mobile)?.img
export const coverOf = (p) => ({ desktop: shotImg(p, false), mobile: shotImg(p, true) })

const featuredSlugs = ['sportsconnect', 'philgood-homes', 'aklass-luxury-stay']
export const featured = featuredSlugs.map((s) => projects.find((p) => p.slug === s))
