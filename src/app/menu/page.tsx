"use client";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import Link from 'next/link';

export default function MenuPage() {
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

      <div id="full-menu" data-section="full-menu">
        <ProductCardThree
          title="Our Daily Evolving Menu"
          description="Experience the freshest seasonal seafood through our meticulously crafted, daily-changing menu. From exquisite oyster selections to signature entrées and decadent desserts, paired with an extensive wine and cocktail list."
          products={[
            { id: "menu-1", name: "Grilled Swordfish", price: "$48", imageSrc: "http://img.b2bpic.net/free-photo/delicious-cooked-salmon-fish-fillets-grilled-salmon-fish-fillet-fresh-green-lettuce-vegetable-tomato-salad-balanced-nutrition-concept-clean-eating-flexitarian-mediterranean-diet_1150-44559.jpg", imageAlt: "Gourmet grilled swordfish steak" },
            { id: "menu-2", name: "Seared Tuna", price: "$45", imageSrc: "http://img.b2bpic.net/free-photo/fish-salad-salmon-cucumber-apple-mashed-avocado-side-view_141793-3725.jpg", imageAlt: "Seared tuna steak with sesame crust" },
            { id: "menu-3", name: "Jumbo Lump Crab Cake", price: "$28", imageSrc: "http://img.b2bpic.net/free-photo/black-spaghetti-pasta-with-mussel-squid_1203-9502.jpg", imageAlt: "Jumbo lump crab cake" },
            { id: "menu-4", name: "Seafood Gumbo", price: "$22", imageSrc: "http://img.b2bpic.net/free-photo/grilled-charred-octopus_74190-774.jpg", imageAlt: "Traditional New Orleans seafood gumbo" },
            { id: "menu-5", name: "Classic Tiramisu", price: "$15", imageSrc: "http://img.b2bpic.net/free-photo/delicious-dessert-plate-with-tea-plants-high-angle-view-white-wooden-background_176474-3765.jpg", imageAlt: "Classic tiramisu dessert" },
            { id: "menu-6", name: "Signature Cocktail", price: "$16", imageSrc: "http://img.b2bpic.net/free-photo/bartender-is-making-cocktail-bar-counter-lounge_482257-45308.jpg", imageAlt: "Hand-crafted signature cocktail" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="blog-seasonal" data-section="blog-seasonal">
        <BlogCardThree
          title="Seasonal Culinary Insights"
          description="Explore the stories behind our ingredients and the inspiration for our seasonal dishes. Discover chef's notes and special features from the GW Fins kitchen."
          blogs={[
            { id: "blog-1", category: "Seasonal", title: "Harvesting the Best: Fall Flavors at GW Fins", excerpt: "Our chefs embrace the bounty of fall, incorporating seasonal produce and fresh catches into innovative dishes.", imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-holding-green-pepper_23-2148296946.jpg", imageAlt: "Chef selecting fresh market vegetables", authorName: "Chef Mike", authorAvatar: "http://img.b2bpic.net/free-photo/joyful-young-male-chef-wearing-uniform-looking-side-smiling-isolated-brown-background_141793-133515.jpg", date: "October 26, 2024" },
            { id: "blog-2", category: "Wine & Dine", title: "Perfect Pairings: Elevating Your Seafood Experience", excerpt: "Discover the art of wine pairing with our in-house sommelier. Learn which wines complement our signature seafood dishes.", imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-inspecting-glass-wine_23-2148060593.jpg", imageAlt: "Wine tasting glasses with dark background", authorName: "Sommelier Jane", authorAvatar: "http://img.b2bpic.net/free-photo/happy-waiter-holding-tray-with-champagne_23-2148245008.jpg", date: "November 10, 2024" },
            { id: "blog-3", category: "Behind the Scenes", title: "From Dock to Dish: Our Commitment to Freshness", excerpt: "A glimpse into our daily routine of sourcing the freshest seafood and transforming it into culinary masterpieces.", imageSrc: "http://img.b2bpic.net/free-photo/view-assortment-seafood-with-other-garnish-ingredients_52683-107825.jpg", imageAlt: "Chef preparing raw fish for sushi", authorName: "GW Fins Team", authorAvatar: "http://img.b2bpic.net/free-photo/man-holding-mexican-flag-full-shot_23-2149522631.jpg", date: "November 22, 2024" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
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