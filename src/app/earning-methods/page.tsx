"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FeatureHoverPattern from "@/components/sections/feature/featureHoverPattern/FeatureHoverPattern";
import AboutMetric from "@/components/sections/about/AboutMetric";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterCard from "@/components/sections/footer/FooterCard";
import Link from "next/link";
import { Mail, TrendingUp, Users, Globe, Briefcase, DollarSign, Zap, Code, Headphones, BarChart3, Twitter, Linkedin, Youtube } from "lucide-react";

export default function EarningMethodsPage() {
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
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="AIEarnings"
          navItems={[
            { name: "AI Tools", id: "/" },
            { name: "Earning Methods", id: "/earning-methods" },
            { name: "Blog", id: "/blog" },
            { name: "Resources", id: "/" },
          ]}
          button={{
            text: "Subscribe",
            href: "#newsletter",
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="earning-opportunities" data-section="earning-opportunities" className="py-16 md:py-20">
        <FeatureHoverPattern
          title="Proven Online Earning Methods"
          description="Discover legitimate and sustainable ways to earn money online using AI tools and digital skills"
          tag="Income Streams"
          features={[
            {
              icon: Briefcase,
              title: "Freelance Services",
              description: "Offer AI-powered services like content writing, video editing, and graphic design to clients worldwide",
            },
            {
              icon: DollarSign,
              title: "Digital Products",
              description: "Create and sell AI-generated templates, courses, presets, and digital assets for passive income",
            },
            {
              icon: BarChart3,
              title: "Affiliate Marketing",
              description: "Promote AI tools and earn commissions through affiliate programs and partnerships",
            },
            {
              icon: Code,
              title: "AI Automation Services",
              description: "Help businesses automate workflows and save costs with AI tools and custom integrations",
            },
            {
              icon: Zap,
              title: "Content Monetization",
              description: "Build audiences on YouTube, Medium, and Substack while monetizing with ads and sponsorships",
            },
            {
              icon: Headphones,
              title: "Virtual Assistance",
              description: "Provide AI-powered virtual assistant services for businesses needing administrative support",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="earning-metrics" data-section="earning-metrics" className="py-16 md:py-20">
        <AboutMetric
          title="Real Results from Our Community Members"
          metrics={[
            { icon: Users, label: "Active Earners", value: "15K+" },
            { icon: TrendingUp, label: "Avg Monthly Income Growth", value: "45%" },
            { icon: Globe, label: "Countries Represented", value: "95+" },
            { icon: DollarSign, label: "Total Earnings Generated", value: "$2.5M+" },
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="earning-cta" data-section="earning-cta" className="py-16 md:py-20">
        <ContactCTA
          tag="Get Started"
          tagIcon={Mail}
          title="Ready to Start Your Earning Journey?"
          description="Join thousands of people earning money with AI tools. Get access to our comprehensive guides, community support, and exclusive resources to maximize your earning potential."
          buttons={[
            { text: "Join Free Community", href: "#newsletter" },
            { text: "View Success Stories", href: "/" },
          ]}
          background={{ variant: "gradient-bars" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="AIEarnings"
          copyrightText="© 2025 AIEarnings.com | Discover AI Tools & Online Earning Methods"
          socialLinks={[
            { icon: Twitter, href: "https://twitter.com/aiearnings", ariaLabel: "Follow us on Twitter" },
            { icon: Linkedin, href: "https://linkedin.com/company/aiearnings", ariaLabel: "Connect on LinkedIn" },
            { icon: Youtube, href: "https://youtube.com/@aiearnings", ariaLabel: "Subscribe on YouTube" },
            { icon: Mail, href: "mailto:hello@aiearnings.com", ariaLabel: "Email us" },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}