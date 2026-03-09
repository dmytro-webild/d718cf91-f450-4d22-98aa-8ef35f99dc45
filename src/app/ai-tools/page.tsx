"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FeatureHoverPattern from "@/components/sections/feature/featureHoverPattern/FeatureHoverPattern";
import AboutMetric from "@/components/sections/about/AboutMetric";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterCard from "@/components/sections/footer/FooterCard";
import {
  Zap,
  Image,
  Code,
  Video,
  BarChart3,
  Headphones,
  BarChart3 as Analytics,
  Workflow,
  Brain,
  Users,
  TrendingUp,
  Globe,
  Mail,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";

export default function AIToolsPage() {
  const navItems = [
    { name: "AI Tools", id: "tools" },
    { name: "Earning Methods", id: "earning" },
    { name: "Blog", id: "articles" },
    { name: "Resources", id: "resources" },
  ];

  const aiCategoryTools = [
    {
      icon: Zap,
      title: "Chat & Writing",
      description:
        "ChatGPT, Claude, and other LLMs for content generation and communication tasks",
    },
    {
      icon: Image,
      title: "Visual Creation",
      description:
        "AI image generators including DALL-E, Midjourney, Stable Diffusion, and more",
    },
    {
      icon: Code,
      title: "Development",
      description:
        "GitHub Copilot, Codeium, and AI coding assistants for faster development",
    },
    {
      icon: Video,
      title: "Video & Animation",
      description:
        "AI video creation, editing, and animation tools for professional content",
    },
    {
      icon: BarChart3,
      title: "Analytics & Data",
      description:
        "AI-powered data analysis, predictions, and business intelligence tools",
    },
    {
      icon: Brain,
      title: "Machine Learning",
      description:
        "AutoML platforms and ML tools for building AI solutions without expertise",
    },
  ];

  const toolStats = [
    { icon: BarChart3, label: "Total Tools Reviewed", value: "500+" },
    { icon: Zap, label: "Active Platforms", value: "120+" },
    { icon: Users, label: "User Recommendations", value: "25K+" },
    { icon: TrendingUp, label: "Tools Added Monthly", value: "50+" },
  ];

  const socialLinks = [
    {
      icon: Twitter,
      href: "https://twitter.com/aiearnings",
      ariaLabel: "Follow us on Twitter",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/company/aiearnings",
      ariaLabel: "Connect on LinkedIn",
    },
    {
      icon: Youtube,
      href: "https://youtube.com/@aiearnings",
      ariaLabel: "Subscribe on YouTube",
    },
    {
      icon: Mail,
      href: "mailto:hello@aiearnings.com",
      ariaLabel: "Email us",
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="small"
      sizing="largeSizeMediumTitles"
      background="grid"
      cardStyle="glass-depth"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      {/* Navbar */}
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="AIEarnings"
          navItems={navItems}
          button={{ text: "Subscribe", href: "#newsletter" }}
          animateOnLoad={true}
        />
      </div>

      {/* AI Tools Categories */}
      <div id="tools-categories" data-section="tools-categories">
        <FeatureHoverPattern
          title="Explore AI Tools by Category"
          description="Browse and discover the best AI tools organized by functionality and use case"
          tag="Comprehensive Directory"
          features={aiCategoryTools}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      {/* Tools Statistics */}
      <div id="tools-stats" data-section="tools-stats">
        <AboutMetric
          title="AI Tools Database - Comprehensive and Up-to-Date"
          metrics={toolStats}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      {/* Popular Tools CTA */}
      <div id="popular-tools-cta" data-section="popular-tools-cta">
        <ContactCTA
          tag="Discover More"
          tagIcon={Zap}
          title="Explore Full AI Tools Database"
          description="Access our comprehensive database of AI tools with detailed reviews, pricing comparisons, and user ratings to find the perfect solution for your needs"
          buttons={[
            { text: "Browse All Tools", href: "/" },
            { text: "Compare Tools", href: "/" },
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      {/* Footer */}
      <div id="footer" data-section="footer">
        <FooterCard
          logoText="AIEarnings"
          copyrightText="© 2025 AIEarnings.com | Discover AI Tools & Online Earning Methods"
          socialLinks={socialLinks}
        />
      </div>
    </ThemeProvider>
  );
}