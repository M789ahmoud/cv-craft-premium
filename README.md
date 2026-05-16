# CV Craft - Premium CV Builder

A modern, premium CV builder with editorial design and real-time preview. Built with React, TypeScript, and Tailwind CSS.

## ✨ Features

### 🎨 Premium Design System
- **Navy + Gold Color Palette**: Professional and elegant aesthetic
- **Editorial Typography**: Playfair Display (headings) + Inter (body)
- **Smooth Animations**: Fade-in, slide, and scale transitions
- **Responsive Design**: Mobile-first approach for all devices

### 📝 CV Editor
- **Split-View Layout**: Form on left, live preview on right
- **Tabbed Sections**: Organize information into logical groups
  - Basic Info (Personal, Summary, Skills, Links)
  - Education
  - Experience
  - Additional (Projects, Certifications, Languages, Awards)
- **Floating Labels**: Modern input design with smooth animations
- **Real-time Preview**: See changes instantly

### 📄 CV Templates
- **Modern**: Contemporary Navy + Gold design
- **Classic**: Traditional professional style
- **Creative**: Bold and artistic approach

### 💾 Export Options
- **PDF Download**: High-quality PDF export with proper formatting
- **Copy as Text**: Quick copy to clipboard for pasting elsewhere

### 🔧 Form Features
- **Floating Label Inputs**: Elegant input fields with smooth focus states
- **Icon Integration**: Lucide icons for visual clarity
- **Add/Remove Fields**: Dynamic array fields for multiple entries
- **Form Validation**: Real-time validation feedback

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/cv-craft.git
cd cv-craft

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm build
```

The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── CVCreator.tsx          # Main app container
│   ├── CVForm.tsx             # Form controller
│   ├── CVPreview.tsx          # CV preview renderer
│   ├── FormInput.tsx          # Reusable input component
│   ├── TemplateSwitcher.tsx   # Template selector
│   ├── form/                  # Form section components
│   │   ├── PersonalInfoForm.tsx
│   │   ├── SummaryForm.tsx
│   │   ├── SkillsForm.tsx
│   │   ├── EducationForm.tsx
│   │   ├── ExperienceForm.tsx
│   │   ├── ProjectsForm.tsx
│   │   ├── CertificationsForm.tsx
│   │   ├── LanguagesForm.tsx
│   │   ├── LinksForm.tsx
│   │   └── AwardsForm.tsx
│   └── preview/
│       └── CVPreview.tsx
├── context/
│   └── CVContext.tsx          # Global CV state management
├── types/
│   ├── CVTypes.ts             # CV data types
│   └── TemplateTypes.ts       # Template types
├── utils/
│   └── pdfUtils.ts            # PDF export utilities
├── index.css                  # Global styles
└── App.tsx                    # Root component
```

## 🎨 Design System

### Colors
- **Primary**: #1a2e4a (Deep Navy)
- **Accent**: #d4a574 (Gold)
- **Background**: #faf8f3 (Cream)
- **Foreground**: #0f1729 (Dark Navy)

### Typography
- **Heading Font**: Playfair Display (Serif)
- **Body Font**: Inter (Sans-serif)

### Spacing
- Base unit: 0.25rem (4px)
- Comfortable spacing for readability

### Shadows
- `shadow-premium-sm`: Subtle shadows
- `shadow-premium-md`: Default elevation
- `shadow-premium-lg`: Hover state
- `shadow-premium-xl`: Maximum elevation

## 🎯 Usage

1. **Fill in Your Information**: Start with personal info, then add education, experience, etc.
2. **See Live Preview**: Watch your CV update in real-time on the right panel
3. **Switch Templates**: Choose from Modern, Classic, or Creative designs
4. **Export Your CV**: Download as PDF or copy as text

## 🛠️ Technologies

- **React 18**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling
- **Vite**: Build tool
- **Lucide React**: Icon library
- **html2canvas**: DOM to canvas conversion
- **jsPDF**: PDF generation
- **react-hot-toast**: Toast notifications

## 📱 Responsive Design

- **Mobile** (375px - 640px): Stacked layout, optimized touch targets
- **Tablet** (641px - 1024px): Adjusted spacing and font sizes
- **Desktop** (1025px+): Full split-view layout

## 🎓 Features Breakdown

### Personal Information
- Full name, job title, location, email, phone
- Professional links (GitHub, LinkedIn, Portfolio, etc.)

### Professional Summary
- Brief overview of your professional background

### Skills
- Add unlimited skills with easy add/remove functionality

### Work Experience
- Job title, company, dates, and achievements
- Support for multiple positions

### Education
- Degree, institution, graduation year, description
- Multiple educational entries

### Projects
- Project name, description, and URL
- Showcase your work

### Certifications
- Certification name, issuer, and date
- Professional credentials

### Languages
- Language name and proficiency level
- Multiple language support

### Awards & Honors
- Award title, issuer, date, and description
- Recognize achievements

## 🔄 State Management

The app uses React Context API for global state management. All CV data is stored in `CVContext` and can be accessed from any component using the `useCV()` hook.

## 📤 Export Options

### PDF Export
- High-quality rendering with proper formatting
- A4 page size
- Automatic pagination for multi-page CVs
- Print-ready styling

### Copy as Text
- Quick copy to clipboard
- Useful for pasting into other applications

## 🎨 Customization

### Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --primary: #1a2e4a;
  --accent: #d4a574;
  --background: #faf8f3;
  /* ... other variables */
}
```

### Templates
Add new templates in `src/types/TemplateTypes.ts` and update `CVPreview.tsx` to apply template-specific styles.

## 🐛 Troubleshooting

### PDF Export Not Working
- Ensure the CV preview element has id="cv-preview"
- Check browser console for errors
- Try a different browser

### Styling Issues
- Clear browser cache
- Rebuild the project: `npm run build`
- Check that Tailwind CSS is properly configured

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Made with ❤️ by the CV Craft Team**
