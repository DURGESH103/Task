# 🎨 LumiTask - Visual Design Guide

## 🌈 Color Palette

### Light Mode
```
Primary Gradient:  #2563EB → #1E40AF (Royal Blue → Deep Indigo)
Secondary:         #60A5FA (Sky Blue)
Accent:            #C4B5FD (Soft Purple)
Success:           #34D399 (Emerald Green)
Warning:           #FBBF24 (Amber)
Error:             #EF4444 (Red)

Background:        #F8FAFC (Soft White)
Surface:           #FFFFFF (Pure White)
Text:              #0F172A (Dark Slate)
Text Secondary:    #64748B (Slate Gray)
Text Tertiary:     #94A3B8 (Light Slate)
Border:            #E2E8F0 (Light Gray)
```

### Dark Mode
```
Primary:           #3B82F6 (Bright Blue)
Secondary:         #60A5FA (Sky Blue)
Accent:            #C4B5FD (Soft Purple)
Success:           #34D399 (Emerald Green)

Background:        #0F172A (Deep Navy)
Surface:           #1E293B (Dark Slate)
Surface Elevated:  #334155 (Lighter Slate)
Text:              #F8FAFC (Off White)
Text Secondary:    #CBD5E1 (Light Gray)
Border:            #334155 (Dark Border)
```

---

## 📱 Screen Layouts

### 1. Splash Screen

```
┌─────────────────────────────────┐
│                                 │
│                                 │
│         [Gradient BG]           │
│      #2563EB → #1E40AF          │
│                                 │
│            ┌───┐                │
│            │ ✨ │               │
│            └───┘                │
│                                 │
│          LumiTask               │
│   Illuminate Your Productivity  │
│                                 │
│                                 │
└─────────────────────────────────┘
```

**Visual Elements:**
- Full-screen gradient background
- Centered logo in soft circle (100x100px)
- App name in large white text (32px)
- Tagline in semi-transparent white (16px)
- Fade + scale animation

---

### 2. Home Screen

```
┌─────────────────────────────────┐
│ Good Morning        [Avatar] 👤 │
│ Alex Morgan                     │
│                                 │
│ ┌─────────────────────────────┐ │
│ │   Today's Progress          │ │
│ │   [Gradient Card]           │ │
│ │                             │ │
│ │   5      3      62%         │ │
│ │ Done  Left  Progress        │ │
│ └─────────────────────────────┘ │
│                                 │
│ Quick Actions                   │
│                                 │
│ ┌──────────┐  ┌──────────┐     │
│ │   📋     │  │   🎯     │     │
│ │ My Tasks │  │  Goals   │     │
│ │ 8 active │  │ 12 days  │     │
│ └──────────┘  └──────────┘     │
│                                 │
│ ┌──────────┐  ┌──────────┐     │
│ │   📊     │  │   ⚡     │     │
│ │Analytics │  │  Focus   │     │
│ │   87%    │  │  Mode    │     │
│ └──────────┘  └──────────┘     │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ ✨ AI Insight               │ │
│ │ You're most productive      │ │
│ │ in the morning              │ │
│ └─────────────────────────────┘ │
│                                 │
│              [+]                │
│ ┌───┬───┬───┬───┐              │
│ │🏠 │ ✓ │📊 │👤 │              │
│ └───┴───┴───┴───┘              │
└─────────────────────────────────┘
```

**Visual Elements:**
- Greeting header with time-based message
- Circular avatar (48x48px)
- Gradient progress card with stats
- 2x2 grid of action cards
- AI insight card with badge
- Floating FAB (64x64px)
- Custom bottom tab bar

---

### 3. Tasks Screen

```
┌─────────────────────────────────┐
│ My Tasks                        │
│ 3 active tasks                  │
│                                 │
│ ┌──┬──┬──┬──┬──┬──┬──┐         │
│ │Mo│Tu│We│Th│Fr│Sa│Su│         │
│ │12│13│14│15│16│17│18│         │
│ └──┴──┴──┴──┴──┴──┴──┘         │
│                                 │
│ Active                          │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ ☐ Design new landing page   │ │
│ │   Create wireframes         │ │
│ │   [high] Design             │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ ☐ Team standup meeting      │ │
│ │   [low] Meeting             │ │
│ └─────────────────────────────┘ │
│                                 │
│ Completed                       │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ ☑ Review pull requests      │ │
│ │   [medium] Development      │ │
│ └─────────────────────────────┘ │
│                                 │
│              [+]                │
│ ┌───┬───┬───┬───┐              │
│ │🏠 │ ✓ │📊 │👤 │              │
│ └───┴───┴───┴───┘              │
└─────────────────────────────────┘
```

**Visual Elements:**
- Header with task count
- Horizontal scrolling calendar
- Selected date highlighted (gradient pill)
- Task cards with checkboxes
- Priority badges (colored)
- Category labels
- Swipe indicators (visual feedback)
- Floating FAB

---

### 4. Analytics Screen

```
┌─────────────────────────────────┐
│ Analytics                       │
│ Your productivity insights      │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Overall Productivity        │ │
│ │                             │ │
│ │    ┌─────┐    70           │ │
│ │    │ 87% │  Completed      │ │
│ │    └─────┘                 │ │
│ │              80            │ │
│ │            Total Tasks     │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Weekly Progress             │ │
│ │                             │ │
│ │     ╱╲    ╱╲               │ │
│ │    ╱  ╲  ╱  ╲              │ │
│ │   ╱    ╲╱    ╲             │ │
│ │  ╱            ╲            │ │
│ │ Mo Tu We Th Fr Sa Su       │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌──────────┐  ┌──────────┐     │
│ │   🎯     │  │   ⚡     │     │
│ │   12     │  │  4.2h    │     │
│ │Day Streak│  │Avg Focus │     │
│ └──────────┘  └──────────┘     │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 💡 Insight                  │ │
│ │ Peak Performance Hours      │ │
│ │ You complete 40% more...    │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌───┬───┬───┬───┐              │
│ │🏠 │ ✓ │📊 │👤 │              │
│ └───┴───┴───┴───┘              │
└─────────────────────────────────┘
```

**Visual Elements:**
- Circular progress indicator (140x140px)
- Stats display beside progress
- Line chart with smooth curves
- Day labels below chart
- Stat cards with icons
- AI insight card
- Custom tab bar

---

### 5. Profile Screen

```
┌─────────────────────────────────┐
│ Profile                         │
│                                 │
│            ┌───┐                │
│            │ 👤 │               │
│            └───┘                │
│         Alex Morgan             │
│      alex@lumitask.app          │
│                                 │
│ ┌──────┐ ┌──────┐ ┌──────┐     │
│ │ 127  │ │  12  │ │ 87%  │     │
│ │Tasks │ │Streak│ │Prod. │     │
│ └──────┘ └──────┘ └──────┘     │
│                                 │
│ Achievements                    │
│                                 │
│ ┌──┐┌──┐┌──┐┌──┐┌──┐┌──┐       │
│ │🏆││⭐││🎯││🔥││💎││🚀│       │
│ └──┘└──┘└──┘└──┘└──┘└──┘       │
│                                 │
│ Settings                        │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Dark Mode          [Toggle] │ │
│ │ Toggle dark theme           │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Notifications      [Toggle] │ │
│ │ Task reminders              │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │      Edit Profile           │ │
│ └─────────────────────────────┘ │
│                                 │
│        Sign Out                 │
│                                 │
│ ┌───┬───┬───┬───┐              │
│ │🏠 │ ✓ │📊 │👤 │              │
│ └───┴───┴───┴───┘              │
└─────────────────────────────────┘
```

**Visual Elements:**
- Large gradient avatar (100x100px)
- User name and email
- 3-column stats grid
- Achievement badges (6 badges)
- Settings cards with toggles
- Primary button (gradient)
- Ghost button (transparent)
- Custom tab bar

---

## 🎨 Component Styles

### NeumorphicCard
```
┌─────────────────────────────────┐
│                                 │
│         Card Content            │
│                                 │
└─────────────────────────────────┘

Style:
- Border Radius: 24px
- Padding: 20px
- Background: Surface color
- Shadow: 0px 8px 30px rgba(15, 23, 42, 0.1)
- Elevation: 8
```

### Button (Primary)
```
┌─────────────────────────────────┐
│      [Gradient Background]      │
│         Button Text             │
└─────────────────────────────────┘

Style:
- Border Radius: 16px
- Padding: 16px 24px
- Gradient: #2563EB → #1E40AF
- Text: White, 16px, Medium
- Press: Scale 0.97
```

### TaskCard
```
┌─────────────────────────────────┐
│ ☐ Task Title                    │
│   Task description              │
│   [priority] Category           │
└─────────────────────────────────┘

Style:
- Border Radius: 24px
- Padding: 20px
- Checkbox: 24x24px, rounded 8px
- Priority Badge: Colored background
- Swipeable: Left/Right gestures
```

### FAB
```
        ┌───┐
        │ + │
        └───┘

Style:
- Size: 64x64px
- Border Radius: 32px (circle)
- Gradient: #2563EB → #1E40AF
- Icon: +, 32px, white
- Shadow: Large elevation
- Position: Bottom center
- Press: Scale 0.9 + Rotate 90°
```

### CircularProgress
```
        ┌─────┐
        │     │
        │ 87% │
        │     │
        └─────┘

Style:
- Size: 120-140px
- Stroke Width: 12px
- Background Ring: Border color
- Progress Ring: Primary color
- Text: H2, Bold, Center
- Animation: 1s smooth
```

---

## 🎭 Animation Styles

### Button Press
```
Normal → Press → Release
  1.0  →  0.97  →   1.0
  
Duration: 300ms
Easing: Spring (damping: 15)
```

### FAB Press
```
Normal → Press → Release
  1.0  →  0.9   →   1.0
  0°   →  90°   →   0°
  
Duration: 300ms
Easing: Spring
```

### Task Swipe
```
Rest → Swipe Left → Delete
 0px →   -100px   → -300px + Fade

Rest → Swipe Right → Complete
 0px →   +100px   → 0px + Toggle
 
Duration: 200ms
Easing: Timing
```

### Screen Transition
```
Enter: Slide from right + Fade in
Exit: Slide to left + Fade out

Duration: 250ms
Easing: cubic-bezier(0.22, 1, 0.36, 1)
```

---

## 📐 Spacing & Layout

### Grid System (8px base)
```
xs:   4px  ▪
sm:   8px  ▪▪
md:  16px  ▪▪▪▪
lg:  24px  ▪▪▪▪▪▪
xl:  32px  ▪▪▪▪▪▪▪▪
xxl: 48px  ▪▪▪▪▪▪▪▪▪▪▪▪
```

### Card Spacing
```
┌─────────────────────────────────┐
│ ← 24px padding                  │
│                                 │
│    Content with 16px gaps       │
│                                 │
│                   24px padding →│
└─────────────────────────────────┘
     ↓ 16px margin bottom
```

### Screen Padding
```
┌─────────────────────────────────┐
│ ← 24px                      24px→│
│                                 │
│         Screen Content          │
│                                 │
│ ← 24px                      24px→│
└─────────────────────────────────┘
```

---

## 🎨 Visual Hierarchy

### Typography Scale
```
H1:      32px / Bold    - Page Titles
H2:      24px / SemiBold - Section Headers
H3:      20px / SemiBold - Card Titles
Body:    16px / Regular  - Main Content
Caption: 14px / Regular  - Secondary Text
Small:   12px / Regular  - Labels
```

### Color Hierarchy
```
Primary:   Main actions, active states
Secondary: Supporting elements
Accent:    Highlights, badges
Success:   Positive actions
Warning:   Caution states
Error:     Negative actions
```

---

## 🌟 Special Effects

### Gradient Overlay
```
Linear Gradient: 45° angle
Start: #2563EB (Royal Blue)
End:   #1E40AF (Deep Indigo)
```

### Soft Shadow
```
Offset: 0px, 8px
Blur:   30px
Color:  rgba(15, 23, 42, 0.1)
```

### Glow Effect
```
Shadow: 0px 0px 20px
Color:  Primary color at 30% opacity
```

---

## 📱 Responsive Behavior

### Card Grid
```
Mobile:  2 columns (47% width each)
Tablet:  3-4 columns
Spacing: 16px gap
```

### Bottom Tab Bar
```
Position: Absolute
Bottom:   24px
Left:     24px
Right:    24px
Height:   ~70px
```

### FAB Position
```
Position: Absolute
Bottom:   90px (above tab bar)
Center:   Horizontally centered
```

---

## 🎯 Design Principles

1. **Soft & Calm**: No harsh edges, gentle shadows
2. **Airy**: Generous white space
3. **Minimal**: Only essential elements
4. **Consistent**: 8px grid, unified colors
5. **Smooth**: 60fps animations
6. **Intuitive**: Clear visual hierarchy
7. **Premium**: High-quality feel

---

**This is what LumiTask looks like! 🎨**
