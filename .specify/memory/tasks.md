# Active Tasks

## Phase 1: Setup & Configuration
- [x] Install dependencies: `tailwindcss`, `daisyui`, `gsap`, `react-icons`, `react-hook-form`, `yup`, `@emailjs/browser`, `lucide-react`
- [x] Initialize TailwindCSS and configure `tailwind.config.js` with DaisyUI and custom colors
- [x] Create directory structure for Atomic Design: `src/components/{atoms,molecules,organisms,templates,pages}`
- [x] Create directory structure for utilities: `src/{data,hooks,styles,utils,assets}`
- [x] Configure global styles in `src/index.css` (or `src/styles/globals.css`)

## Phase 2: Atomic Design - Atoms
- [x] Create `Button` component (variants: primary, secondary, outline, ghost)
- [x] Create `Typography` component (headings, paragraphs, code)
- [x] Create `Icon` component (wrapper for icons)
- [x] Create `Badge` component (skills, tags)
- [x] Create `Input` and `Textarea` components
- [x] Create `Avatar` component
- [x] Create `Card` container component
- [x] Create `ThemeToggle` switch component (Atom/Molecule boundary, but basic switch is Atom)

## Phase 3: Atomic Design - Molecules
- [ ] Create `SkillCard` (Icon + Name + Proficiency Badge)
- [ ] Create `SocialLinks` (Group of Icon Links)
- [ ] Create `ProjectTag` (Badge + Text)
- [ ] Create `NavItem` (Navigation Link)
- [ ] Create `FormField` (Label + Input + Error Message)
- [ ] Create `StatCard` (Icon + Number + Label)

## Phase 4: Atomic Design - Organisms
- [ ] Create `Navbar` (Logo + NavItems + ThemeToggle + MobileMenu)
- [ ] Create `Hero` section (Typing effect, CTA buttons, Background)
- [ ] Create `About` section (Bio, Avatar, Stats, Tech Stack)
- [ ] Create `SkillsGrid` (Categorized SkillCards)
- [ ] Create `ProjectCard` (Image, Details, Tags, Links) and `ProjectsSection` grid
- [ ] Create `Timeline` (Experience/Education items)
- [ ] Create `ContactForm` (FormFields + Validation + EmailJS)
- [ ] Create `Footer`

## Phase 5: Templates & Pages
- [ ] Create `HomeTemplate` (Layout structure for the single page)
- [ ] Create `HomePage` (Assemble organisms into the template)
- [ ] Set up `App.tsx` to render `HomePage`

## Phase 6: Integration & Content
- [ ] Create data files in `src/data/` (`projects.ts`, `skills.ts`, `about.ts`, `experience.ts`)
- [ ] Populate components with real data from PRD
- [ ] Implement GSAP animations (Hero typing, ScrollTrigger for sections)
- [ ] Implement EmailJS integration for Contact Form

## Phase 7: Final Polish
- [ ] Verify Responsive Design (Mobile, Tablet, Desktop)
- [ ] Test Dark/Light mode consistency
- [ ] Audit Accessibility (ARIA labels, contrast)
- [ ] Optimize Performance (Lazy loading images)
