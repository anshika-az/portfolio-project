# Project Constitution: Portfolio Project

## 1. Vision & Purpose
A modern, responsive portfolio website for Arjun Sharma, showcasing technical skills and projects using Atomic Design principles.

## 2. Technology Stack
- **Framework**: React 19
- **Language**: TypeScript 5.7+
- **Build Tool**: Vite 8.0+
- **Styling**: TailwindCSS 4.1+, DaisyUI 5.0
- **Animation**: GSAP 3.12+
- **Forms**: React Hook Form + Yup
- **Email**: EmailJS
- **Icons**: React Icons (Lucide, FontAwesome)

## 3. Architecture: Atomic Design
The project strictly follows Brad Frost's Atomic Design methodology.
- **Atoms**: Basic building blocks (Buttons, Inputs, Icons).
- **Molecules**: Simple groups of atoms (Search box, Nav item).
- **Organisms**: Complex UI sections (Navbar, Hero, Footer).
- **Templates**: Page-level layout structures.
- **Pages**: Instances of templates with real content.

## 4. Directory Structure
```
src/
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   ├── templates/
│   └── pages/
├── data/
├── hooks/
├── styles/
├── utils/
└── assets/
```

## 5. Coding Standards
- **Components**: Functional components with TypeScript interfaces for props.
- **Styling**: Utility-first with TailwindCSS. Use `className` prop.
- **Naming**:
    - Components: PascalCase (e.g., `SkillCard.tsx`)
    - Files: PascalCase for components, camelCase for utilities/hooks.
    - Interfaces: PascalCase (e.g., `ButtonProps`).
- **State**: Use local state (`useState`) where possible. Lift state only when necessary.
- **Type Safety**: Strict mode enabled. No `any` types unless absolutely necessary.

## 6. Design System
- **Theme**: Professional Blue (`#3B82F6`) with gradient accents.
- **Modes**: Light and Dark mode support (via DaisyUI themes).
- **Typography**: Inter (Headings/Body), Fira Code (Code).
- **Breakpoints**: Mobile First (320px -> 1920px+).

## 7. Development Workflow
- **Mobile First**: Design for mobile, then scale up.
- **Component-Driven**: Build atoms first, then molecules, then organisms.
- **Testing**: Storybook for component isolation.
