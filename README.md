# AI Interface Prototype

A polished, frontend-only prototype of a custom AI interface that combines the best features from leading AI platforms.

## 🎯 Objective

Survey several leading AI platforms, identify 6-8 compelling core features, and then research, design, and build a polished, frontend-only prototype of a custom AI interface that exposes these essential features.

## 🛠️ Tech Stack

- **Next.js 15.4.6** with React 19.1.0
- **TypeScript** in strict mode
- **Tailwind CSS 3.4.0** with dark mode support
- **Storybook 9.1.2** for component documentation
- **Deployment**: Vercel (live URL provided)

## 📋 Requirements Status

### ✅ Completed
- [x] Model Selector with dropdown/sidebar
- [x] Prompt Editor with save/load templates
- [x] Parameters Panel with sliders for temperature, max tokens, top P
- [x] Chat/Output Area with copy and download JSON actions
- [x] Theme Toggle with localStorage persistence
- [x] Responsive layout from mobile to desktop
- [x] Mock API setup with loading/error states
- [x] React Context for theme/session management
- [x] Component Library with Storybook
- [x] Accessibility features (keyboard navigation, ARIA labels)
- [x] Hover/focus animations and transitions
- [x] Design mockups in Figma
- [x] Live deployment URL

---

## 🔍 Research

### AI Platforms Reviewed

#### 1. OpenAI Playground
**Standout Features**: Clean parameter controls, real-time streaming, model comparison, conversation history, and export functionality.

#### 2. Hugging Face Spaces
**Standout Features**: Model diversity, community-driven approach, easy model switching, and collaborative features.

#### 3. Anthropic Claude UI
**Standout Features**: Context-aware conversations, document upload support, and ethical AI principles integration.

#### 4. Microsoft Copilot Lab
**Standout Features**: Prompt engineering tools, template library, and integration with Microsoft ecosystem.

#### 5. Google AI Studio
**Standout Features**: Multi-modal support, experiment tracking, and enterprise-grade security.

### Chosen Features to Combine

1. **Model Selector** - Easy switching between different AI models with provider information
2. **Prompt Templates** - Pre-built templates for common use cases with save/load functionality
3. **Parameter Controls** - Intuitive sliders for temperature, max tokens, and top P
4. **Chat Interface** - Clean conversation display with role-based styling
5. **Export Options** - Copy to clipboard and download JSON functionality
6. **Theme System** - Light/dark mode with persistent preferences
7. **Responsive Design** - Mobile-first approach with desktop optimization
8. **Loading States** - Proper feedback during API calls and operations

---

## 🎨 Design

### Design Philosophy

The interface follows a **minimalist, functional approach** inspired by modern AI tools. The design prioritizes:

- **Clarity**: Clear visual hierarchy and intuitive navigation
- **Efficiency**: Quick access to all features without overwhelming the user
- **Accessibility**: High contrast, proper spacing, and keyboard navigation
- **Responsiveness**: Seamless experience across all device sizes

### Design Process

1. **Research Phase**: Analyzed 5 leading AI platforms to identify best features
2. **Layout Design**: Created 320px sidebar + main content grid layout
3. **Component Design**: Designed reusable UI components with consistent styling
4. **Theme System**: Implemented light/dark mode with CSS variables
5. **Responsive Design**: Mobile-first approach with progressive enhancement

### Figma Mockups

Design mockups have been created in Figma showing:
- **Main Interface Layout**: Desktop view with sidebar and main content
- **Theme Variations**: Light and dark mode comparisons
- **Responsive Views**: Mobile, tablet, and desktop layouts
- **Component Library**: Button, slider, modal, and chat bubble variations

### Tailwind Token Mapping

#### Colors
```css
--background: #ffffff (light) / #0a0a0a (dark)
--foreground: #171717 (light) / #ededed (dark)
```

#### Spacing
- **xs**: 0.25rem (4px) - Component padding
- **sm**: 0.5rem (8px) - Small gaps
- **md**: 1rem (16px) - Standard spacing
- **lg**: 1.5rem (24px) - Section spacing
- **xl**: 2.5rem (40px) - Large margins

#### Typography
- **text-sm**: 0.875rem (14px) - Labels and secondary text
- **text-base**: 1rem (16px) - Body text
- **text-lg**: 1.125rem (18px) - Subheadings
- **text-2xl**: 1.5rem (24px) - Main headings

#### Layout
- **Grid System**: CSS Grid for responsive sidebar + main content
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Container**: Max-width with responsive padding

### Design Translation to Code

Each design element maps directly to Tailwind classes:

- **Card Layouts**: `rounded-lg border border-black/10 dark:border-white/10`
- **Interactive Elements**: `hover:bg-black/[.05] dark:hover:bg-white/[.06]`
- **Dark Mode**: `dark:` prefix classes with CSS custom properties
- **Responsive**: `md:grid-cols-[320px_1fr]` for sidebar layout
- **Animations**: `transition-colors` and `focus-visible:ring-2`

---

## 🚀 Development

### Architecture Overview

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # Mock API routes
│   ├── globals.css        # Global styles + Tailwind
│   ├── layout.tsx         # Root layout with theme provider
│   └── page.tsx           # Main interface
├── components/            # React components
│   ├── ui/                # Base UI components
│   ├── ModelSelector.tsx  # Model selection dropdown
│   ├── PromptEditor.tsx   # Prompt input + templates
│   ├── ParametersPanel.tsx # Generation parameters
│   ├── ChatArea.tsx       # Chat display + actions
│   └── ThemeToggle.tsx    # Theme switcher
├── contexts/              # React Context
│   └── ThemeContext.tsx   # Theme management
├── lib/                   # Utilities
│   ├── types.ts           # TypeScript interfaces
│   └── utils.ts           # Helper functions
└── data/                  # Mock data
    ├── models.json        # AI model definitions
    └── templates.json     # Prompt templates
```

### Key Implementation Details

#### Theme System
- **Context Provider**: Manages theme state across the app
- **localStorage**: Persists user preference
- **CSS Variables**: Dynamic color switching
- **Tailwind Classes**: `dark:` prefix for conditional styling

#### State Management
- **React Hooks**: useState for local component state
- **useEffect**: API calls and side effects
- **useMemo**: Optimized computations
- **Context**: Global theme state

#### API Integration
- **Mock Routes**: Next.js API routes with simulated delays
- **Error Handling**: Try-catch with user-friendly messages
- **Loading States**: Visual feedback during operations
- **Data Fetching**: useEffect with proper cleanup

#### Responsive Design
- **Mobile First**: Base styles for small screens
- **Breakpoint System**: Progressive enhancement
- **Grid Layout**: CSS Grid for flexible layouts
- **Touch Friendly**: Proper sizing for mobile devices

### Component Library

#### UI Components
- **Button**: Primary, secondary, ghost variants with proper states
- **Slider**: Accessible range inputs with labels and values
- **Modal**: Dialog component with backdrop and focus management
- **ChatBubble**: Message display with role-based styling

#### Feature Components
- **ModelSelector**: Dropdown with loading and error states
- **PromptEditor**: Text area with template integration
- **ParametersPanel**: Slider grid for generation parameters
- **ChatArea**: Conversation display with action buttons

### Storybook Integration

All core components have comprehensive stories:
- **Interactive Controls**: Props manipulation in real-time
- **Multiple Variants**: Different states and configurations
- **Accessibility**: ARIA labels and keyboard navigation
- **Documentation**: Auto-generated component docs

---

## 🌐 Live Demo

**Live URL**: https://ai-interface-b1pb07cqd-atharva-jhawars-projects.vercel.app

**Features Available**:
- Model selection from GPT-4, Claude, Llama models
- Prompt engineering with template support
- Parameter tuning (temperature, tokens, top P)
- Real-time chat interface
- Theme switching (light/dark)
- Responsive design for all devices

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
git clone https://github.com/atharvajhawar/Aiinterface.git
cd ai-interface
npm install
```

### Development
```bash
npm run dev          # Start development server
npm run storybook    # Launch Storybook
npm run build        # Build for production
npm run lint         # Run ESLint
```

### Environment
- **Development**: http://localhost:3000
- **Storybook**: http://localhost:6006

---

## 📱 Features

### Core Functionality
1. **Model Selection**: Choose from GPT-4, Claude, Llama models
2. **Prompt Engineering**: Write prompts with template support
3. **Parameter Tuning**: Adjust temperature, tokens, and top P
4. **Chat Interface**: Real-time conversation display
5. **Export Options**: Copy text or download JSON
6. **Theme Switching**: Light/dark mode with persistence
7. **Responsive Design**: Works on all device sizes

### Advanced Features
- **Template Library**: Pre-built prompts for common tasks
- **Session Persistence**: Remembers your settings
- **Loading States**: Visual feedback for all operations
- **Error Handling**: Graceful failure with user guidance
- **Accessibility**: Full keyboard navigation support

---

## 🔧 Known Limitations

### Current Constraints
- **Mock Responses**: AI responses are simulated (no real AI integration)
- **Local Storage**: Data persists only in browser
- **No Authentication**: Single-user interface
- **Limited Templates**: Basic set of prompt templates

### Future Enhancements
- **Real AI Integration**: Connect to OpenAI, Anthropic APIs
- **User Accounts**: Multi-user support with cloud storage
- **Advanced Templates**: Custom template creation and sharing
- **Analytics**: Usage tracking and optimization insights
- **Plugin System**: Extensible architecture for new features

---

## 📚 Documentation

### API Reference
- **GET /api/models**: Fetch available AI models
- **GET /api/templates**: Fetch prompt templates
- **Query Parameters**: `delay`, `error` for testing

### Component API
Each component exports TypeScript interfaces for props and state management.

### Styling Guide
Tailwind CSS classes with custom CSS variables for theming.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests and stories
5. Submit a pull request

---

## 📄 License

This project is created for educational and portfolio purposes.

---

## 🎉 Acknowledgments

- **Next.js Team** for the excellent framework
- **Tailwind CSS** for the utility-first CSS framework
- **Storybook** for component development tools
- **AI Platform Teams** for inspiration and feature research
