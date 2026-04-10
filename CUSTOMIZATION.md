# Customization Guide

This guide shows you exactly how to modify the NagarLoop UI for your specific needs.

---

## Table of Contents

1. [Colors & Branding](#colors--branding)
2. [Content & Copy](#content--copy)
3. [Add/Remove Sections](#addremove-sections)
4. [Change Layouts](#change-layouts)
5. [Connect to APIs](#connect-to-apis)
6. [Add Images & Media](#add-images--media)

---

## Colors & Branding

### Change Primary Color (Teal → Purple)

**Find all instances in `NagarLoop.jsx` and replace:**

```jsx
// Before
className="bg-teal-600"
className="text-teal-600"
className="hover:bg-teal-700"
className="border-teal-200"
className="bg-teal-50"

// After
className="bg-purple-600"
className="text-purple-600"
className="hover:bg-purple-700"
className="border-purple-200"
className="bg-purple-50"
```

**Or update `tailwind.config.js` to add your color:**

```js
theme: {
  extend: {
    colors: {
      brand: {
        50: '#f5f3ff',
        600: '#7c3aed',
        700: '#6d28d9',
      },
    },
  },
},
```

Then use `bg-brand-600` throughout the component.

---

## Content & Copy

### Update Page Title & Meta Tags

In `index.html`:

```html
<title>YourCompany - Your Tagline</title>
<meta name="description" content="Your description here" />
```

### Update Hero Section Text

In `NagarLoop.jsx`, find the Hero component:

```jsx
const Hero = () => (
  <section className="...">
    {/* ... */}
    <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
      Your New Headline Here,
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">
        {' '}With Your Accent
      </span>
    </h1>

    <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
      Your new subheadline explaining what your product does.
    </p>
    {/* ... */}
  </section>
);
```

### Update Problem Cards

Find `ProblemSection` component and update the problem descriptions:

```jsx
{
  icon: Home,
  title: 'Your Problem Title',
  description: 'Your description of the problem for this stakeholder.',
  color: 'bg-blue-50 border-blue-200',
  iconColor: 'text-blue-600',
}
```

### Update Solution Cards

Find `SolutionSection` and replace product details:

```jsx
{
  title: 'Your App Name',
  subtitle: 'For Your Stakeholder',
  description: 'What your app does and who uses it.',
  benefits: ['Benefit 1', 'Benefit 2', 'Benefit 3'],
  gradient: 'from-green-500 to-teal-500',
  icon: '📱',  // Replace with emoji or icon
}
```

### Update Business Model Revenue Streams

Find `BusinessModelSection`:

```jsx
{
  title: 'Your Revenue Stream 1',
  amount: '60-70% ARR',
  description: 'How you make money from this stream.',
  icon: Building2,
  color: 'bg-slate-50 border-slate-200',
}
```

### Update Timeline Phases

Find `GotoMarketSection`:

```jsx
{
  phase: 'Your Phase Name',
  timeline: '6-12 months',
  cities: '1-2 Tier-2 cities',
  milestones: ['Milestone 1', 'Milestone 2', 'Milestone 3'],
  progress: 20,  // 0-100 percentage
}
```

### Update Financials

Find `FinancialsSection`:

```jsx
{ year: 'Year 1', metric: '₹2-3 Cr', label: 'Your Metric' },
{ year: 'Year 2', metric: '₹25-30 Cr', label: 'Your Metric' },
{ year: 'Year 3', metric: '₹120 Cr', label: 'Your Metric' },
```

### Update Moat/Competitive Advantages

Find `MoatSection`:

```jsx
{
  title: 'Your Moat #1',
  description: 'Why competitors can\'t easily replicate this.',
  icon: Users
}
```

### Update Risks & Mitigations

Find `RiskSection`:

```jsx
{
  risk: 'Your Risk Statement',
  mitigation: 'How you mitigate or address this risk.',
}
```

### Update Investment Ask

Find `AskSection`:

```jsx
<div className="text-5xl font-bold text-teal-400 mb-2">₹5 Cr</div>  // Change amount

// Update allocation breakdown
{ item: 'Product Development', pct: 35 },
{ item: 'Sales & Marketing', pct: 25 },
{ item: 'Team Hiring', pct: 20 },
{ item: 'Operations', pct: 20 },
```

---

## Add/Remove Sections

### Remove a Section

Simply comment out or delete the section component reference from the return statement:

```jsx
return (
  <div className="bg-white">
    <Navigation />
    <div className="pt-16">
      <Hero />
      {/* <ProblemSection /> */}  {/* Removed */}
      <SolutionSection />
      {/* ... rest of sections */}
    </div>
  </div>
);
```

### Add a New Section

1. Create a new component function:

```jsx
const MyCustomSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-teal-600 font-semibold text-sm tracking-wide">
          SECTION LABEL
        </span>
        <h2 className="text-4xl font-bold text-slate-900 mt-3">
          My Section Title
        </h2>
      </div>

      {/* Your content here */}
    </div>
  </section>
);
```

2. Add it to the return statement in order:

```jsx
return (
  <div className="bg-white">
    <Navigation />
    <div className="pt-16">
      <Hero />
      <ProblemSection />
      <MyCustomSection />  {/* Add here */}
      <SolutionSection />
      {/* ... */}
    </div>
  </div>
);
```

---

## Change Layouts

### Change Grid Columns

**From 4 columns to 3:**

```jsx
// Before
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

// After
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

**From 3 columns to 2:**

```jsx
// Before
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">

// After
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
```

### Change Section Background

```jsx
// White background (default)
<section className="py-20 bg-white">

// Light gray background
<section className="py-20 bg-slate-50">

// Gradient background
<section className="py-20 bg-gradient-to-br from-slate-50 to-white">

// Dark background
<section className="py-20 bg-slate-900">
```

### Wider or Narrower Content

```jsx
// Narrower max-width
<div className="max-w-6xl mx-auto px-6">

// Wider max-width
<div className="max-w-7xl mx-auto px-6">

// Full width (no max-width)
<div className="w-full mx-auto px-6">
```

### Change Spacing Between Sections

```jsx
// Less vertical space (40px instead of 80px)
<section className="py-10 bg-white">

// More vertical space (120px)
<section className="py-32 bg-white">
```

---

## Connect to APIs

### Connect "Download Pitch Deck" Button

```jsx
// In AskSection, find the button:
<button 
  onClick={async () => {
    // Track the download
    await fetch('/api/track-download', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'pitch-deck' })
    });
    
    // Trigger download
    window.location.href = 'https://yourcdn.com/pitch-deck.pdf';
  }}
  className="px-8 py-3 bg-teal-600 text-white ...">
  Download Pitch Deck
</button>
```

### Connect "Get In Touch" to Calendly

```jsx
<button 
  onClick={() => window.open('https://calendly.com/yourname', '_blank')}
  className="px-4 py-2 bg-teal-600 text-white ...">
  Get In Touch
</button>
```

### Connect "View Solution" to Another Page

```jsx
<button 
  onClick={() => window.location.href = '/solutions'}
  className="px-8 py-3 bg-teal-600 text-white ...">
  View Solution
</button>
```

### Submit Email to Newsletter

```jsx
const [email, setEmail] = useState('');

const handleNewsletterSignup = async () => {
  try {
    const response = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    
    if (response.ok) {
      alert('Thanks for signing up!');
      setEmail('');
    }
  } catch (error) {
    console.error('Signup failed:', error);
  }
};
```

---

## Add Images & Media

### Add a Logo to Header

```jsx
{/* In the Navigation component, replace text: */}
<div className="font-bold text-xl text-slate-900">
  <img src="/logo.svg" alt="NagarLoop" className="h-8" />
</div>
```

### Add Hero Image

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
  <div>
    {/* Existing text content */}
  </div>
  <div>
    <img 
      src="/images/hero.svg" 
      alt="Waste management illustration"
      className="w-full rounded-lg shadow-lg"
    />
  </div>
</div>
```

### Add Testimonial Carousel

```jsx
const [testimonialIndex, setTestimonialIndex] = useState(0);

const testimonials = [
  {
    quote: "Quote here",
    author: "Author Name",
    role: "Their Role"
  },
  // ... more testimonials
];

<div className="mt-12 bg-white rounded-lg p-8 border border-slate-100">
  <p className="text-lg text-slate-600 mb-4">
    "{testimonials[testimonialIndex].quote}"
  </p>
  <p className="font-semibold text-slate-900">
    {testimonials[testimonialIndex].author}
  </p>
  <p className="text-sm text-slate-600">
    {testimonials[testimonialIndex].role}
  </p>
</div>
```

### Replace Icon with Image

```jsx
// Before: using emoji
<div className="text-4xl mb-4 text-center py-4">
  📱
</div>

// After: using image
<img 
  src="/images/app-icon.svg" 
  alt="Mobile app"
  className="w-16 h-16 mx-auto mb-4"
/>
```

---

## Advanced Customizations

### Add Animation to Elements

```jsx
// Add fade-in on scroll
<div className="opacity-0 animate-fadeIn">
  {/* Content */}
</div>

// Add bounce on hover
<button className="hover:animate-bounce transition-all">
  Click Me
</button>
```

Define custom animations in `tailwind.config.js`:

```js
theme: {
  extend: {
    animation: {
      fadeIn: 'fadeIn 0.5s ease-in-out',
    },
    keyframes: {
      fadeIn: {
        '0%': { opacity: '0' },
        '100%': { opacity: '1' },
      },
    },
  },
},
```

### Add Mobile-specific Hidden Content

```jsx
// Hidden on mobile, visible on desktop
<div className="hidden md:block">
  {/* Large feature card */}
</div>

// Visible on mobile, hidden on desktop
<div className="md:hidden">
  {/* Compact mobile version */}
</div>
```

### Add Dark Mode Toggle

```jsx
const [isDark, setIsDark] = useState(false);

const toggleDarkMode = () => {
  setIsDark(!isDark);
  document.documentElement.classList.toggle('dark');
};

<button onClick={toggleDarkMode} className="p-2">
  {isDark ? '☀️' : '🌙'}
</button>
```

---

## Testing Checklist

After customizing, test on:

- [ ] Mobile (iPhone, Android)
- [ ] Tablet (iPad, Android tablets)
- [ ] Desktop (Chrome, Firefox, Safari)
- [ ] Accessibility (Tab navigation, screen readers)
- [ ] Links (All buttons navigate correctly)
- [ ] Forms (Submission works)
- [ ] Performance (Page loads in < 3 seconds)
- [ ] SEO (Meta tags, heading hierarchy)

---

**Happy customizing! 🚀**
