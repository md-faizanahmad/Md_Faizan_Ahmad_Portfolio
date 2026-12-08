import {
  Code2,
  Lightbulb,
  Target,
  Braces,
  KeyRound,
  Globe,
  Palette,
  Regex,
  RefreshCw,
  Database,
  Chrome,
  Monitor,
  Layers,
  Zap,
  Workflow,
} from "lucide-react";

// import DevToolKit from "@/devtool-kit/images/devtoolkit.png";
// import DevToolKitBlogHero from "@/devtool-kit/images/DevToolKit-Blog-Hero.png";

// export { DevToolKit, DevToolKitBlogHero };

export const projectMeta = {
  category: "Featured Project · Developer Productivity Toolkit",
  title: "DevToolKit",
  tagline: "Essential Developer Tools. All in One Place.",
  technologies: ["React", "TypeScript", "Vite"],
  author: "Md Faizan Ahmad",
  status: "Web App Live · Chrome Extension Coming Soon",
  liveUrl: "https://devtool-kit-plum.vercel.app/",
  codeUrl: "https://github.com/md-faizanahmad/dev-tool-kit",
};

export const projectSections = {
  about: {
    title: "About the Project",
    paragraphs: [
      "DevToolKit is a developer productivity toolkit featuring 25+ essential utilities designed to simplify everyday development tasks. It brings commonly used tools for formatting code, working with data, testing patterns, building API requests and handling other development operations into one organized platform.",
      "Instead of switching between multiple websites for individual utilities, developers can access useful tools from a single interface. The web application is currently live, with a Chrome extension version developed and planned for future publication on the Chrome Web Store.",
    ],
  },

  whyBuilt: {
    icon: Lightbulb,
    title: "Why I Built DevToolKit",
    paragraphs: [
      "Developers frequently rely on different online tools for everyday tasks such as JSON formatting, JWT decoding, API testing and code conversion. Switching between multiple websites can interrupt workflow and consume unnecessary time.",
      "I wanted to bring these frequently used utilities together into one convenient toolkit. The goal was to create a practical developer-focused product that reduces friction in everyday workflows and makes common development tasks easier.",
    ],
  },

  projectGoal: {
    icon: Target,
    title: "The Idea Behind the Project",
    paragraphs: [
      "The main idea was to build more than a collection of independent utilities. I wanted to create a unified developer experience where useful tools are organized, accessible and easy to use.",
      "The project is designed to support both web and browser-based workflows. The web application provides immediate access to the toolkit, while the Chrome extension brings the same productivity-focused experience closer to the browser.",
    ],
  },

  features: {
    title: "Key Features",
    items: [
      {
        icon: Braces,
        title: "JSON Formatter & Validator",
        description:
          "Format, organize and validate JSON data for improved readability and debugging.",
      },
      {
        icon: KeyRound,
        title: "JWT Decoder",
        description:
          "Decode JWT tokens and inspect their header and payload information.",
      },
      {
        icon: Globe,
        title: "API Request Builder",
        description: "Build and test API requests using common HTTP methods.",
      },
      {
        icon: Palette,
        title: "CSS Formatter",
        description:
          "Format and organize CSS code for cleaner and more readable stylesheets.",
      },
      {
        icon: Regex,
        title: "Regex Tester",
        description:
          "Test regular expressions against sample text and inspect matching patterns.",
      },
      {
        icon: RefreshCw,
        title: "Code Converter",
        description: "Convert code and data between supported formats.",
      },
      {
        icon: Database,
        title: "Data Generator",
        description:
          "Generate sample data for development and testing workflows.",
      },
      {
        icon: Workflow,
        title: "25+ Developer Utilities",
        description:
          "Explore additional utilities for common development tasks in one toolkit.",
      },
    ],
  },

  platforms: {
    icon: Layers,
    title: "Platform Availability",
    items: [
      {
        icon: Monitor,
        title: "Web Application · Live",
        description:
          "Currently deployed on Vercel and accessible through the web. Use developer utilities directly from your browser.",
      },
      {
        icon: Chrome,
        title: "Chrome Extension · Coming Soon",
        description:
          "The Chrome extension version has been developed using Chrome Extension API and Manifest V3. Chrome Web Store publication is planned for the coming months.",
      },
    ],
  },

  techStack: {
    icon: Code2,
    title: "Technology Stack",
    items: [
      {
        name: "React",
        description: "Component-based user interface development",
      },
      {
        name: "TypeScript",
        description: "Type-safe and maintainable development",
      },
      {
        name: "Vite",
        description: "Fast development environment and build tooling",
      },
      {
        name: "Tailwind CSS",
        description: "Utility-first interface styling",
      },
      {
        name: "Zustand",
        description: "Lightweight application state management",
      },
      {
        name: "React Router",
        description: "Client-side application navigation",
      },
      {
        name: "Chrome Extension API",
        description: "Browser extension functionality",
      },
      {
        name: "Manifest V3",
        description: "Modern Chrome extension platform",
      },
      {
        name: "Lucide React",
        description: "Consistent interface iconography",
      },
    ],
  },

  development: {
    icon: Zap,
    title: "Development Highlights",
    items: [
      "Built using React and TypeScript.",
      "Used Vite for development and production builds.",
      "Styled the interface using Tailwind CSS.",
      "Implemented application state management with Zustand.",
      "Used React Router for application navigation.",
      "Developed both web application and Chrome extension versions.",
      "Integrated Chrome Extension API using Manifest V3.",
      "Organized 25+ utilities for everyday developer workflows.",
      "Built without a custom backend or cloud database.",
      "Deployed the web application using Vercel.",
      "Maintained source code in a public GitHub repository.",
    ],
  },

  closing: {
    title: "Built for Developers",
    description:
      "DevToolKit represents my approach to solving practical development problems through software. It combines useful utilities, modern frontend technologies and browser integration into one productivity-focused product. The web application is currently live, with the Chrome extension planned for a future Chrome Web Store release.",
  },
};
