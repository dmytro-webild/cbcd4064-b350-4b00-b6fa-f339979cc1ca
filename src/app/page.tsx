"use client";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import Link from 'next/link';

export default function HomePage() {
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Private Events", href: "/private-events" },
    { name: "Reservations", href: "/reservations" },
    { name: "About", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
    { name: "Dietary", href: "/dietary-accommodations" }
  ];

  const footerNavItems = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Private Events", href: "/private-events" },
    { label: "Reservations", href: "/reservations" }
  ];

  const aboutUsNavItems = [
    { label: "Our Story", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Dietary Accommodations", href: "/dietary-accommodations" }
  ];

  const connectNavItems = [
    { label: "Contact", href: "/contact" },
    { label: "Directions", href: "https://www.google.com/maps/dir/?api=1&destination=808+Bienville+Street,+New+Orleans,+LA+70112" },
    { label: "Subscribe to Newsletter", href: "#" }
  ];

  const legalNavItems = [
    { label: "Website Accessibility", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" }
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="largeSizeMediumTitles"
      background="none"
      cardStyle="glass-depth"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="GW Fins"
          logoSrc="http://img.b2bpic.net/free-photo/man-holding-mexican-flag-full-shot_23-2149522631.jpg"
          logoAlt="GW Fins logo"
          navItems={navItems.map(item => ({ name: item.name, id: item.href }))}
          button={{ text: "Reserve a Table", href: "/reservations" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="GW Fins"
          description="New Orleans' Premier Fine Dining Seafood Restaurant.\nThe finest seasonal seafood meets culinary artistry in the heart of New Orleans."
          imageSrc="http://img.b2bpic.net/free-photo/woman-eating-tomato-salad-with-mozzarella-mint-served-with-white-wine_141793-2465.jpg"
          imageAlt="Beautifully plated seafood dish with elegant dining ambiance"
          showDimOverlay={true}
          textPosition="bottom"
          buttons={[
            { text: "Reserve a Table", href: "/reservations" },
            { text: "Explore the Menu", href: "/menu" },
          ]}
          useInvertedBackground={false}
        />
      </div>

      <div id="about-philosophy" data-section="about-philosophy">
        <InlineImageSplitTextAbout
          heading={[{ type: "text", content: "Culinary Excellence Rooted in New Orleans Tradition" }]}
          description="At GW Fins, our philosophy is simple yet profound: to showcase the unparalleled beauty of fresh, seasonal seafood. Our chefs meticulously craft a daily-changing menu, employing subtle techniques that elevate the natural flavors and textures of each day's freshest catch. Experience elegant simplicity and exceptional Southern hospitality."
          buttons={[{ text: "Learn Our Story", href: "/about" }]} 
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/man-preparing-salad-with-fresh-vegetables-wooden-table-cooking-tasty-healthy-food-black-background-vegetarian-food-healthy-cooking-concept-close-up_639032-431.jpg"
          imageAlt="Chef artfully preparing fresh seafood"
        />
      </div>

      <div id="signature-dining" data-section="signature-dining">
        <ProductCardThree
          title="The Daily Catch: A Culinary Journey"
          description="Savor our chef-crafted seasonal seafood, a testament to the ocean's bounty and our passion for culinary artistry. Each dish is a fresh daily catch, expertly prepared and thoughtfully paired with fine wines for an unforgettable dining experience in an upscale New Orleans atmosphere."
          products={[
            { id: "dish-1", name: "Pan-Seared Scallops", price: "$42", imageSrc: "http://img.b2bpic.net/free-photo/bread-sandwich-with-turkey-meat-mozarella-herbs-white-plate_114579-3090.jpg", imageAlt: "Gourmet pan-seared scallops plated" },
            { id: "dish-2", name: "Whole Roasted Branzino", price: "$58", imageSrc: "http://img.b2bpic.net/free-photo/seabass-barramundi-fish-meat-steak_74190-747.jpg", imageAlt: "Whole roasted branzino with lemon and herbs" },
            { id: "dish-3", name: "Oyster Selection", price: "$30", imageSrc: "http://img.b2bpic.net/free-photo/freshness-oysters-plates_1398-5019.jpg", imageAlt: "Fresh shucked oysters on ice with lemon" },
            { id: "dish-4", name: "Lobster Thermidor", price: "$65", imageSrc: "http://img.b2bpic.net/free-photo/delicious-seafood-meal_23-2151713211.jpg", imageAlt: "Rich and creamy lobster thermidor" },
            { id: "dish-5", name: "Chocolate Lava Cake", price: "$14", imageSrc: "http://img.b2bpic.net/free-photo/chocolate-fondue-with-vanilla-ice-cream_114579-1134.jpg", imageAlt: "Decadent chocolate lava cake with berries" },
            { id: "dish-6", name: "Wine Pairing", price: "Varies", imageSrc: "http://img.b2bpic.net/free-photo/wooden-table-with-glasses_1203-1742.jpg", imageAlt: "Sommelier pouring red wine into a glass" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="dress-code" data-section="dress-code">
        <FeatureCardTwentyEight
          title="An Evening of Refined Comfort"
          description="To ensure a pleasant dining experience for all our guests, we kindly observe a refined dress code. We encourage attire that reflects the sophisticated yet welcoming atmosphere of GW Fins."
          features={[
            { id: "dc-1", title: "Collared Shirts Required", subtitle: "Gentlemen are kindly asked to wear collared shirts.", category: "Attire", value: "" },
            { id: "dc-2", title: "Dressy Bottoms", subtitle: "Slacks, dress jeans, and dress shorts are welcome.", category: "Attire", value: "" },
            { id: "dc-3", title: "No Athletic Wear", subtitle: "T-shirts, cut-off shorts, athletic wear, and baseball caps are not permitted.", category: "Restrictions", value: "" },
            { id: "dc-4", title: "Hats Off in Dining Room", subtitle: "Gentlemen are asked to remove hats in the dining room.", category: "Etiquette", value: "" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="home-contact" data-section="home-contact">
        <ContactSplit
          tag="Reservations & Contact"
          title="Your Table Awaits"
          description="Reserve your experience at GW Fins, New Orleans' premier seafood destination. We look forward to welcoming you for an evening of exquisite dining. For inquiries beyond reservations, please use the form below.\n\n808 Bienville Street, New Orleans, LA 70112\n(504) 581-3467\n\nHours:\nMonday - Thursday: 5:00 PM - 9:30 PM\nFriday - Saturday: 5:00 PM - 10:00 PM\nSunday: 5:00 PM - 9:30 PM"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          mediaAnimation="opacity"
          imageSrc="http://img.b2bpic.net/free-photo/watercolor-city-illustrated_23-2151768897.jpg"
          imageAlt="Map of GW Fins location in New Orleans"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            { title: "Explore", items: footerNavItems },
            { title: "About Us", items: aboutUsNavItems },
            { title: "Connect", items: connectNavItems },
            { title: "Legal", items: legalNavItems },
          ]}
          bottomLeftText="© 2024 GW Fins. All rights reserved."
          bottomRightText="Made with ❤️ by Popmenu"
        />
      </div>
    </ThemeProvider>
  );
}