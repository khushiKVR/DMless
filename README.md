# DMless - Modern SaaS Recruitment Platform

## 🚀 Overview

DMless is a futuristic, space-themed SaaS application designed for recruiters to screen candidates before they reach their DMs on LinkedIn and Instagram. Built with React, TypeScript, Tailwind CSS, and Motion (formerly Framer Motion).

## 🎨 Design System

### Color Palette
- **Electric Blue**: `#3B82F6`
- **Neon Purple**: `#8B5CF6`
- **Cyan Glow**: `#22D3EE`
- **Dark Space Background**: `#0B0F1A`

### Typography
- **Headings**: Poppins (300-900)
- **Body Text**: Inter (300-900)

### Components
- Glassmorphism cards with backdrop blur
- Gradient buttons with glow effects
- Animated star particles
- Floating planet elements
- Smooth hover animations
- Micro-interactions

## 📁 Project Structure

```
/src
  /app
    /components
      - Button.tsx          # Reusable button with variants
      - GlassCard.tsx       # Glassmorphism card component
      - Input.tsx           # Input field with focus effects
      - Textarea.tsx        # Textarea with glow effects
      - StatsCard.tsx       # Dashboard statistics cards
      - Navbar.tsx          # Top navigation bar
      - Sidebar.tsx         # Dashboard sidebar navigation
      - StarField.tsx       # Animated star particles
      - FloatingPlanets.tsx # Floating cosmic elements
      - DarkModeToggle.tsx  # Space-themed dark mode toggle
      - Modal.tsx           # Modal dialog component
      - LoadingSpinner.tsx  # Cosmic loading spinner
      - index.ts            # Component exports
    /pages
      - Landing.tsx         # Homepage with hero section
      - LoginSignup.tsx     # Authentication page
      - Dashboard.tsx       # Recruiter dashboard
      - CreateHiringLink.tsx # Create screening link page
      - CandidateApplication.tsx # Candidate application form
    - App.tsx               # Main app with routing
  /styles
    - fonts.css             # Google Fonts imports
    - index.css             # Global styles & scrollbar
    - tailwind.css          # Tailwind directives
    - theme.css             # Theme variables
```

## 🌟 Features

### 1. Landing Page
- Hero section with galaxy background
- Feature showcase cards
- Benefits section
- Call-to-action sections
- Animated star particles
- Floating planets

### 2. Authentication
- Login/Signup toggle
- Glassmorphism form card
- Social login options (Google, GitHub)
- Glowing input borders on focus
- Split layout with space illustration

### 3. Recruiter Dashboard
- Sidebar navigation
- Statistics cards (Total, Knocked Out, Shortlisted)
- Candidate table with actions
- Download resume functionality
- Search functionality
- Profile avatar

### 4. Create Hiring Link
- Job details form
- Multiple MCQ creation (up to 5)
- Option selector with radio buttons
- Correct answer marking
- Link generation and copy
- Glassmorphism cards

### 5. Candidate Application
- Job description display
- 5 MCQ questions
- Animated radio button selections
- Resume upload (for shortlisted)
- Success/rejection states
- Cosmic animations

## 🎭 Animation Features

- Page transitions with Motion
- Hover effects on buttons and cards
- Scale animations on interactive elements
- Rotating loading spinner
- Floating planet animations
- Star particle twinkling
- Smooth scroll behavior

## 🎨 Design Features

- **Glassmorphism**: Backdrop blur with transparency
- **Gradient Accents**: Blue → Purple → Cyan
- **Glow Effects**: Box shadows with color blur
- **8px Grid System**: Consistent spacing
- **Responsive Design**: Mobile, Tablet, Desktop
- **Dark Theme**: Deep navy space background

## 🛠️ Technologies

- **React 18.3.1**: UI framework
- **TypeScript**: Type safety
- **Tailwind CSS v4**: Utility-first CSS
- **Motion**: Animation library
- **React Router v7**: Client-side routing
- **Lucide React**: Icon library
- **Vite**: Build tool

## 🚦 Routes

- `/` - Landing page
- `/login` - Login/Signup page
- `/dashboard` - Recruiter dashboard
- `/create-link` - Create hiring link
- `/apply/:linkId` - Candidate application page

## 💡 Usage

### Creating a Hiring Link
1. Navigate to "Create Link" in the dashboard
2. Enter job title and description
3. Add up to 5 screening questions
4. Select correct answers for each question
5. Click "Publish & Copy Link"
6. Share the link with candidates

### Reviewing Candidates
1. Go to Dashboard
2. View statistics cards
3. Review shortlisted candidates in the table
4. Download resumes
5. View detailed candidate information

## 🎯 Key Components

### Button Component
```tsx
<Button variant="glow" size="lg" onClick={handleClick}>
  Click Me
</Button>
```
Variants: primary, secondary, ghost, glow

### GlassCard Component
```tsx
<GlassCard glow hover>
  <YourContent />
</GlassCard>
```

### Input Component
```tsx
<Input
  label="Email"
  placeholder="Enter email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

## 🎨 Custom Styling

- Custom scrollbar with gradient
- Selection styling with blue glow
- Smooth scroll behavior
- Responsive breakpoints
- Glass morphism effects
- Neon glow shadows

## 📱 Responsive Design

- Mobile: Single column layout
- Tablet: Adjusted grid and spacing
- Desktop: Full feature set with sidebar

## 🌌 Theme Elements

- Animated starfield background
- Floating gradient planets
- Galaxy imagery from Unsplash
- Blur and glow effects
- Cosmic color gradients
- Space-inspired iconography

---

Built with 💫 in the cosmos by DMless Team
