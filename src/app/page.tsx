"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Flame, ChefHat, Sparkles, Calendar, Utensils, MapPin, Phone } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="small"
      sizing="large"
      background="floatingGradient"
      cardStyle="soft-shadow"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Chopsticks"
          navItems={[
            { name: "About", id: "about" },
            { name: "Menu", id: "cuts" },
            { name: "Highlights", id: "experience" },
            { name: "Gallery", id: "team" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Book Table",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Welcome to Chopsticks Restaurant"
          description="Authentic Chinese & Continental Flavours in the heart of Manali. Experience the perfect blend of spice and comfort in our cozy mountain setting."
          tag="Est. 1995"
          tagIcon={Flame}
          background={{ variant: "plain" }}
          buttons={[
            { text: "View Menu", href: "#cuts" },
            { text: "Book Table", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/top-view-chinese-hot-pot_23-2149529780.jpg", imageAlt: "Authentic Stir-fried Noodles" },
            { imageSrc: "http://img.b2bpic.net/free-photo/salmon-salad-with-fresh-vegetables_140725-2439.jpg", imageAlt: "Signature Sizzlers" },
            { imageSrc: "http://img.b2bpic.net/free-photo/bowl-hot-soup-steaming-table-generated-by-ai_188544-39119.jpg", imageAlt: "Traditional Soups" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="Our Culinary Journey"
          tagIcon={ChefHat}
          title="Taste the Peaks"
          description="Chopsticks offers a unique dining journey in Manali, merging the bold, aromatic spices of Szechwan Chinese cuisine with the hearty comfort of Continental classics. Our cozy restaurant is the perfect retreat after a day of exploring the Himalayas."
          metrics={[
            { value: "25+", title: "Years Serving" },
            { value: "100%", title: "Fresh Produce" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/confident-young-indian-man-black-shirt-sitting-cafe_627829-5456.jpg"
          imageAlt="Chopsticks Restaurant Cozy Interior"
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="cuts" data-section="cuts">
        <ProductCardTwo
          title="Our Signature Menu"
          description="Indulge in our carefully curated selection of local and oriental delicacies."
          tag="Taste the Best"
          tagIcon={Utensils}
          products={[
            { id: "1", brand: "Chinese", name: "Sweet Corn Soup", price: "₹130", rating: 5, reviewCount: "150", imageSrc: "http://img.b2bpic.net/free-photo/corn-soup-green-bowl-wooden-table_123827-28629.jpg" },
            { id: "2", brand: "Specialty", name: "Fresh Trout Fish", price: "Market Rate", rating: 5, reviewCount: "200", imageSrc: "http://img.b2bpic.net/free-photo/fish-near-parsley-spices_23-2147753653.jpg" },
            { id: "3", brand: "Chinese", name: "Szechwan Chicken", price: "₹400", rating: 4, reviewCount: "120", imageSrc: "http://img.b2bpic.net/free-photo/fried-shrimps-with-red-green-peppers-wooden-cutting-board_141793-1660.jpg" },
            { id: "4", brand: "Sizzlers", name: "Special Sizzler", price: "₹620", rating: 5, reviewCount: "98", imageSrc: "http://img.b2bpic.net/free-photo/top-view-clay-plate-full-appetizers-beer-including-vegetable-salad-boiled-potatoes-grilled-chicken-legs-roasted-goldy-onion-sausages-cucmbers-tomatoes-sauces-ketchup-mayo_132075-13083.jpg" }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="experience" data-section="experience">
        <FeatureCardNineteen
          title="Why Choose Us?"
          description="What makes Chopsticks the premier dining destination in Manali."
          tag="Experience"
          features={[
            { tag: "Local", title: "Fresh Trout Special", subtitle: "Caught from the Beas", description: "Experience the freshest Himalayan trout, prepared with traditional mountain spices and a touch of Asian fusion.", imageSrc: "http://img.b2bpic.net/free-photo/high-angle-cook-cleaning-fish-kitchen_23-2150238933.jpg" },
            { tag: "Flavor", title: "Authentic Taste", subtitle: "True Szechwan Spices", description: "We use original Szechwan ingredients to ensure that every bite delivers an authentic, mouth-watering experience.", imageSrc: "http://img.b2bpic.net/free-photo/close-up-walnut-red-chilies-pomegranate-lettuce-garlic-table_23-2147953672.jpg" },
            { tag: "Comfort", title: "Family Friendly", subtitle: "Welcoming Atmosphere", description: "Bring your loved ones for a memorable dining experience in our spacious, warm, and inviting restaurant.", imageSrc: "http://img.b2bpic.net/free-photo/happy-african-american-family-talking-thanksgiving-meal-dining-room_637285-12989.jpg" }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTwo
          title="Our Gallery"
          description="A peek into our culinary kitchen and beautiful restaurant vibe."
          tag="Visuals"
          members={[
            { id: "1", name: "The Kitchen", role: "Crafting Flavours", description: "Our chefs take pride in every plate served.", imageSrc: "http://img.b2bpic.net/free-photo/male-chef-cutting-tomatoes-kitchen_23-2148763116.jpg" },
            { id: "2", name: "The Vibe", role: "Mountain Ambiance", description: "Relax in our cozy, elegantly decorated space.", imageSrc: "http://img.b2bpic.net/free-photo/classic-luxury-style-restaurant-with-tables-chairs_140725-9389.jpg" }
          ]}
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="Guest Voices"
          description="Loved by locals and travelers alike."
          tag="Testimonials"
          testimonials={[
            { id: "1", name: "Amit Kumar", handle: "@traveler", testimonial: "The Szechwan Chicken is simply out of this world. Must try!", imageSrc: "http://img.b2bpic.net/free-photo/very-good-smiling-brunette-woman-shows-ok-okay-hand-sign-looking-satisfied-recommend-great-deal-pleased-with-quality-standing-white-background_176420-46695.jpg" },
            { id: "2", name: "Deepa Sharma", handle: "@local", testimonial: "Perfect place for a family dinner. The trout is always fresh and delicious.", imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-brunette-woman-wearing-casual-sweater-standing-red-background-pointing-fingers-camera-with-happy-funny-face-good-energy-vibes_839833-6469.jpg" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Dining FAQs"
          description="Common questions about our services."
          faqs={[
            { id: "1", title: "Do you offer home delivery?", content: "Yes! We provide fast home delivery across Manali. Order via our WhatsApp button." },
            { id: "2", title: "Can I book for large groups?", content: "Absolutely, we accommodate large family bookings. Please call us in advance." }
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Visit Us"
          title="Location & Contact"
          description="Find us in the heart of Manali, Himachal Pradesh. Reach out for reservations or queries."
          tagIcon={MapPin}
          background={{ variant: "sparkles-gradient" }}
          buttonText="Get Directions"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Chopsticks"
          copyrightText="© 2025 Chopsticks Restaurant, Manali. All rights reserved."
          columns={[
            { title: "Menu", items: [{ label: "Soups", href: "#" }, { label: "Sizzlers", href: "#" }, { label: "Trout Special", href: "#" }] },
            { title: "Contact", items: [{ label: "+91 98765 43210", href: "tel:+919876543210" }, { label: "Manali, Himachal Pradesh", href: "#" }] }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}