# Ant Design Learning Game - Design Guidelines

## Design Approach

**System-Based Approach**: Ant Design system as primary framework, enhanced with Kahoot-style gamification elements. The interface must be energetic and engaging while maintaining professional polish suitable for banking context.

**Reference Inspiration**: Kahoot's dynamic quiz interface (vibrant, time-pressured, celebratory) combined with Ant Design's enterprise-grade polish and Duolingo's educational progression feedback.

---

## Core Design Principles

1. **Component Showcase First**: Live Ant Design components are the hero of each question screen
2. **Clear Visual Hierarchy**: Question → Component Demo → Answer Options → Timer/Score
3. **Immediate Feedback**: Bold visual confirmation of correct/incorrect answers
4. **Progress Transparency**: Always show question number, score, and remaining time

---

## Layout System

**Spacing Foundation**: Use Ant Design's 8px grid system consistently
- Primary spacing: 8px, 16px, 24px, 32px, 48px
- Container padding: 24px mobile, 48px desktop
- Component gaps: 16px between related elements, 32px between sections

**Screen Structure**:
- Full-screen pages for each state (Start → Question → Results)
- Centered content with max-width of 1200px
- Fixed header with score/question counter (h-16)
- Fixed footer with progress bar (h-2)

---

## Typography

**Font Stack**: Ant Design default (-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto)

**Hierarchy**:
- Game Title: 40px/bold (Start screen)
- Question Text: 28px/semibold
- Component Labels: 20px/medium
- Answer Options: 18px/regular
- Timer/Score: 24px/bold
- Feedback Messages: 22px/medium

---

## Component Library

### Start Screen
- Large welcome card with game title and rules
- Prominent "Start Quiz" button (Ant Design Button, type="primary", size="large")
- Game stats preview (10 questions, 30s each, scoring rules)

### Question Screen Layout
**Top Bar** (fixed):
- Left: Question counter "Question 3/10"
- Center: Current score with icon
- Right: Circular countdown timer (30s visual)

**Main Content** (centered):
- Question card with bold text and question mark icon
- Live component demonstration area (bordered card, min-height 200px)
- Answer grid: 2x2 layout for 4 options (desktop), stacked on mobile

**Answer Cards**:
- Use Ant Design Card component
- Hover state with slight elevation
- Selected state with primary color border
- Correct answer: green background with checkmark icon
- Incorrect answer: red background with X icon
- Disabled state after selection

### Results Screen
- Trophy/medal icon at top
- Large score display with percentage
- Breakdown table showing all 10 questions (question, user answer, correct answer, time taken)
- "Play Again" button

---

## Interactive Elements

**Timer Behavior**:
- Circular progress indicator (Ant Design Progress, type="circle")
- Changes color: blue (30-15s) → orange (15-5s) → red (0-5s)
- Pulsing animation when under 10 seconds

**Answer Selection**:
- Click/tap to select
- Immediate lock after selection
- 2-second feedback display showing correct answer
- Automatic advance to next question

**Scoring Display**:
- Animated counter when points are awarded
- Celebration confetti effect for correct answers (subtle, 1s duration)
- Badge icons for speed bonuses (lightning bolt for answers under 10s)

---

## Ant Design Components Featured

Each question showcases one component with live demo:
1. Button (variants, sizes, icons)
2. Input (placeholder, prefix/suffix)
3. Select (options, modes)
4. Modal (trigger, footer actions)
5. Form.Item (validation, rules)
6. DatePicker (formats, ranges)
7. Table (columns, dataSource)
8. Switch (checked, onChange)
9. Notification (message, description)
10. Tag (colors, closable)

---

## Visual Treatment

**Color Strategy**: Use Ant Design's primary blue (#1890ff) as main accent, with semantic colors for feedback (success green, error red, warning orange). Maintain light mode throughout for clarity.

**Elevation**: Utilize Ant Design's shadow system
- Cards: shadow-sm for questions, shadow-md for selected state
- Buttons: shadow on hover
- Modals: shadow-lg

**Animations**: Minimal and purposeful
- Card hover: subtle scale (1.02) with 200ms transition
- Answer reveal: slide-in from bottom (300ms)
- Score increment: number count-up animation (500ms)
- Page transitions: fade (200ms)

---

## Accessibility

- Large tap targets (min 44px height for all interactive elements)
- High contrast text (WCAG AA minimum)
- Keyboard navigation support (Tab, Enter, Arrow keys)
- Screen reader labels for timer and score updates
- Focus indicators on all interactive elements

---

## Responsive Behavior

**Desktop (≥1024px)**: 2x2 answer grid, side-by-side component demo
**Tablet (768-1023px)**: 2x2 answer grid, stacked component demo
**Mobile (<768px)**: Single column stacked layout, full-width cards