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

import DevToolKit from "@/devtool-kit/images/devtoolkit.png";
import DevToolKitBlogHero from "@/devtool-kit/images/DevToolKit-Blog-Hero.png";

export { DevToolKit, DevToolKitBlogHero };

export const projectMeta = {
  category: "Featured Project · Developer Productivity Tool",
  title: "DevToolKit",
  tagline: "Simplify. Develop. Build Faster.",
  technologies: ["React", "TypeScript", "Vite"],
  author: "Md Faizan Ahmad",
};

export const projectSections = {
  about: {
    title: "About the Project",
    paragraphs: [
      "DevToolKit is a developer productivity toolkit featuring 25+ essential utilities designed to simplify everyday development tasks. It brings commonly used tools for formatting code, working with data, testing patterns, building API requests and handling other development operations into one organized platform.",
      "Instead of switching between multiple websites for individual utilities, developers can access useful tools from a single interface. DevToolKit is designed to be available as both a web application and a Chrome extension.",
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
      "Making the toolkit available through both a web application and a Chrome extension provides developers with different ways to access these utilities depending on their workflow.",
    ],
  },

  features: {
    title: "Key Features",
    items: [
      {
        icon: Braces,
        title: "JSON Formatter",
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
    title: "Available Across Platforms",
    items: [
      {
        icon: Monitor,
        title: "Web Application",
        description:
          "Access developer utilities through a responsive web application without installing additional software.",
      },
      {
        icon: Chrome,
        title: "Chrome Extension",
        description:
          "Use browser-based access through a Chrome extension developed with Chrome Extension API and Manifest V3.",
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
      "Designed to support both web application and Chrome extension platforms.",
      "Integrated Chrome Extension API using Manifest V3.",
      "Organized 25+ utilities for everyday developer workflows.",
      "Built as a frontend-focused application without a custom backend.",
    ],
  },

  closing: {
    title: "Built for Developers",
    description:
      "DevToolKit represents my approach to solving practical development problems through software. It combines useful utilities, modern frontend technologies and browser integration into one productivity-focused product designed to make everyday development tasks simpler.",
  },
};
