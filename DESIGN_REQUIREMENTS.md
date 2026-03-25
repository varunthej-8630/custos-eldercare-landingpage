# CUSTOS AI Elder Care - Premium Parallax Storytelling Website

## Design Requirements & Visual Analysis

### Color Scheme: White Guardian Theme
- **Background**: White/Off-white (#FFFFFF or #F8F9FA)
- **Primary Accent**: Guardian Gold (#F5B95A) or Premium Teal/Blue
- **Text**: Dark text (#1A1A1A or #2C3E50) for light backgrounds
- **Secondary**: Soft grays (#E8E8E8, #D4D4D4) for subtle elements
- **Accent Colors**: Teal (#00A8CC), Coral (#FF6B6B), or Emerald (#2ECC71) for CTAs

### Visual Style (Based on Reference Images)
1. **3D Illustrations**: 
   - Isometric nursing home/facility designs
   - Modern, clean, professional aesthetic
   - Soft shadows and lighting
   - Warm, inviting color palettes

2. **Healthcare Tech Visuals**:
   - AI monitoring dashboards with data visualization
   - Medical technology illustrations
   - Dashboard UI mockups
   - Healthcare analytics graphics

3. **Elderly Care Personas**:
   - Diverse elderly individuals in realistic scenarios
   - Family members interacting with technology
   - Healthcare workers in facilities
   - Warm, human-centered imagery

### Parallax Storytelling Flow

**Section 1: Problem (Elder Care Crisis)**
- Visual: Elderly person alone at home, worried family members
- Parallax: Text overlays move at different speeds than background
- Animation: Scroll-triggered fade-in and zoom effects
- Message: "153M elderly in India. 1 in 4 living alone. Traditional cameras can't help."

**Section 2: Solution (CUSTOS AI)**
- Visual: AI monitoring system, camera feeds, dashboard
- Parallax: 3D facility illustration with animated elements
- Animation: Floating icons, rotating badges, data flowing
- Message: "AI that understands. Monitors that care. Technology built for India."

**Section 3: Features (4 Pillars)**
- Visual: Feature icons with 3D depth, interactive hover states
- Parallax: Cards slide in from different directions
- Animation: Scroll-triggered counter animations, icon rotations
- Message: "Real-time monitoring. Voice companion. Medication engine. Family dashboard."

**Section 4: Social Proof (Case Studies & Personas)**
- Visual: Facility photos, testimonial cards, success metrics
- Parallax: Staggered card reveals as you scroll
- Animation: Counter animations for statistics
- Message: "Trusted by 50+ facilities. 10,000+ families. Real results."

**Section 5: CTA (Booking/Demo)**
- Visual: Form with facility illustration
- Parallax: Form floats above background
- Animation: Form fields animate on focus
- Message: "Request your pilot. 6 months free. Transform your facility."

### Interactive Elements

1. **3D Data Visualizations**:
   - Animated bar charts (elderly population statistics)
   - Rotating pie charts (demographics)
   - Scroll-triggered counter animations
   - Real-time data flow animations

2. **Video Backgrounds**:
   - Parallax text overlays on video sections
   - Slow-motion healthcare facility footage
   - Animated video-like effects with CSS/Three.js

3. **Scroll Animations**:
   - Parallax offset on text and images
   - Staggered card reveals
   - Zoom-in effects on scroll
   - Blur-in text animations

### Form Fields (Booking/Demo)

```
- Name (required)
- Email (required)
- Phone (required)
- City (required)
- State (required)
- Facility Name (required)
- Facility Size (dropdown: Small/Medium/Large)
- Current Pain Points (checkboxes):
  * Night staffing crisis
  * Family anxiety
  * No real-time alerts
  * High false alarms
  * Compliance issues
  * Other (text input)
- Preferred Contact Method (radio: WhatsApp/Email/Call)
- Additional Notes (textarea)
```

**Form Submission**: Send via WhatsApp + Email simultaneously

### Personas & Case Studies

**Persona 1: Mrs. Sharma (72, Bangalore)**
- Living alone, family worried
- Traditional camera can't detect falls
- CUSTOS AI alerts family immediately
- Result: Peace of mind, faster emergency response

**Persona 2: Nursing Home Manager**
- Managing 50+ residents
- Night staffing shortage
- CUSTOS AI monitors all residents 24/7
- Result: Reduced staff burden, better care

**Persona 3: Adult Child (Abroad)**
- Parent in India, can't visit frequently
- Worried about parent's safety
- CUSTOS AI dashboard shows real-time health insights
- Result: Connected, informed, less anxious

### Content Strategy
- **Minimal Text**: Focus on visuals and animations
- **Emotional Storytelling**: Show real problems and solutions
- **Social Proof**: Include facility logos, testimonials, metrics
- **Clear CTAs**: Multiple conversion points throughout
- **Mobile-First**: Responsive design for all devices

### Technical Implementation

**Animations**:
- Framer Motion for scroll reveals and interactions
- Three.js for 3D elements and visualizations
- CSS parallax for background effects
- GSAP for complex timeline animations

**Performance**:
- Lazy load images and videos
- Optimize animations for 60fps
- Progressive enhancement
- Lighthouse score: 90+

### Brand Voice
- Professional yet warm
- Empathetic to elderly care challenges
- Solution-focused
- Trustworthy and credible
- Action-oriented CTAs
