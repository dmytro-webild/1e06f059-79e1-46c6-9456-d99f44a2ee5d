"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Award, Camera, Database, Globe, MapPin, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSmall"
        background="noiseDiagonalGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Models",
          id: "#models",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Metrics",
          id: "#metrics",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      brandName="Realme"
      button={{
        text: "Buy Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Experience Realme Rotate Explore Own"
      description="Discover 15 flagship and midrange phones in stunning 3D. Compare specs, see every detail, and find your perfect match in seconds."
      tag="Next-Gen 3D Showcase"
      buttons={[
        {
          text: "Explore All Models",
          href: "#models",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-smartphone-with-live-abstract-wallpaper-coming-out-screen_23-2151033640.jpg",
          imageAlt: "sleek smartphone dark studio",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/smartphone-taking-picture_1162-85.jpg",
          imageAlt: "tech smartphone lens detail",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/variety-gradient-shades-with-turquoise-bubbles_23-2148290046.jpg",
          imageAlt: "smartphone profile design",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-social-media-still-life_23-2149019157.jpg",
          imageAlt: "smartphone screen tech interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/arabic-mobiles-perspective-side_187299-38071.jpg",
          imageAlt: "dual smartphones product mockup",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Zap,
          title: "Ultra-Fast Charging",
          description: "Power up in minutes with proprietary Dart Charge technology.",
        },
        {
          icon: Camera,
          title: "Pro-Grade Optics",
          description: "Capture life's details with advanced AI camera sensor systems.",
        },
        {
          icon: Database,
          title: "Flagship Performance",
          description: "High-performance chipsets for smooth gaming and multitasking.",
        },
      ]}
      title="Innovation at Your Fingertips"
      description="Realme devices pack cutting-edge performance, advanced camera systems, and lightning-fast charging."
    />
  </div>

  <div id="models" data-section="models">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "GT Neo 6 SE",
          price: "$399",
          imageSrc: "http://img.b2bpic.net/free-photo/smartphone-device-with-minimalist-monochrome-background_23-2150763340.jpg",
          imageAlt: "black flagship smartphone product",
        },
        {
          id: "2",
          name: "Realme 12 Pro+",
          price: "$449",
          imageSrc: "http://img.b2bpic.net/free-photo/new-cell-phone-colorful-background_58702-4935.jpg",
          imageAlt: "cyan smartphone professional shot",
        },
        {
          id: "3",
          name: "GT 5 Pro",
          price: "$699",
          imageSrc: "http://img.b2bpic.net/free-photo/industrial-engineer-works-with-cad-software-isolated-mockup_482257-116383.jpg",
          imageAlt: "gaming smartphone design focus",
        },
        {
          id: "4",
          name: "Realme C67",
          price: "$199",
          imageSrc: "http://img.b2bpic.net/free-photo/new-cell-phone-colorful-background_58702-5225.jpg",
          imageAlt: "slim ceramic smartphone luxury",
        },
        {
          id: "5",
          name: "Realme 11 Pro",
          price: "$349",
          imageSrc: "http://img.b2bpic.net/free-photo/natural-background-water-pool-texture-close-up_169016-22523.jpg",
          imageAlt: "camera focal lens smartphone",
        },
        {
          id: "6",
          name: "Realme 13i",
          price: "$229",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-cleaning-composition-with-smartphone-template_23-2148133341.jpg",
          imageAlt: "classic smartphone studio shot",
        },
      ]}
      title="Our Phone Lineup"
      description="Browse our 15 latest models, ranging from budget-friendly reliable daily drivers to extreme performance flagship powerhouses."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100M+",
          title: "Devices Sold",
          description: "Serving millions of users globally.",
          icon: Globe,
        },
        {
          id: "m2",
          value: "20+",
          title: "Global Markets",
          description: "Expanding reach and brand trust.",
          icon: MapPin,
        },
        {
          id: "m3",
          value: "500+",
          title: "R&D Patents",
          description: "Dedicated to innovation.",
          icon: Award,
        },
      ]}
      title="Global Impact"
      description="Driving the future of affordable high-end technology worldwide."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "TechRadar",
        "The Verge",
        "Gadgets360",
        "AndroidAuthority",
        "GSMArena",
      ]}
      title="Recognized by Tech Leaders"
      description="Featured and recommended by the world's leading technology publications."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@sarahtech",
          testimonial: "The performance of the GT series changed how I work. Incredibly fast.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-female-dentist-dentistry-concept-dental-treatment_169016-67131.jpg",
        },
        {
          id: "2",
          name: "Michael K.",
          handle: "@mikekdev",
          testimonial: "Camera quality on the pro series is unmatched at this price point.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-cozy-office_23-2149739353.jpg",
        },
        {
          id: "3",
          name: "Emily R.",
          handle: "@emilyreviews",
          testimonial: "Realme is redefining what affordable high-performance really means.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-girl-stretches-her-hands-camera-emotion-concept_169016-66067.jpg",
        },
        {
          id: "4",
          name: "David L.",
          handle: "@davidtech",
          testimonial: "Unbeatable battery life. Perfect for my long traveling days.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-shaved-head-male-dressed-grey-suit-dark-grey-background_613910-11352.jpg",
        },
        {
          id: "5",
          name: "Anna P.",
          handle: "@annaphotos",
          testimonial: "I love the sleek design and user-friendly interface. Fantastic phone.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-beautiful-modern-woman-with-copy-space_23-2148342420.jpg",
        },
      ]}
      showRating={true}
      title="Loved by Our Community"
      description="Don't just take our word for it—join the millions of satisfied users."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Does Realme ship globally?",
          content: "Yes, we ship to over 20 countries worldwide with local support.",
        },
        {
          id: "2",
          title: "What is the warranty period?",
          content: "All smartphones come with a standard 12-month manufacturer warranty.",
        },
        {
          id: "3",
          title: "How can I compare models?",
          content: "Our online 3D comparison tool allows you to overlay specs and designs.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Get clear answers to your most common questions about our products."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Stay Updated"
      title="Join the Realme Movement"
      description="Sign up for exclusive offers, new product announcements, and tech insights."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/cyber-monday-celebration_23-2151835520.jpg"
      logoText="Realme"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Warranty",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
