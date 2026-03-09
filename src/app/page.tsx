"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroCarouselLogo from "@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo";
import FeatureHoverPattern from "@/components/sections/feature/featureHoverPattern/FeatureHoverPattern";
import BlogCardOne from "@/components/sections/blog/BlogCardOne";
import AboutMetric from "@/components/sections/about/AboutMetric";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterCard from "@/components/sections/footer/FooterCard";
import {
  Zap,
  Image,
  Code,
  Video,
  BarChart3,
  Headphones,
  Users,
  TrendingUp,
  Globe,
  Mail,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";

export default function HomePage() {
  const navItems = [
    { name: "AI Tools", id: "tools" },
    { name: "Earning Methods", id: "earning" },
    { name: "Blog", id: "articles" },
    { name: "Resources", id: "resources" },
  ];

  const heroSlides = [
    {
      imageSrc:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/modern-ai-workspace-with-multiple-monito-1773033448515-a21894a9.png?_wi=1",
      imageAlt: "Modern AI workspace with productivity dashboards",
    },
    {
      imageSrc:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/comprehensive-online-earning-dashboard-w-1773033449035-5c727fec.png?_wi=1",
      imageAlt: "Online earning dashboard with growth charts",
    },
    {
      imageSrc:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/futuristic-technology-innovation-scene-w-1773033448846-8c0ce776.png?_wi=1",
      imageAlt: "Futuristic technology and AI innovation",
    },
  ];

  const features = [
    {
      icon: Zap,
      title: "ChatGPT & LLMs",
      description:
        "Advanced language models for content creation, coding, and problem-solving tasks",
    },
    {
      icon: Image,
      title: "AI Image Generators",
      description:
        "Generate stunning visuals with DALL-E, Midjourney, and Stable Diffusion",
    },
    {
      icon: Code,
      title: "Code Assistants",
      description:
        "AI-powered coding tools like GitHub Copilot and Codeium for faster development",
    },
    {
      icon: Video,
      title: "Video Creation",
      description:
        "Create professional videos with AI automation tools and voiceovers",
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description:
        "Leverage AI for data analysis, predictions, and business intelligence",
    },
    {
      icon: Headphones,
      title: "Audio & Music",
      description:
        "AI tools for music production, podcast editing, and audio enhancement",
    },
  ];

  const blogs = [
    {
      id: "1",
      category: "AI Tools",
      title: "Top 10 AI Tools for Content Creators in 2025",
      excerpt:
        "Discover the most powerful AI tools that content creators are using to automate workflows and boost productivity",
      imageSrc:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/content-creator-using-advanced-ai-tools--1773033449142-4c01b58c.png?_wi=1",
      imageAlt: "Content creator using AI tools",
      authorName: "Sarah Johnson",
      authorAvatar:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/professional-headshot-of-a-confident-wom-1773033448294-255d30cf.png",
      date: "15 Jan 2025",
    },
    {
      id: "2",
      category: "Earning Methods",
      title: "How to Make $500/Month with AI Freelancing",
      excerpt:
        "Learn proven strategies to earn money online by offering AI-powered services to clients worldwide",
      imageSrc:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/successful-freelancer-working-on-laptop--1773033450070-f2ebb6de.png?_wi=1",
      imageAlt: "Freelancer earning money online",
      authorName: "Michael Chen",
      authorAvatar:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/professional-headshot-of-a-man-in-tech-i-1773033449890-59aa529f.png",
      date: "12 Jan 2025",
    },
    {
      id: "3",
      category: "Tech Tutorials",
      title: "AI Image Generation: A Beginner's Guide",
      excerpt:
        "Complete walkthrough for creating professional images with AI tools like Midjourney and DALL-E",
      imageSrc:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/showcase-of-ai-generated-artwork-and-ima-1773033450204-11a6de1f.png?_wi=1",
      imageAlt: "AI generated artwork showcase",
      authorName: "Emily Rodriguez",
      authorAvatar:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/professional-headshot-of-a-creative-woma-1773033448602-1823b936.png",
      date: "10 Jan 2025",
    },
    {
      id: "4",
      category: "Online Earning",
      title: "Monetize Your Skills: 7 Passive Income Ideas",
      excerpt:
        "Explore legitimate passive income opportunities using AI tools and digital products",
      imageSrc:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/passive-income-strategy-visualization-wi-1773033451727-7745b5d6.png?_wi=1",
      imageAlt: "Passive income strategy visualization",
      authorName: "David Park",
      authorAvatar:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/professional-headshot-of-an-accomplished-1773033448187-58658035.png",
      date: "08 Jan 2025",
    },
    {
      id: "5",
      category: "Mobile Apps",
      title: "Best AI Apps for iOS & Android 2025",
      excerpt:
        "Essential AI-powered mobile applications that boost productivity and help you earn money on the go",
      imageSrc:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/multiple-smartphones-and-tablets-display-1773033448786-b2ec78d5.png?_wi=1",
      imageAlt: "Mobile devices with AI apps",
      authorName: "Lisa Wong",
      authorAvatar:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/professional-headshot-of-a-confident-asi-1773033448064-dca6e512.png",
      date: "05 Jan 2025",
    },
    {
      id: "6",
      category: "Resources",
      title: "Free AI Tools & Resources Compilation",
      excerpt:
        "Comprehensive list of free and affordable AI tools you can start using today without credit card",
      imageSrc:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/organized-collection-of-free-ai-tools-an-1773033449229-7010c43d.png?_wi=1",
      imageAlt: "Free AI tools collection",
      authorName: "James Martinez",
      authorAvatar:
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ah6y47BoNsGs1NgL9bO49giPrM/professional-headshot-of-a-man-with-frie-1773033448315-1b5c716b.png",
      date: "02 Jan 2025",
    },
  ];

  const metrics = [
    { icon: Users, label: "Active Users", value: "50K+" },
    { icon: BarChart3, label: "AI Tools Reviewed", value: "500+" },
    { icon: TrendingUp, label: "Success Stories", value: "10K+" },
    { icon: Globe, label: "Countries Reached", value: "120+" },
  ];

  const partners = [
    "TechCrunch",
    "Product Hunt",
    "Forbes",
    "Hacker News",
    "AI News Daily",
    "Indie Hackers",
    "Dev.to",
    "Medium",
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

      {/* Hero Section */}
      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="AI EARNINGS"
          description="Discover the best AI tools, apps, and proven online earning methods to boost productivity and grow your income"
          buttons={[
            { text: "Explore Tools", href: "ai-tools" },
            { text: "Earning Guide", href: "#earning" },
          ]}
          slides={heroSlides}
          autoplayDelay={5000}
          showDimOverlay={true}
        />
      </div>

      {/* Trending Tools Section */}
      <div id="trending-tools" data-section="trending-tools" className="py-16 md:py-20">
        <FeatureHoverPattern
          title="Trending AI Tools"
          description="Discover the most popular and powerful AI tools transforming how people work and earn"
          tag="Featured This Week"
          features={features}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      {/* Featured Articles Section */}
      <div id="featured-articles" data-section="featured-articles" className="py-16 md:py-20 bg-background-accent/5">
        <BlogCardOne
          title="Latest Articles"
          description="Stay updated with the newest AI tools, earning strategies, and tech tutorials"
          tag="Blog"
          blogs={blogs}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          carouselMode="buttons"
        />
      </div>

      {/* About Metrics Section */}
      <div id="about" data-section="about">
        <AboutMetric
          title="Empowering Millions with AI Knowledge and Earning Opportunities"
          metrics={metrics}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      {/* Social Proof Section */}
      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Industry Leaders"
          description="Join thousands of professionals, entrepreneurs, and students using our platform"
          tag="Featured On"
          names={partners}
          textboxLayout="default"
          useInvertedBackground={true}
          speed={40}
          showCard={true}
        />
      </div>

      {/* Newsletter CTA Section */}
      <div id="newsletter-cta" data-section="newsletter-cta" className="py-16 md:py-20">
        <ContactCTA
          tag="Newsletter"
          tagIcon={Mail}
          title="Get the Latest AI Tools & Earning Strategies"
          description="Subscribe to our weekly newsletter and receive curated AI tools, proven earning methods, and exclusive tips delivered directly to your inbox"
          buttons={[
            { text: "Subscribe Now", href: "#newsletter-form" },
            { text: "View Archives", href: "/newsletter-archives" },
          ]}
          background={{ variant: "gradient-bars" }}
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