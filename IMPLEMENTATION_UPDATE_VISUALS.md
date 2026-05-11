# Breza Home Cleaning — Visual Improvements Plan

## Overview
This plan outlines a series of visual enhancements and functional fixes for the Breza Home Cleaning website. The goal is to polish the user experience, improve visual hierarchy, and add professional animations to increase conversion rates and brand trust.

## File Structure
The following files will be modified to implement the requested fixes:
- [Hero.tsx](file:///Users/davidkhachatrian/Desktop/CleaningServices_Bolt-main/src/components/Hero.tsx) (Fixes 1 & 3)
- [QuoteForm.tsx](file:///Users/davidkhachatrian/Desktop/CleaningServices_Bolt-main/src/components/QuoteForm.tsx) (Fixes 2 & 8)
- [Services.tsx](file:///Users/davidkhachatrian/Desktop/CleaningServices_Bolt-main/src/components/Services.tsx) (Fix 4)
- [Pricing.tsx](file:///Users/davidkhachatrian/Desktop/CleaningServices_Bolt-main/src/components/Pricing.tsx) (Fix 5)
- [Footer.tsx](file:///Users/davidkhachatrian/Desktop/CleaningServices_Bolt-main/src/components/Footer.tsx) (Fix 6)
- [Nav.tsx](file:///Users/davidkhachatrian/Desktop/CleaningServices_Bolt-main/src/components/Nav.tsx) (Fixes 7 & 9)
- [Stats.tsx](file:///Users/davidkhachatrian/Desktop/CleaningServices_Bolt-main/src/components/Stats.tsx) (Fix 10)

## Implementation Checklist

### FIX 1 — HERO IMAGE
- [ ] Replace the current hero image
  - [ ] Update `src` in `Hero.tsx` to the new Unsplash URL
  - [ ] Update `alt` text to "Bright, clean modern living room interior"
  - [ ] **Testing Note**: Check hero section on desktop and mobile to ensure the new image fits perfectly.

### FIX 2 — DATE INPUT FIELD
- [ ] Improve the date input field in the quote form
  - [ ] Add `<label>` above the date input in `QuoteForm.tsx`
  - [ ] Style label: `Inter`, `14px`, `#1C2422`, `font-weight 500`, `margin-bottom 6px`
  - [ ] Update date input styling to match other fields (border, padding, radius, font)
  - [ ] Ensure focus state border color changes to `#4A7C59`
  - [ ] **Testing Note**: Verify the date field looks identical to the "Name" or "Email" fields and the label is correctly positioned.

### FIX 3 — HERO SECTION SPACING
- [ ] Increase padding in the hero section
  - [ ] Desktop: `padding-top: 120px`, `padding-bottom: 120px`
  - [ ] Mobile: `padding-top: 80px`, `padding-bottom: 80px`
  - [ ] **Testing Note**: Measure vertical space above and below the hero content on different screen sizes.

### FIX 4 — SERVICE CARDS HOVER STATE
- [ ] Add subtle hover effect to service cards
  - [ ] Update border color to `#4A7C59` on hover
  - [ ] Add `box-shadow: 0 4px 20px rgba(74,124,89,0.12)` on hover
  - [ ] Add `transition: all 0.2s ease`
  - [ ] **Testing Note**: Hover over each of the 4 service cards and verify the border color and shadow change smoothly.

### FIX 5 — PRICING CARDS EQUAL HEIGHT
- [ ] Ensure all pricing cards reach the height of the tallest card
  - [ ] Change pricing grid alignment to `items-stretch`
  - [ ] Set feature checklist (`<ul>`) to `flex-grow`
  - [ ] Pin CTA button to the bottom of each card using `mt-auto`
  - [ ] **Testing Note**: Verify all 4 pricing cards have the same height even if their feature lists vary in length.

### FIX 6 — FOOTER VERIFICATION AND FIX
- [ ] Verify and fix footer content and styling
  - [ ] Set wordmark to "Breza Home Cleaning" in `Instrument Serif`, white
  - [ ] Add tagline: "Fresh start, every time." in muted white
  - [ ] Ensure Phone and Email icons (Lucide) and text are correct
  - [ ] Standardize "Quick Links" and "Service Area" columns
  - [ ] Implement smooth scroll for all footer links
  - [ ] Style bottom bar with `#1E3A2F` background and `rgba(0,0,0,0.2)` overlay
  - [ ] **Testing Note**: Cross-check footer content against the requirements in the prompt. Test all links.

### FIX 7 — MOBILE NAV
- [ ] Verify and fix mobile hamburger menu
  - [ ] Ensure hamburger icon is on the right side
  - [ ] Implement full-width dropdown below nav
  - [ ] Add all nav links + CTA button to dropdown
  - [ ] Ensure clicking any link closes dropdown and scrolls
  - [ ] Style dropdown: white background, `16px` padding, bottom borders on links
  - [ ] **Testing Note**: Open the menu on a mobile-sized viewport (< 768px), click a link, and verify it scrolls and closes.

### FIX 8 — FORM CONFIRMATION MESSAGE
- [ ] Enhance form submission feedback
  - [ ] Hide entire form on submit
  - [ ] Implement centered confirmation block with Lucide `CheckCircle` icon
  - [ ] Style heading and subtext as specified
  - [ ] Add smooth fade-in animation (400ms ease)
  - [ ] **Testing Note**: Submit the form and verify the form disappears and the message fades in as specified.

### FIX 9 — NAV SCROLL SHADOW
- [ ] Add shadow to fixed nav on scroll
  - [ ] Implement `useEffect` scroll listener to toggle state at 80px
  - [ ] Add `box-shadow: 0 2px 12px rgba(0,0,0,0.08)` when scrolled
  - [ ] Add `transition: box-shadow 0.2s ease`
  - [ ] **Testing Note**: Scroll down the page and verify the shadow appears exactly when passing the 80px threshold.

### FIX 10 — STATS BAR COUNT-UP ANIMATION
- [ ] Add count-up animation to stats
  - [ ] Implement `IntersectionObserver` (20% visibility trigger)
  - [ ] Add count-up logic for all 4 stats with specified formats
  - [ ] Set duration to `2000ms` with `ease-out` easing
  - [ ] Ensure animation runs only once
  - [ ] **Testing Note**: Refresh the page, scroll to the stats section, and verify the numbers count up smoothly.


## Notes for AI Dev Agents
- **Tech Stack**: React 18, Vite, TypeScript, Tailwind CSS.
- **Design Tokens**: Colors and fonts are defined in `tailwind.config.js`. Use utility classes where possible, but feel free to use inline styles or custom classes for specific pixel-perfect requirements.
- **Icons**: Project uses `lucide-react`.
- **Smooth Scrolling**: Implemented via a helper function `scrollTo` that uses `el.scrollIntoView({ behavior: 'smooth' })`.
- **Component Structure**: Functional components using hooks. Keep logic localized to components where it makes sense.

## Order of Implementation
1.  **Nav & Spacing (Fixes 3, 7, 9)**: Establish the layout and navigation fixes first as they affect the overall page flow.
2.  **Hero & Footer (Fixes 1, 6)**: Major visual landmarks.
3.  **Components (Fixes 4, 5, 10)**: Interactive and animated elements in the main body.
4.  **Form (Fixes 2, 8)**: Detailed interaction work on the quote form.
