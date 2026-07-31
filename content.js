/**
 * content.js - SINGLE SOURCE OF TRUTH FOR ALL DATA, TEXT, IMAGES, AND LINKS
 * Pickup Global Paints Pvt. Ltd.
 */

const SITE_DATA = {
  meta: {
    title: "Pickup Global Paints Pvt. Ltd. – PAINTS SAHI MILEGA YAHI",
    description: "Pickup Global Paint Pvt Ltd offers premium range of exterior emulsions, interior silk paints, damp control waterproofing, sleek kitchens, and painting tools.",
    tagline: "PAINTS SAHI MILEGA YAHI",
    copyright: "© 2026 Pickup Global Paint Pvt. Ltd. All Rights Reserved. | Designed by <a href=\"https://hiideals.com/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"hover:underline font-bold text-amber-300\">Hi-Ideals</a>"
  },

  contact: {
    phone: "+91 9900608865",
    phoneSecondary: "+91 9008759999",
    phoneHref: "tel:+919900608865",
    email: "pickupglobalpaint@gmail.com",
    emailHref: "mailto:pickupglobalpaint@gmail.com",
    headOffice: "Pickup Global Paint Pvt Ltd building No:44, S Neliya, Street 515, KR Puram, Bengaluru : 560049",
    regionalOffice: "Pickup Global Paint Pvt Ltd. KHB Complex, Near RTO Office Opp. Shop no: 80/A, Nuboad, Bidar-585402",
    hours: "Mon - Sat: 9:00 AM - 7:00 PM"
  },

  socialLinks: {
    facebook: "https://www.facebook.com/profile.php?id=61586788623579",
    instagram: "https://www.instagram.com/pickupglobalpaint/",
    twitter: "https://x.com/pickup1984",
    youtube: "https://www.youtube.com/@pickupglobalpaint",
    whatsapp: "https://wa.me/+918431448865"
  },

  navigation: [
    { name: "Home", href: "index.html" },
    { name: "About Us", href: "about-us.html" },
    { name: "Products", href: "javascript:void(0);", hasDropdown: true, isMegamenu: true },
    { name: "Services", href: "javascript:void(0);", hasDropdown: true, isServicesDropdown: true },
    { name: "Colours", href: "javascript:void(0);", hasDropdown: true, isColoursMegamenu: true },
    { name: "Gallery", href: "gallery.html" },
    { name: "Contact", href: "contact.html" }
  ],

  // Services Dropdown Items (Media 1)
  servicesDropdown: [
    { name: "Painting", href: "painting.html" },
    { name: "Interior solutions", href: "interior-solutions.html" },
    { name: "Waterproofing", href: "waterproofing.html" },
    { name: "Sleek Kitchen", href: "sleek-kitchen.html" },
    { name: "Bathroom design & execution", href: "bathroom-design-execution.html" },
    { name: "Wood & Steel Furniture", href: "wood-steel-furniture.html" },
    { name: "Interior Design Accessories Supply", href: "interior-design-accessories-supply.html" }
  ],

  // Navbar Products MegaMenu Dropdown Data
  megamenu: [
    {
      heading: "FOR INTERIOR WALLS",
      image: "Images/Home/Interier.webp",
      links: [
        { name: "Paints", href: "paints.html" },
        { name: "Textures", href: "textures.html" },
        { name: "Wallpapers", href: "wallpapers.html" }
      ]
    },
    {
      heading: "FOR EXTERIOR WALLS",
      image: "Images/Home/Etrire.webp",
      links: [
        { name: "Paints", href: "paints.html?cat=exterior" },
        { name: "Textures", href: "textures.html?cat=exterior" }
      ]
    },
    {
      heading: "WATERPROOFING",
      image: "Images/Home/Woterproof.webp",
      links: [
        { name: "All products", href: "javascript:void(0);", disabled: true },
        { name: "Bathrooms", href: "javascript:void(0);", disabled: true },
        { name: "Cracks & joints", href: "javascript:void(0);", disabled: true },
        { name: "Terrace & tanks", href: "javascript:void(0);", disabled: true },
        { name: "Interior", href: "javascript:void(0);", disabled: true }
      ]
    },
    {
      heading: "INTERIOR",
      badge: "NEW",
      image: "Images/Home/Wood.webp",
      links: [
        { name: "Wood Finishes", href: "javascript:void(0);", disabled: true },
        { name: "Metal paints", href: "javascript:void(0);", disabled: true },
        { name: "Undercoats", href: "javascript:void(0);", disabled: true }
      ]
    }
  ],

  heroSlides: [
    { id: "slide-damp-control", image: "Images/Home/slider1-1.webp", alt: "Damp Control" },
    { id: "slide-pg-lotus", image: "Images/Home/Slider2.webp", alt: "PG Lotus" },
    { id: "slide-pg-guard", image: "Images/Home/Slider3.webp", alt: "PG Guard" },
    { id: "slide-pg-pro-hd", image: "Images/Home/Slider4.webp", alt: "PG Professional HD" },
    { id: "slide-pg-decorative", image: "Images/Home/Slider5.webp", alt: "PG Decorative" }
  ],

  categoriesHeader: {
    tagline: "EXPLORE PRODUCTS",
    title: "We Provide a Complete Range of Wall Paints & Painting tools for all your needs"
  },

  categoryCards: [
    {
      title: "Exterior Paints",
      description: "Exterior paints designed to protect your walls from harsh weather while enhancing their appearance.",
      image: "Images/Home/Etrire.webp",
      href: "paints.html?cat=exterior"
    },
    {
      title: "Interior Paints",
      description: "Interior paints that bring life, color, and comfort to your living spaces.",
      image: "Images/Home/Interier.webp",
      href: "paints.html?cat=interior"
    },
    {
      title: "Waterproofing",
      description: "Advanced waterproofing solutions that protect your structure from water damage.",
      image: "Images/Home/Woterproof.webp",
      href: "waterproofing.html"
    },
    {
      title: "Wood Finishes",
      description: "Wood finishes that enhance natural grain while providing lasting protection.",
      image: "Images/Home/Wood.webp",
      href: "interior-solutions.html"
    }
  ],

  spotlights: [
    {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "PG PROFESSIONAL – Luxury Exterior Emulsion",
      description: "PG Professional represents the pinnacle of exterior performance. Built with advanced German technology, it delivers a refined, weatherproof coat that endures, protects, and elevates architectural beauty.",
      bullets: [
        "The rich purple base paired with vibrant yellow accents creates a bold, premium look that instantly elevates the exterior and gives the home a distinctive identity.",
        "Advanced pigments ensure the purple remains deep and elegant, while the yellow stays bright and fresh—resisting fading even under harsh sunlight and heavy rain. Wellness Specialist"
      ],
      image: "Images/Home/Home-1.webp",
      ctaText: "View More Product",
      ctaHref: "paints.html"
    },
    {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "PG LOTUS – Luxury Interior Emulsion",
      description: "PG Lotus embodies luxury in its purest form. Silky-smooth textures, rich finish depth, and exceptional colour retention come together to create interiors that feel premium, polished, and truly timeless.",
      bullets: [
        "Silky-Smooth Finish",
        "Rich Depth of Colour",
        "Long-Lasting Colour Brilliance",
        "Flawless, Polished Appearance"
      ],
      image: "Images/Home/Home-1-1.webp",
      ctaText: "View More Product",
      ctaHref: "paints.html"
    }
  ],

  ourProductsHeader: {
    tagline: "PAINT SAHI MILEGA",
    title: "Our Products",
    ctaText: "View All Product",
    ctaHref: "paints.html"
  },

  productSliderImages: [
    { image: "Images/Home/PG1.webp", alt: "PG Beauty" },
    { image: "Images/Home/PG2.webp", alt: "PG Lotus" },
    { image: "Images/Home/PG3.webp", alt: "PG Guard" },
    { image: "Images/Home/PG4.webp", alt: "PG Kavach" },
    { image: "Images/Home/PG5.webp", alt: "PG Protect" },
    { image: "Images/Home/PG6.webp", alt: "PG Decorative" }
  ],

  whyChooseUs: {
    tagline: "PAINT SAHI MILEGA YAHI",
    title: "Why Pickup Global Painting?",
    description: "Looking for end-to-end solutions for all your painting needs? Look no further. Pickup Global Paint Pvt Ltd is a complete service all-rounder for home painting. From expert consultation to flawless execution, we ensure a smooth, hassle-free, and convenient painting experience. Transform your home with quality, speed, and reliability — choose Pickup Global Paint Pvt Ltd and enjoy a stress-free painting journey today.",
    features: [
      {
        icon: "fa-paint-roller",
        title: "Accurate Quotation",
        description: "Precise quotations that include advice on products specific to your requirements"
      },
      {
        icon: "fa-paint-roller",
        title: "Trained & Certified Professionals",
        description: "Supervised painting and expert advised colour consultations from our professional team"
      },
      {
        icon: "fa-paint-roller",
        title: "Modernised & Automated Tools",
        description: "A quick, low-sound and dust-free painting experience with a variety of modernised tools"
      },
      {
        icon: "fa-paint-roller",
        title: "Furniture & Floor covering",
        description: "We cover your belongings while painting to avoid an unpleasant experience"
      }
    ]
  },

  ourServicesHeader: {
    tagline: "OUR SERVICES",
    title: "Find the Right Service for Your Pickup Global Paint",
    description: "Whether you prefer complete home painting, partial repainting, or customized painting solutions, Pickup Global Paint Pvt Ltd offers flexible services designed to match your home, budget, and expectations. Choose the painting solution that keeps your space looking fresh, beautiful, and long-lasting."
  },

  servicesAccordion: [
    {
      num: "01",
      title: "Painting",
      description: "Work with our Pickup painting professionals to transform your space with confidence. Choose from Waterproofing Services, Exterior Wall Paint, Interior Wall Paint, and Wood Solutions, all delivered with precision and care. Stay informed at every stage and enjoy a smooth, well-managed painting experience. A perfect blend of quality workmanship, reliable service, and long-lasting results.",
      image: "Images/Home/Painting.webp",
      href: "painting.html"
    },
    {
      num: "02",
      title: "Interior solutions",
      description: "Transform your spaces with our expert interior solutions. From planning to finishing, we ensure quality, coordination, and care at every step. Enjoy a smooth, stress-free experience with beautiful, lasting results.",
      image: "Images/Home/Interior.webp",
      href: "interior-solutions.html"
    },
    {
      num: "03",
      title: "Waterproofing",
      description: "Protect your home with our professional waterproofing solutions. We prevent leakage, dampness, and seepage using proven techniques and quality materials. Ensure long-lasting protection, durability, and peace of mind.",
      image: "Images/Home/Waterproofing.webp",
      href: "waterproofing.html"
    },
    {
      num: "04",
      title: "Sleek Kitchen",
      description: "Upgrade your home with a sleek, modern kitchen design. Smart layouts, quality finishes, and functional storage come together seamlessly. Experience style, efficiency, and elegance in every detail.",
      image: "Images/Home/Sleek.webp",
      href: "sleek-kitchen.html"
    },
    {
      num: "05",
      title: "Bathroom design & execution",
      description: "Transform your space with expert bathroom design and execution. From smart layouts to quality fittings and flawless finishes, we manage everything end to end. Enjoy a modern, functional, and beautifully crafted bathroom.",
      image: "Images/Home/Bathroom.webp",
      href: "bathroom-design-execution.html"
    }
  ],

  testimonials: {
    tagline: "WHAT CUSTOMER SAY?",
    title: "Real Results, Real Satisfaction",
    subtitle: "Hear how our services have helped others transform their spaces with quality, comfort and style.",
    bgImage: "Images/Home/Testmonial.webp",
    podImage: "Images/Home/Group-1.png",
    items: [
      {
        name: "Mahesh Deshpande",
        role: "Home Developer",
        quote: "Exterior wall painting gave our house a fresh and premium appearance. Great workmanship."
      },
      {
        name: "Anita Joshi",
        role: "Home Developer",
        quote: "Bathroom design and execution were handled perfectly. Smooth process and excellent finishing."
      },
      {
        name: "Sunita Kulkarni",
        role: "Office Executive",
        quote: "Our home interiors look beautiful now. The team was punctual and very professional."
      },
      {
        name: "Imran Khan",
        role: "Home Developer",
        quote: "The waterproofing work solved our long-standing leakage problem. Very reliable service."
      }
    ]
  },

  footer: {
    about: "Pickup Global Paint Pvt Ltd is an emerging leader in the Indian paints & coatings industry, delivering innovative decorative, industrial, and waterproofing solutions.",
    quickLinks: [
      { name: "Home", href: "index.html" },
      { name: "About Us", href: "about-us.html" },
      { name: "All Colours", href: "all-colours.html" },
      { name: "Gallery", href: "gallery.html" },
      { name: "Contact", href: "contact.html" }
    ],
    servicesList: [
      { name: "Painting", href: "painting.html" },
      { name: "Interior solutions", href: "interior-solutions.html" },
      { name: "Waterproofing", href: "waterproofing.html" },
      { name: "Sleek Kitchen", href: "sleek-kitchen.html" },
      { name: "Bathroom design & execution", href: "bathroom-design-execution.html" }
    ],
    socials: [
      { platform: "Facebook", icon: "fa-facebook-f", href: "https://www.facebook.com/profile.php?id=61586788623579", bg: "#3b5998" },
      { platform: "Instagram", icon: "fa-instagram", href: "https://www.instagram.com/pickupglobalpaint/", bg: "#262626" },
      { platform: "X", icon: "fa-x-twitter", href: "https://x.com/pickup1984", bg: "#000000" },
      { platform: "YouTube", icon: "fa-youtube", href: "https://www.youtube.com/@pickupglobalpaint", bg: "#ff0000" },
      { platform: "WhatsApp", icon: "fa-whatsapp", href: "https://wa.me/+918431448865", bg: "#25D366" }
    ]
  },

  // About Us Page Data
  aboutPage: {
    welcome: "Welcome To",
    title: "Pickup Global Paint Pvt. Ltd.",
    slogan: "PAINTS SAHI MILEGA YAHI",
    intro: "Pickup Global Paint Pvt Ltd is an emerging and fast-growing player in the Indian paints and coatings industry. Over the years, the company has focused on steady expansion, product innovation, and building a strong presence across multiple market segments.",
    bannerImage: "Images/About us/About.webp",
    paragraphs: [
      "Pickup Global Paint Pvt Ltd manufactures and markets a wide range of decorative paints, industrial coatings, waterproofing solutions, and specialty surface protection products, catering to both residential and commercial needs.",
      "The Decorative Paints division offers high-quality interior and exterior solutions designed for durability, aesthetics, and long-lasting performance. The Industrial & Performance Coatings division provides tailored coating solutions for various sectors including construction, infrastructure, automotive components, consumer goods, fabrication, and general industrial applications.",
      "In addition, Pickup Global Paint Pvt Ltd continues to expand its specialty products portfolio, introducing new and improved formulations every year to strengthen its position as an innovative and customer-focused paint company.",
      "With a growing team of skilled professionals, the company operates through manufacturing facilities, sales offices, and a strong distribution network spread across different regions, ensuring timely delivery and reliable service to customers.",
      "Pickup Global Paint Pvt Ltd is committed to quality, safety, and environmental responsibility. Its manufacturing practices emphasize sustainable processes, safe operations, and compliance with environmental norms, with due care taken to protect employees, customers, and the environment.",
      "Driven by innovation, quality, and trust, Pickup Global Paint Pvt Ltd aims to deliver world-class paint solutions that add value, beauty, and protection to every surface."
    ],
    dripsColor: "#ac7652",
    missionTag: "MISSION",
    missionTitle: "What Makes Us Different",
    missionCards: [
      {
        title: "Extensive Product Range",
        desc: "Wide range of high-quality paints and coatings for every surface and need",
        bgClass: "bg-gradient-to-b from-green-500 to-green-700"
      },
      {
        title: "Superior Technology",
        desc: "Advanced formulations ensuring durability, superior finish, and long-lasting color",
        bgClass: "bg-gradient-to-b from-[#7c2a38] to-[#4e1a22]"
      },
      {
        title: "Quality & Sustainability",
        desc: "Strict quality control with eco-friendly and safe manufacturing practices",
        bgClass: "bg-gradient-to-b from-[#e67e22] to-[#d35400]"
      },
      {
        title: "Customer-First Approach",
        desc: "Customer-focused service backed by consistent innovation and reliability",
        bgClass: "bg-gradient-to-b from-[#2980b9] to-[#2c3e50]"
      }
    ],
    spotlightImage: "Images/About us/Home-1.webp"
  },

  // Complete Catalog of ALL 13 Products from Images/Paints
  paintsPage: {
    headerBgImage: "Images/Paints/header_bg.webp",
    subtagline: "FOR INTERIOR & EXTERIOR WALLS",
    title: "Paints",
    items: [
      {
        id: "pg-beauty",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG BEAUTY - (Interior Emulsion)",
        description: "'PG Beauty transforms interiors into soothing, comforting spaces. Its soft-sheen finish, smooth flow, and elegant colour clarity uplift every room — making beauty feel effortless and everlasting.'",
        image: "Images/Paints/PG-BUTIYA.png",
        infoImage: "Images/Paints/Produact1.png",
        bgColor: "#4a8b44",
        btnBg: "#540a59"
      },
      {
        id: "pg-lotus",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG LOTUS - (Advanced Interior Luxury Emulsion)",
        description: "'PG Lotus embodies luxury in its purest form. Silky-smooth textures, rich finish depth, and exceptional colour retention come together to create interiors that feel premium, polished, and truly timeless.'",
        image: "Images/Paints/PG-LOTUS.png",
        infoImage: "Images/Paints/Produact3.png",
        bgColor: "#7c2a26",
        btnBg: "#540a59"
      },
      {
        id: "pg-professional",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG PROFESSIONAL - (Exterior Luxury Emulsion)",
        description: "'PG Professional represents the pinnacle of exterior performance. Built with advanced German technology, it delivers a refined, weatherproof coat that endures, protects, and elevates architectural beauty.'",
        image: "Images/Paints/PG-PRofitional.png",
        infoImage: "Images/Paints/Produact4.png",
        bgColor: "#613296",
        btnBg: "#540a59"
      },
      {
        id: "pg-kavach-wall-putty",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH WALL PUTTY- (Smooth Finish)",
        description: "PG Kavach Wall Putty delivers a perfectly smooth and durable wall surface. Its superior adhesion, excellent filling capacity, and fine finish create an ideal base for long-lasting, beautiful paintwork.",
        image: "Images/Paints/pg-kavacha-Wall-Putty.png",
        infoImage: "Images/Paints/Produact2.png",
        bgColor: "#337e85",
        btnBg: "#540a59"
      },
      {
        id: "pg-guard",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG GUARD - (Advanced Exterior Emulsion)",
        description: "PG Guard stands firm against harsh elements, offering homes a shield of enduring outdoor strength and weather resistance.",
        image: "Images/Paints/PG-Gards.png",
        infoImage: "Images/Paints/Produact5.png",
        bgColor: "#c85a17",
        btnBg: "#540a59"
      },
      {
        id: "pg-kavach-primer",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH - (Advanced Walls Primer)",
        description: "PG Kavach Wall Primer provides superior adhesion and damp-resistant coverage for long-lasting topcoat adhesion.",
        image: "Images/Paints/PG-Kavacha.png",
        infoImage: "Images/Paints/Produact6.png",
        bgColor: "#1e5b8e",
        btnBg: "#540a59"
      },
      {
        id: "pg-decorative",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG DECORATIVE - (Specialty Wall Coating)",
        description: "PG Decorative combines rich artistic textures and protective polymers to add distinct elegance to feature walls.",
        image: "Images/Paints/PG-Decorative.png",
        infoImage: "Images/Paints/Produact7.png",
        bgColor: "#82295b",
        btnBg: "#540a59"
      },
      {
        id: "pg-industrial-guard",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG INDUSTRIAL GUARD - (Heavy Duty Performance Coating)",
        description: "Engineered for high resilience in industrial applications, resisting chemicals, abrasions, and extreme mechanical wear.",
        image: "Images/Paints/PG-Industrial-gurd.png",
        infoImage: "Images/Paints/Produact8.png",
        bgColor: "#3d405b",
        btnBg: "#540a59"
      },
      {
        id: "pg-kavach-texture",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH TEXTURE 255 - (Stylism Wall Finish)",
        description: "Premium stylus wall finish providing architectural grain and anti-cracking reinforcement for exterior facades.",
        image: "Images/Paints/pg-kavacha-texture.png",
        infoImage: "Images/Paints/Produact11.png",
        bgColor: "#588157",
        btnBg: "#540a59"
      },
      {
        id: "pg-[#2a9d8f]",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG ORGANIC - (Eco-Friendly Luxury Emulsion)",
        description: "Zero VOC, non-toxic organic formulation ensuring healthy indoor air quality alongside rich, washable matte aesthetics.",
        image: "Images/Paints/PG-Organic.png",
        infoImage: "Images/Paints/Produact14.png",
        bgColor: "#2a9d8f",
        btnBg: "#540a59"
      },
      {
        id: "pg-protect",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG PROTECT - (All Weather Barrier Coat)",
        description: "High-grade weather barrier shield coat defending exterior masonry from algae growth, salt efflorescence, and heavy rainfall.",
        image: "Images/Paints/PG-Protact.png",
        infoImage: "Images/Paints/Produact9.png",
        bgColor: "#457b9d",
        btnBg: "#540a59"
      },
      {
        id: "pg-lotus-silk",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG LOTUS SILK - (Luxury Sheen Finish)",
        description: "Advanced luxury interior sheen formulation delivering unmatched touch softness and light-reflecting room vibrancy.",
        image: "Images/Paints/PG-Louts.png",
        infoImage: "Images/Paints/Produact12.png",
        bgColor: "#9b2226",
        btnBg: "#540a59"
      },
      {
        id: "pg-kavach-putty-base",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH PUTTY - (Ultra Smooth Base)",
        description: "High-whiteness white cement based putty designed to level surface imperfections prior to interior painting.",
        image: "Images/Paints/pg-kavacha-Putty.png",
        infoImage: "Images/Paints/Produact13.png",
        bgColor: "#0077b6",
        btnBg: "#540a59"
      }
    ]
  },

  // Complete Catalog of ALL 11 Texture Products from Images/Textures
  texturesPage: {
    headerBgImage: "Images/Textures/header_bg.webp",
    subtagline: "FOR INTERIOR WALLS",
    title: "Textures",
    items: [
      {
        id: "tex-pg-kavach",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH - (Texture)",
        description: "PG Kavach delivers strength and style through advanced texture finishes. Its tough formulation, superior adhesion, and long-lasting durability protect surfaces while adding depth and character—layer after layer.",
        image: "Images/Textures/pg-kavacha-texture.png",
        bgStyle: "background: linear-gradient(135deg, #1b263b 0%, #a26829 100%);"
      },
      {
        id: "tex-pg-decorative",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG DECORATIVE - (Artistic Wall Finish)",
        description: "Artistic wall finish providing rich metallic effects and dimensional textures for luxurious feature walls.",
        image: "Images/Textures/PG-Decorative.png",
        bgStyle: "background: linear-gradient(135deg, #4a1235 0%, #c2185b 100%);"
      },
      {
        id: "tex-pg-beauty",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG BEAUTY TEXTURE - (Soft Sheen Grain)",
        description: "Soft-sheen tactile wall finish adding warmth, subtle grain depth, and elegance to living space interiors.",
        image: "Images/Textures/PG-BUTIYA.png",
        bgStyle: "background: linear-gradient(135deg, #2d5a27 0%, #689f38 100%);"
      },
      {
        id: "tex-pg-lotus",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG LOTUS LUXURY TEXTURE - (Silk Touch Surface)",
        description: "Silk-touch luxury texture coat delivering smooth polished stone effects and high light-diffusing brilliance.",
        image: "Images/Textures/PG-LOTUS.png",
        bgStyle: "background: linear-gradient(135deg, #6b1110 0%, #b71c1c 100%);"
      },
      {
        id: "tex-pg-professional",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG PROFESSIONAL EXTERIOR TEXTURE",
        description: "Heavy duty exterior facade texture resistant to rain erosion, UV discoloration, and surface cracking.",
        image: "Images/Textures/PG-PRofitional.png",
        bgStyle: "background: linear-gradient(135deg, #3f1dcb 0%, #7b1fa2 100%);"
      },
      {
        id: "tex-pg-kavach-putty",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH WALL PUTTY TEXTURE",
        description: "High filling capacity textured base putty designed for exterior rendering and interior feature patterning.",
        image: "Images/Textures/pg-kavacha-Wall-Putty.png",
        bgStyle: "background: linear-gradient(135deg, #004d40 0%, #00897b 100%);"
      },
      {
        id: "tex-pg-guard",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG GUARD TEXTURE - (Outdoor Shield Finish)",
        description: "Weather-defending exterior textured coating engineered for extreme outdoor durability and dirt shedding.",
        image: "Images/Textures/PG-Gards.png",
        bgStyle: "background: linear-gradient(135deg, #bf360c 0%, #e65100 100%);"
      },
      {
        id: "tex-pg-organic",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG ORGANIC TEXTURE - (Eco Earth Finish)",
        description: "Eco-friendly zero-VOC organic textured plaster offering natural earth tones and breathable wall health.",
        image: "Images/Textures/PG-Organic.png",
        bgStyle: "background: linear-gradient(135deg, #1b4332 0%, #40916c 100%);"
      },
      {
        id: "tex-pg-protect",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG PROTECT TEXTURE - (Rain & Sun Shield)",
        description: "High elastomeric crack-bridging texture shield coat protecting concrete structures against moisture ingress.",
        image: "Images/Textures/PG-Protact.png",
        bgStyle: "background: linear-gradient(135deg, #0d3b66 0%, #0077b6 100%);"
      },
      {
        id: "tex-pg-industrial",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG INDUSTRIAL GUARD TEXTURE",
        description: "Industrial grade rugged textured coating formulated to withstand mechanical friction, impact, and chemical exposure.",
        image: "Images/Textures/PG-Industrial-gurd.png",
        bgStyle: "background: linear-gradient(135deg, #212529 0%, #495057 100%);"
      },
      {
        id: "tex-pg-kavach-primer",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH PRIMER TEXTURE - (Damp Lock Base)",
        description: "Textured primer coat establishing deep key adhesion and moisture blocking for textured topcoat systems.",
        image: "Images/Textures/PG-Kavacha.png",
        bgStyle: "background: linear-gradient(135deg, #003049 0%, #669bbc 100%);"
      }
    ]
  },

  // Complete Catalog of ALL 13 Wallpaper Products from Images/Wallpapers
  wallpapersPage: {
    headerBgImage: "Images/Wallpapers/header_bg.webp",
    subtagline: "FOR INTERIOR WALLS",
    title: "Wallpapers",
    items: [
      {
        id: "wall-beauty",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG BEAUTY - (Interior Emulsion)",
        description: "'PG Beauty transforms interiors into soothing, comforting spaces. Its soft-sheen finish, smooth flow, and elegant colour clarity uplift every room — making beauty feel effortless and everlasting.'",
        image: "Images/Wallpapers/PG-BUTIYA.png",
        bgColor: "#4a8b44"
      },
      {
        id: "wall-lotus",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG LOTUS - (Advanced Interior Luxury Emulsion)",
        description: "'PG Lotus embodies luxury in its purest form. Silky-smooth textures, rich finish depth, and exceptional colour retention come together to create interiors that feel premium, polished, and truly timeless.'",
        image: "Images/Wallpapers/PG-LOTUS.png",
        bgColor: "#7c2a26"
      },
      {
        id: "wall-professional",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG PROFESSIONAL - (Exterior Luxury Emulsion)",
        description: "'PG Professional represents the pinnacle of exterior performance. Built with advanced German technology, it delivers a refined, weatherproof coat that endures, protects, and elevates architectural beauty.'",
        image: "Images/Wallpapers/PG-PRofitional.png",
        bgColor: "#613296"
      },
      {
        id: "wall-kavach-putty",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH WALL PUTTY- (Smooth Finish)",
        description: "PG Kavach Wall Putty delivers a perfectly smooth and durable wall surface. Its superior adhesion, excellent filling capacity, and fine finish create an ideal base for long-lasting, beautiful paintwork.",
        image: "Images/Wallpapers/pg-kavacha-Wall-Putty.png",
        bgColor: "#337e85"
      },
      {
        id: "wall-guard",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG GUARD - (Advanced Exterior Emulsion)",
        description: "PG Guard stands firm against harsh elements, offering homes a shield of enduring outdoor strength and weather resistance.",
        image: "Images/Wallpapers/PG-Gards.png",
        bgColor: "#c85a17"
      },
      {
        id: "wall-kavach-primer",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH - (Advanced Walls Primer)",
        description: "PG Kavach Wall Primer provides superior adhesion and damp-resistant coverage for long-lasting topcoat adhesion.",
        image: "Images/Wallpapers/PG-Kavacha.png",
        bgColor: "#1e5b8e"
      },
      {
        id: "wall-decorative",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG DECORATIVE - (Specialty Wall Finish)",
        description: "PG Decorative combines rich artistic textures and protective polymers to add distinct elegance to feature walls.",
        image: "Images/Wallpapers/PG-Decorative.png",
        bgColor: "#82295b"
      },
      {
        id: "wall-industrial-guard",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG INDUSTRIAL GUARD - (Heavy Duty Coating)",
        description: "Engineered for high resilience in industrial applications, resisting chemicals, abrasions, and extreme mechanical wear.",
        image: "Images/Wallpapers/PG-Industrial-gurd.png",
        bgColor: "#3d405b"
      },
      {
        id: "wall-kavach-texture",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH TEXTURE 255 - (Stylism Wall Finish)",
        description: "Premium stylus wall finish providing architectural grain and anti-cracking reinforcement for exterior facades.",
        image: "Images/Wallpapers/pg-kavacha-texture.png",
        bgColor: "#588157"
      },
      {
        id: "wall-organic",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG ORGANIC - (Eco-Friendly Interior Finish)",
        description: "Zero VOC, non-toxic organic formulation ensuring healthy indoor air quality alongside rich, washable matte aesthetics.",
        image: "Images/Wallpapers/PG-Organic.png",
        bgColor: "#2a9d8f"
      },
      {
        id: "wall-protect",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG PROTECT - (All Weather Barrier Coat)",
        description: "High-grade weather barrier shield coat defending exterior masonry from algae growth, salt efflorescence, and heavy rainfall.",
        image: "Images/Wallpapers/PG-Protact.png",
        bgColor: "#457b9d"
      },
      {
        id: "wall-lotus-silk",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG LOTUS SILK - (Luxury Sheen Emulsion)",
        description: "Advanced luxury interior sheen formulation delivering unmatched touch softness and light-reflecting room vibrancy.",
        image: "Images/Wallpapers/PG-Louts.png",
        bgColor: "#9b2226"
      },
      {
        id: "wall-kavach-putty-base",
        tagline: "PAINTS SAHI MILEGA YAHI",
        name: "PG KAVACH PUTTY - (Ultra Smooth Base)",
        description: "High-whiteness white cement based putty designed to level surface imperfections prior to interior painting.",
        image: "Images/Wallpapers/pg-kavacha-Putty.png",
        bgColor: "#0077b6"
      }
    ]
  },

  // Painting Page Data
  paintingPage: {
    headerBgImage: "Images/Painting/header_bg.png",
    subtagline: "OUR SERVICES",
    title: "Painting",
    services: [
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Waterproofing Services",
        description: "Our waterproofing services provide complete protection against leaks, dampness, and moisture damage. Using advanced materials and proven techniques, we ensure long-lasting strength and durability for your structure. From roofs and walls to basements and terraces, every surface is sealed with precision. The result is a healthier, safer, and more comfortable living or working space.",
        image: "Images/Painting/Waterproofing-2.webp",
        imgLeft: false
      },
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Interior wall paint",
        description: "Interior wall paint enhances the beauty and comfort of your living spaces with rich colors and smooth finishes. Our high-quality paints offer excellent coverage, durability, and easy maintenance. They are designed to be low-odor and safe, creating a healthy indoor environment. Transform your interiors with long-lasting elegance and style.",
        image: "Images/Painting/Inerier.webp",
        imgLeft: true
      },
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Exterior wall paint",
        description: "Exterior wall paint is designed to protect your building from harsh weather conditions and pollution. It provides superior resistance to sunlight, rain, and dust while retaining color for years. Strong adhesion and anti-fungal properties keep walls looking new. Ideal for long-lasting protection with an attractive exterior finish.",
        image: "Images/Painting/Exterior-wall-paint.png",
        imgLeft: false
      },
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Wood Solutions",
        description: "Wood solutions are crafted to protect and enhance the natural beauty of wooden surfaces. They guard against moisture, termites, and daily wear and tear. With superior penetration and smooth finish, they increase the life of wood. Ideal for doors, furniture, and wooden structures indoors and outdoors.",
        image: "Images/Painting/Wood-1.webp",
        imgLeft: true
      }
    ],
    whyChooseUs: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Why Choose Us?",
      cards: [
        {
          title: "Colour Consultancy",
          desc: "Visual tool & color consultation for selecting from 2200+ shades."
        },
        {
          title: "Best In Class Work Quality",
          desc: "Painting services with spray painting and mechanized sanding for flawless results."
        },
        {
          title: "Hassle-Free Painting Experience",
          desc: "Painting supervisor and site tracking updates with timelines and documents."
        },
        {
          title: "Product & Service* Warranty",
          desc: "1-year service warranty on platinum plan. Assurance of wall protection with product warranty."
        },
        {
          title: "No Hidden Cost",
          desc: "Quoted price = Charged price. Transparent pricing."
        },
        {
          title: "On-Time Completion",
          desc: "Supervised by painting leader and mechanized tools used."
        }
      ]
    },
    getInTouch: {
      title: "Get in touch",
      description: "Looking for something else? Drop your query and we will contact you.",
      options: [
        "Wall Painting",
        "Waterproofing",
        "Sleek Kitchen",
        "Interior Solutions",
        "Wood Solutions"
      ]
    },
    framedSection: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Interior Home Painting & Exterior House Painting Services",
      description: "When it comes to painting the home, whether interior wall painting or exterior wall painting, our services aim to enhance the beauty and personality of your home. You can choose from a variety of wall paints to achieve your dream home look, and our professional painting services ensure precision in execution.",
      image: "Images/Painting/Exterior-wall-paint.png"
    }
  },

  // Interior Solutions Page Data
  interiorPage: {
    headerBgImage: "Images/Interior solutions/header_bg.webp",
    subtagline: "OUR SERVICES",
    title: "Interior Solutions",
    services: [
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Full Home Interiors",
        description: "Full home interior solutions transform spaces into stylish living environments. From design to execution, every detail is carefully planned. They combine functionality, comfort, and modern aesthetics. The result is a complete, customized home that reflects your lifestyle.",
        image: "Images/Interior solutions/full.webp",
        imgLeft: false
      },
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Modular Kitchen",
        description: "Modular kitchens combine smart design with maximum space utilization. They offer organized storage, modern aesthetics, and easy maintenance. Built with high-quality materials for durability and convenience. A perfect balance of style, efficiency, and functionality.",
        image: "Images/Interior solutions/full-1.webp",
        imgLeft: true
      },
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Modular Wardrobes",
        description: "Modular wardrobes offer organized and space-saving storage solutions. Custom designs fit perfectly into your room layout. Durable finishes ensure long-lasting performance and style. They add elegance while keeping your belongings neatly arranged.",
        image: "Images/Interior solutions/full-2.webp",
        imgLeft: false
      }
    ],
    whyChooseUs: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Why Choose Us?",
      cards: [
        {
          title: "Colour Consultancy",
          desc: "Visual tool & color consultation for selecting from 2200+ shades."
        },
        {
          title: "Best In Class Work Quality",
          desc: "Painting services with spray painting and mechanized sanding for flawless results."
        },
        {
          title: "Hassle-Free Painting Experience",
          desc: "Painting supervisor and site tracking updates with timelines and documents."
        },
        {
          title: "Product & Service* Warranty",
          desc: "1-year service warranty on platinum plan. Assurance of wall protection with product warranty."
        },
        {
          title: "No Hidden Cost",
          desc: "Quoted price = Charged price. Transparent pricing."
        },
        {
          title: "On-Time Completion",
          desc: "Supervised by painting leader and mechanized tools used."
        }
      ]
    },
    getInTouch: {
      title: "Get in touch",
      description: "Looking for something else? Drop your query and we will contact you.",
      options: [
        "Full Home Interiors",
        "Modular Kitchen",
        "Modular Wardrobes",
        "Wall Painting",
        "Waterproofing"
      ]
    },
    framedSection: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Interior Home Painting & Exterior House Painting Services",
      description: "When it comes to painting the home, whether interior wall painting or exterior wall painting, our services aim to enhance the beauty and personality of your home. You can choose from a variety of wall paints to achieve your dream home look, and our professional painting services ensure precision in execution.",
      image: "Images/Interior solutions/Exterior-wall-paint.png"
    }
  },

  // Waterproofing Page Data
  waterproofingPage: {
    headerBgImage: "Images/Waterproofing/header_bg.webp",
    subtagline: "OUR SERVICES",
    title: "Waterproofing",
    services: [
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Waterproofing Services",
        description: "Our waterproofing services provide complete protection against leaks, dampness, and moisture damage. Using advanced materials and proven techniques, we ensure long-lasting strength and durability for your structure. From roofs and walls to basements and terraces, every surface is sealed with precision. The result is a healthier, safer, and more comfortable living or working space.",
        image: "Images/Waterproofing/Waterproofing-2.webp",
        imgLeft: false
      }
    ],
    whyChooseUs: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Why Choose Us?",
      cards: [
        {
          title: "Colour Consultancy",
          desc: "Visual tool & color consultation for selecting from 2200+ shades."
        },
        {
          title: "Best In Class Work Quality",
          desc: "Painting services with spray painting and mechanized sanding for flawless results."
        },
        {
          title: "Hassle-Free Painting Experience",
          desc: "Painting supervisor and site tracking updates with timelines and documents."
        },
        {
          title: "Product & Service* Warranty",
          desc: "1-year service warranty on platinum plan. Assurance of wall protection with product warranty."
        },
        {
          title: "No Hidden Cost",
          desc: "Quoted price = Charged price. Transparent pricing."
        },
        {
          title: "On-Time Completion",
          desc: "Supervised by painting leader and mechanized tools used."
        }
      ]
    },
    getInTouch: {
      title: "Get in touch",
      description: "Looking for something else? Drop your query and we will contact you.",
      options: [
        "Waterproofing Services",
        "Terrace Waterproofing",
        "Bathroom Waterproofing",
        "Wall Damp Treatment",
        "Full Home Interiors"
      ]
    },
    framedSection: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Interior Home Painting & Exterior House Painting Services",
      description: "When it comes to painting the home, whether interior wall painting or exterior wall painting, our services aim to enhance the beauty and personality of your home. You can choose from a variety of wall paints to achieve your dream home look, and our professional painting services ensure precision in execution.",
      image: "Images/Waterproofing/Exterior-wall-paint.png"
    }
  },

  // Sleek Kitchen Page Data
  sleekKitchenPage: {
    headerBgImage: "Images/Sleek Kitchen/header_bg.webp",
    subtagline: "OUR SERVICES",
    title: "Sleek Kitchen",
    services: [
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "PG VIP Kitchen",
        description: "PG VIP kitchens feature minimalistic designs with a premium, glossy finish. They enhance aesthetics while ensuring easy maintenance. Smart layouts improve efficiency and usability. Ideal for modern homes that value elegance and simplicity.",
        image: "Images/Sleek Kitchen/Sleek-1.webp",
        imgLeft: false
      }
    ],
    whyChooseUs: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Why Choose Us?",
      cards: [
        {
          title: "Colour Consultancy",
          desc: "Visual tool & color consultation for selecting from 2200+ shades."
        },
        {
          title: "Best In Class Work Quality",
          desc: "Painting services with spray painting and mechanized sanding for flawless results."
        },
        {
          title: "Hassle-Free Painting Experience",
          desc: "Painting supervisor and site tracking updates with timelines and documents."
        },
        {
          title: "Product & Service* Warranty",
          desc: "1-year service warranty on platinum plan. Assurance of wall protection with product warranty."
        },
        {
          title: "No Hidden Cost",
          desc: "Quoted price = Charged price. Transparent pricing."
        },
        {
          title: "On-Time Completion",
          desc: "Supervised by painting leader and mechanized tools used."
        }
      ]
    },
    getInTouch: {
      title: "Get in touch",
      description: "Looking for something else? Drop your query and we will contact you.",
      options: [
        "PG VIP Kitchen",
        "Modular Kitchen Design",
        "Kitchen Cabinet Refinishing",
        "Full Home Interiors",
        "Waterproofing Services"
      ]
    },
    framedSection: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Interior Home Painting & Exterior House Painting Services",
      description: "When it comes to painting the home, whether interior wall painting or exterior wall painting, our services aim to enhance the beauty and personality of your home. You can choose from a variety of wall paints to achieve your dream home look, and our professional painting services ensure precision in execution.",
      image: "Images/Sleek Kitchen/Exterior-wall-paint.png"
    }
  },

  // Bathroom Design & Execution Page Data (Media 1 to 5)
  bathroomPage: {
    headerBgImage: "Images/Bathroom design & execution/header_bg.webp",
    subtagline: "OUR SERVICES",
    title: "Bathroom Design & Execution",
    services: [
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "PG VIP Bathrooms",
        description: "PG VIP bathrooms deliver luxury, comfort, and premium finishes. They combine elegant design with advanced fittings. High-quality materials ensure durability and hygiene. Transform everyday routines into a spa-like experience.",
        image: "Images/Bathroom design & execution/bathroom1.webp",
        imgLeft: false
      },
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Bathsense Canvas",
        description: "Bathsense Canvas offers contemporary bathroom design solutions. It blends aesthetics with functionality and comfort. Thoughtful layouts create a clean, modern look. Ideal for stylish and relaxing bathroom spaces.",
        image: "Images/Bathroom design & execution/bathroom2.webp",
        imgLeft: true
      },
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Bathsense",
        description: "Bathsense provides complete bathroom solutions with modern appeal. Products are designed for durability and ease of use. They enhance both comfort and visual elegance. Perfect for contemporary homes and premium interiors.",
        image: "Images/Bathroom design & execution/bathroom3.webp",
        imgLeft: false
      },
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "PG Bath Fittings",
        description: "PG bath fittings deliver superior quality and refined design. They ensure smooth performance and long-lasting durability. Crafted with precision for modern bathrooms. A perfect balance of style, strength, and reliability.",
        image: "Images/Bathroom design & execution/bathroom4.webp",
        imgLeft: true
      }
    ],
    whyChooseUs: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Why Choose Us?",
      cards: [
        {
          title: "Colour Consultancy",
          desc: "Visual tool & color consultation for selecting from 2200+ shades."
        },
        {
          title: "Best In Class Work Quality",
          desc: "Painting services with spray painting and mechanized sanding for flawless results."
        },
        {
          title: "Hassle-Free Painting Experience",
          desc: "Painting supervisor and site tracking updates with timelines and documents."
        },
        {
          title: "Product & Service* Warranty",
          desc: "1-year service warranty on platinum plan. Assurance of wall protection with product warranty."
        },
        {
          title: "No Hidden Cost",
          desc: "Quoted price = Charged price. Transparent pricing."
        },
        {
          title: "On-Time Completion",
          desc: "Supervised by painting leader and mechanized tools used."
        }
      ]
    },
    getInTouch: {
      title: "Get in touch",
      description: "Looking for something else? Drop your query and we will contact you.",
      options: [
        "PG VIP Bathrooms",
        "Bathsense Canvas",
        "Bathsense",
        "PG Bath Fittings",
        "Full Home Interiors"
      ]
    },
    framedSection: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Interior Home Painting & Exterior House Painting Services",
      description: "When it comes to painting the home, whether interior wall painting or exterior wall painting, our services aim to enhance the beauty and personality of your home. You can choose from a variety of wall paints to achieve your dream home look, and our professional painting services ensure precision in execution.",
      image: "Images/Bathroom design & execution/Exterior-wall-paint.png"
    }
  },

  // Wood & Steel Furniture Page Data (Exact match to Media)
  woodSteelFurniturePage: {
    headerBgImage: "Images/Wood & Steel Furniture/header_bg.webp",
    hero: {
      tagline: "OUR SERVICES",
      title: "Wood & Steel Furniture",
      image: "Images/Home/Wood.webp"
    },
    subtagline: "OUR SERVICES",
    title: "Wood & Steel Furniture",
    services: [
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Wood Furniture",
        description: "Our wood furniture services deliver expertly crafted solutions that combine strength, beauty, and long-lasting quality. We specialize in custom furniture design, repair, polishing, and restoration using premium hardwoods and modern techniques. Each piece is carefully finished to enhance natural grain, durability, and elegance. From homes to offices, our furniture adds warmth, comfort, and timeless appeal to any space. We focus on precision, sustainability, and customer satisfaction in every project we undertake.",
        image: "Images/Wood & Steel Furniture/Wood-2.webp",
        imgLeft: false,
        bgClass: "bg-white"
      },
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Steel Furniture",
        description: "Our steel furniture services provide strong, durable, and stylish solutions for residential and commercial spaces. We specialize in designing, fabricating, repairing, and customizing steel furniture to meet specific requirements. Using high-grade steel and modern finishing techniques, we ensure long-lasting performance and corrosion resistance. Our designs combine functionality with a clean, contemporary look. From offices to homes, we deliver reliable furniture built to last.",
        image: "Images/Wood & Steel Furniture/Steel.webp",
        imgLeft: true,
        bgClass: "bg-[#F9F9F9]"
      }
    ],
    whyChooseUs: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Why Choose Us?",
      cards: [
        {
          title: "Colour Consultancy",
          desc: "Visual tool & color consultation for selecting from 2200+ shades.",
          icon: "Images/Wood & Steel Furniture/home-painting-100x100.png"
        },
        {
          title: "Best In Class Work Quality",
          desc: "Painting services with spray painting and mechanized sanding for flawless results.",
          icon: "Images/Wood & Steel Furniture/home-painting-100x100.png"
        },
        {
          title: "Hassle-Free Painting Experience",
          desc: "Painting supervisor and site tracking updates with timelines and documents.",
          icon: "Images/Wood & Steel Furniture/home-painting-100x100.png"
        },
        {
          title: "Product & Service* Warranty",
          desc: "1-year service warranty on platinum plan. Assurance of wall protection with product warranty",
          icon: "Images/Wood & Steel Furniture/home-painting-100x100.png"
        },
        {
          title: "No Hidden Cost",
          desc: "Quoted price = Charged price. Transparent pricing",
          icon: "Images/Wood & Steel Furniture/home-painting-100x100.png"
        },
        {
          title: "On-Time Completion",
          desc: "Supervised by painting leader and mechanized tools used.",
          icon: "Images/Wood & Steel Furniture/home-painting-100x100.png"
        }
      ]
    },
    getInTouch: {
      title: "Get in touch",
      description: "Looking for something else? Drop your query and we will contact you.",
      options: [
        "Wood Furniture",
        "Steel Furniture",
        "Interior Solutions",
        "Painting Services",
        "Waterproofing"
      ]
    },
    framedSection: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Interior Home Painting & Exterior House Painting Services",
      description: "When it comes to painting the home, whether interior wall painting or exterior wall painting, our services aim to enhance the beauty and personality of your home. You can choose from a variety of wall paints to achieve your dream home look, and our professional painting services ensure precision in execution.",
      image: "Images/Wood & Steel Furniture/Exterior-wall-paint.png"
    }
  },

  // Interior Design Accessories Supply Page Data (Exact match to Media)
  interiorDesignAccessoriesSupplyPage: {
    headerBgImage: "Images/Interior Design Accessories Supply/header_bg.webp",
    hero: {
      tagline: "OUR SERVICES",
      title: "Interior Design Accessories Supply",
      image: "Images/Home/Interier.webp"
    },
    subtagline: "OUR SERVICES",
    title: "Interior Design Accessories Supply",
    services: [
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Interior Lighting Accessories",
        description: "Interior Lighting Accessories enhance the look and functionality of any space with style and precision. We provide a wide range of lighting accessories including fittings, fixtures, panels, drivers, and decorative elements. Our products are designed to complement modern and traditional interiors alike. Using high-quality materials, we ensure safety, durability, and elegant finishes. Perfect for homes, offices, and commercial spaces, our solutions bring light and design together seamlessly",
        image: "Images/Interior Design Accessories Supply/Ineriers-1.webp",
        imgLeft: false,
        bgClass: "bg-white"
      },
      {
        tagline: "PAINT SAHI MILEGA YAHI",
        title: "Interior Fans Accessories",
        description: "Interior Fans Accessories are designed to improve performance, safety, and style within your living or working spaces. We provide high-quality accessories such as mounts, downrods, regulators, remote controls, and decorative covers. Our products ensure smooth operation, proper air circulation, and long-lasting durability. Suitable for both modern and traditional interiors, they blend functionality with aesthetic appeal. Ideal for homes, offices, and commercial interiors, our accessories complete your fan installation perfectly.",
        image: "Images/Interior Design Accessories Supply/Ineriers-2.webp",
        imgLeft: false,
        bgClass: "bg-white"
      }
    ],
    whyChooseUs: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Why Choose Us?",
      cards: [
        {
          title: "Colour Consultancy",
          desc: "Visual tool & color consultation for selecting from 2200+ shades.",
          icon: "Images/Interior Design Accessories Supply/home-painting-100x100.png"
        },
        {
          title: "Best In Class Work Quality",
          desc: "Painting services with spray painting and mechanized sanding for flawless results.",
          icon: "Images/Interior Design Accessories Supply/home-painting-100x100.png"
        },
        {
          title: "Hassle-Free Painting Experience",
          desc: "Painting supervisor and site tracking updates with timelines and documents.",
          icon: "Images/Interior Design Accessories Supply/home-painting-100x100.png"
        },
        {
          title: "Product & Service* Warranty",
          desc: "1-year service warranty on platinum plan. Assurance of wall protection with product warranty",
          icon: "Images/Interior Design Accessories Supply/home-painting-100x100.png"
        },
        {
          title: "No Hidden Cost",
          desc: "Quoted price = Charged price. Transparent pricing",
          icon: "Images/Interior Design Accessories Supply/home-painting-100x100.png"
        },
        {
          title: "On-Time Completion",
          desc: "Supervised by painting leader and mechanized tools used.",
          icon: "Images/Interior Design Accessories Supply/home-painting-100x100.png"
        }
      ]
    },
    getInTouch: {
      title: "Get in touch",
      description: "Looking for something else? Drop your query and we will contact you.",
      options: [
        "Interior Lighting Accessories",
        "Interior Fans Accessories",
        "Wood Furniture",
        "Steel Furniture",
        "Full Home Interiors"
      ]
    },
    framedSection: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Interior Home Painting & Exterior House Painting Services",
      description: "When it comes to painting the home, whether interior wall painting or exterior wall painting, our services aim to enhance the beauty and personality of your home. You can choose from a variety of wall paints to achieve your dream home look, and our professional painting services ensure precision in execution.",
      image: "Images/Interior Design Accessories Supply/Exterior-wall-paint.png"
    }
  },

  // All Colours Page Data (Media Exact Match)
  allColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "All Colours",
      image: "Images/All Colours/Color3.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    colors: [
      { name: "Red", hex: "#E54B4B" },
      { name: "Orange", hex: "#F97316" },
      { name: "Yellow", hex: "#FACC15" },
      { name: "Green", hex: "#16A34A" },
      { name: "Blue", hex: "#0000FF" },
      { name: "Violet", hex: "#555279" },
      { name: "Beige", hex: "#AA6C4C" },
      { name: "Neutral", hex: "#524E4D" },
      { name: "White", hex: "#FFFFFF", isWhite: true },
      { name: "Pink", hex: "#FFC0CB" },
      { name: "Purple", hex: "#9333EA" },
      { name: "Lilac", hex: "#C4A5D1" },
      { name: "Peach", hex: "#FFE4C4" },
      { name: "Cream", hex: "#FFFFE0" },
      { name: "Grey", hex: "#7C7C7C" },
      { name: "Gold", hex: "#FFD700" },
      { name: "Brown", hex: "#964B00" }
    ],
    inspirations: [
      "Images/All Colours/Color1.webp",
      "Images/All Colours/Color2.webp",
      "Images/All Colours/Color3.webp",
      "Images/All Colours/Color4.webp",
      "Images/All Colours/Color6.webp",
      "Images/All Colours/Color7.webp"
    ]
  },

  // Red Colours Page Data (Media Exact Match)
  redColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Red Colours",
      image: "Images/All Colours/Color1.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Red Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "MISTY CORA", code: "2116T", hex: "#FCAE9B" },
      { name: "MARS", code: "2117D", hex: "#FA9A80" },
      { name: "ROBIN'S BREAST", code: "2118T", hex: "#F3836B" },
      { name: "POPPY ORANGE", code: "2119T", hex: "#D8583B" },
      { name: "EVERLASTING", code: "2121P", hex: "#F5DDD6" },
      { name: "TEAROSE PINK", code: "2122P", hex: "#F7CDC3" },
      { name: "FESTIVAL NIGHT", code: "2123T", hex: "#F59F91" },
      { name: "CORAL SERENADE", code: "2124D", hex: "#F07F6E" },
      { name: "SARDONYX", code: "2125D", hex: "#F07865" },
      { name: "BOUTONNIERE", code: "2129P", hex: "#E3B6A5" },
      { name: "PANAMA ROSE", code: "2130T", hex: "#C48E7E" },
      { name: "COMANCHE DUST", code: "2131D", hex: "#AF6C5C" },
      { name: "BRICK", code: "2132D", hex: "#9E5546" },
      { name: "AUTUMN LEAF", code: "2133C", hex: "#874637" },
      { name: "CHERUB PINK", code: "2135P", hex: "#F5D6CD" },
      { name: "PRIMA DONNA", code: "2136P", hex: "#F3BDAD" }
    ]
  },

  // Orange Colours Page Data (Media 1 & 2 Exact Match)
  orangeColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Orange Colours",
      image: "Images/All Colours/Color4.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Orange Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "GOLDEN PUMPKIN", code: "2116T", hex: "#F3B339" },
      { name: "PUMPKIN FLESH", code: "2117D", hex: "#F79E45" },
      { name: "PUMPKIN PIE", code: "2118T", hex: "#F38C2C" },
      { name: "PUMPKIN PATCH", code: "2119T", hex: "#EB7926" },
      { name: "PUMPKIN SKIN", code: "2121P", hex: "#E16E1D" },
      { name: "PUMPKIN ORANGE", code: "2122P", hex: "#E36017" },
      { name: "RIPE PUMPKIN", code: "2123T", hex: "#D55812" },
      { name: "PUMPKIN SEED", code: "2124D", hex: "#EDB052" },
      { name: "PUMPKIN BLOSSOM", code: "2125D", hex: "#FAAF54" },
      { name: "PUMPKIN PUREE", code: "2129P", hex: "#F3A048" },
      { name: "PUMPKIN SOUP", code: "2130T", hex: "#E68A2E" },
      { name: "PUMPKIN BUTTER", code: "2131D", hex: "#DC7A20" },
      { name: "PUMPKIN BREAD", code: "2132D", hex: "#CB6418" },
      { name: "PUMPKIN HARVEST", code: "2133C", hex: "#BB5410" },
      { name: "PUMPKIN CARAMEL", code: "2135P", hex: "#AD4B10" },
      { name: "PUMPKIN MAPLE", code: "2136P", hex: "#97400C" }
    ]
  },

  // Yellow Colours Page Data (Media 3 & 4 Exact Match)
  yellowColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Yellow Colours",
      image: "Images/All Colours/Color3.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Yellow Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "LEMON YELLOW", code: "3101T", hex: "#FFF455" },
      { name: "SUNSHINE YELLOW", code: "3102T", hex: "#FFEE52" },
      { name: "GOLDEN YELLOW", code: "3103C", hex: "#FACC15" },
      { name: "CANARY YELLOW", code: "3104C", hex: "#F9E000" },
      { name: "BRIGHT YELLOW", code: "3105C", hex: "#F5D600" },
      { name: "SUNFLOWER YELLOW", code: "3106P", hex: "#F1C400" },
      { name: "HONEY YELLOW", code: "3107T", hex: "#F5AF00" },
      { name: "CORN YELLOW", code: "3108T", hex: "#F8D879" },
      { name: "BANANA YELLOW", code: "3109T", hex: "#FFE733" },
      { name: "MAIZE YELLOW", code: "3110D", hex: "#F6C852" },
      { name: "AMBER YELLOW", code: "3111P", hex: "#FFAC00" },
      { name: "MUSTARD YELLOW", code: "3112P", hex: "#DF9F1C" },
      { name: "CURRY YELLOW", code: "3113D", hex: "#CD9524" },
      { name: "OCHRE YELLOW", code: "3114D", hex: "#B98305" },
      { name: "GOLDEN OCHRE", code: "3115P", hex: "#AD7A00" },
      { name: "DEEP MUSTARD", code: "3116C", hex: "#9F6D00" }
    ]
  },

  // Green Colours Page Data (Media 5 Exact Match)
  greenColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Green Colours",
      image: "Images/All Colours/Color6.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Green Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "MINT GREEN", code: "4101T", hex: "#8CFF9E" },
      { name: "LIGHT PISTACHIO", code: "4102T", hex: "#C1E6A3" },
      { name: "PASTEL GREEN", code: "4103T", hex: "#A6E3C4" },
      { name: "APPLE GREEN", code: "4104T", hex: "#84D457" },
      { name: "PARROT GREEN", code: "4105C", hex: "#58C776" },
      { name: "FRESH GREEN", code: "4106P", hex: "#45B85D" },
      { name: "LEAF GREEN", code: "4107P", hex: "#3BA74C" },
      { name: "SPRING GREEN", code: "4108T", hex: "#00CC52" },
      { name: "GRASS GREEN", code: "4109D", hex: "#2D8A3A" },
      { name: "MEADOW GREEN", code: "4110P", hex: "#349241" },
      { name: "EMERALD GREEN", code: "4111T", hex: "#27C475" },
      { name: "BOTTLE GREEN", code: "4112D", hex: "#1E6B34" },
      { name: "FOREST GREEN", code: "4113D", hex: "#0F471B" },
      { name: "PINE GREEN", code: "4114C", hex: "#174A37" },
      { name: "OLIVE GREEN", code: "4115P", hex: "#7A7800" },
      { name: "MOSS GREEN", code: "4116P", hex: "#637D20" }
    ]
  },

  // Blue Colours Page Data (Media 1 Exact Match)
  blueColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Blue Colours",
      image: "Images/All Colours/Color2.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Blue Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "ICE BLUE", code: "5101T", hex: "#E3F2FD" },
      { name: "POWDER BLUE", code: "5102T", hex: "#BBDEFB" },
      { name: "SKY BLUE", code: "5103T", hex: "#90CAF9" },
      { name: "BABY BLUE", code: "5104T", hex: "#90E0EF" },
      { name: "AQUA BLUE", code: "5105C", hex: "#48CAE4" },
      { name: "TURQUOISE BLUE", code: "5106P", hex: "#00B4D8" },
      { name: "PEACOCK BLUE", code: "5107P", hex: "#0096C7" },
      { name: "OCEAN BLUE", code: "5108T", hex: "#0077B6" },
      { name: "AZURE BLUE", code: "5109D", hex: "#1E88E5" },
      { name: "ROYAL BLUE", code: "5110P", hex: "#1565C0" },
      { name: "TRUE BLUE", code: "5111P", hex: "#0D47A1" },
      { name: "NAVY BLUE", code: "5112D", hex: "#002171" },
      { name: "MIDNIGHT BLUE", code: "5113D", hex: "#0A192F" },
      { name: "INK BLUE", code: "5114C", hex: "#1B263B" },
      { name: "STEEL BLUE", code: "5115C", hex: "#4682B4" },
      { name: "DENIM BLUE", code: "5116P", hex: "#2C5282" }
    ]
  },

  // Violet Colours Page Data (Media 2 Exact Match)
  violetColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Violet Colours",
      image: "Images/All Colours/Color7.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Violet Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "LAVENDER MIST", code: "6101T", hex: "#F3E5F5" },
      { name: "LIGHT LAVENDER", code: "6102D", hex: "#E1BEE7" },
      { name: "LILAC", code: "6103T", hex: "#CE93D8" },
      { name: "SOFT VIOLET", code: "6104T", hex: "#BA68C8" },
      { name: "ORCHID VIOLET", code: "6105P", hex: "#AB47BC" },
      { name: "AMETHYST", code: "6106P", hex: "#9C27B0" },
      { name: "ROYAL VIOLET", code: "6107T", hex: "#8E24AA" },
      { name: "GRAPE VIOLET", code: "6108D", hex: "#7B1FA2" },
      { name: "DEEP VIOLET", code: "6109D", hex: "#6A1B9A" },
      { name: "IMPERIAL PURPLE", code: "6110P", hex: "#4A148C" },
      { name: "TRUE PURPLE", code: "6111T", hex: "#512DA8" },
      { name: "AUBERGINE", code: "6112D", hex: "#311B92" },
      { name: "EGGPLANT VIOLET", code: "6113D", hex: "#2A0845" },
      { name: "PLUM VIOLET", code: "6114C", hex: "#5E35B1" },
      { name: "HEATHER VIOLET", code: "6115P", hex: "#7E57C2" },
      { name: "MULBERRY", code: "6116P", hex: "#3D1B36" }
    ]
  },

  // Beige Colours Page Data (Media 3 Exact Match)
  beigeColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Beige Colours",
      image: "Images/All Colours/Color7.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Beige Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "IVORY BEIGE", code: "7101T", hex: "#FFFBEA" },
      { name: "CREAM BEIGE", code: "7102D", hex: "#FFF3CD" },
      { name: "SOFT SAND", code: "7103T", hex: "#F5E6CC" },
      { name: "PEARL BEIGE", code: "7104T", hex: "#EBDAB8" },
      { name: "LIGHT BEIGE", code: "7105P", hex: "#E4D1B0" },
      { name: "CLASSIC BEIGE", code: "7106P", hex: "#D8C3A5" },
      { name: "WARM BEIGE", code: "7107T", hex: "#D4BE9C" },
      { name: "CORAL SERENADE", code: "7108D", hex: "#E0CFB3" },
      { name: "NATURAL LINEN", code: "7109D", hex: "#C8B9A6" },
      { name: "WHEAT BEIGE", code: "7110P", hex: "#CCA785" },
      { name: "CAMEL BEIGE", code: "7111T", hex: "#C49E78" },
      { name: "TAN BEIGE", code: "7112D", hex: "#BA8F64" },
      { name: "DESERT SAND", code: "7113D", hex: "#C5A880" },
      { name: "CAFÉ BEIGE", code: "7114C", hex: "#A68A64" },
      { name: "KHAKI BEIGE", code: "7115P", hex: "#978767" },
      { name: "EARTH BEIGE", code: "7116P", hex: "#827354" }
    ]
  },

  // Neutral Colours Page Data (Media 4 Exact Match)
  neutralColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Neutral Colours",
      image: "Images/All Colours/Color3.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Neutral Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "PURE WHITE", code: "8101T", hex: "#FFFFFF" },
      { name: "OFF WHITE", code: "8102D", hex: "#F8F9FA" },
      { name: "IVORY WHITE", code: "8103T", hex: "#FFFFF0" },
      { name: "PEARL WHITE", code: "8104T", hex: "#F0F4F8" },
      { name: "LIGHT GREY", code: "8105P", hex: "#E2E8F0" },
      { name: "SILVER GREY", code: "8106P", hex: "#CBD5E1" },
      { name: "ASH GREY", code: "8107T", hex: "#94A3B8" },
      { name: "WARM GREY", code: "8108D", hex: "#8C929A" },
      { name: "GREIGE", code: "8109D", hex: "#B8B2A6" },
      { name: "MUSHROOM GREY", code: "8110P", hex: "#A39B8E" },
      { name: "STONE GREY", code: "8111T", hex: "#969799" },
      { name: "CEMENT GREY", code: "8112D", hex: "#7D838A" },
      { name: "SLATE GREY", code: "8113D", hex: "#64748B" },
      { name: "CHARCOAL GREY", code: "8114C", hex: "#475569" },
      { name: "SMOKE GREY", code: "8115P", hex: "#5C6470" },
      { name: "DRIFTWOOD", code: "8116P", hex: "#736859" }
    ]
  },

  // White Colours Page Data (Media 5 Exact Match)
  whiteColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "White Colours",
      image: "Images/All Colours/Color3.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "White Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "PURE WHITE", code: "2116T", hex: "#FFFFFF" },
      { name: "SNOW WHITE", code: "2117D", hex: "#FFFDFD" },
      { name: "BRIGHT WHITE", code: "2118T", hex: "#FAFAFA" },
      { name: "PEARL WHITE", code: "2119T", hex: "#F5F5F5" },
      { name: "IVORY WHITE", code: "2121P", hex: "#FFFFF0" },
      { name: "MILK WHITE", code: "2122P", hex: "#FDFBF7" },
      { name: "LINEN WHITE", code: "2123T", hex: "#FAF0E6" },
      { name: "SOFT WHITE", code: "2124D", hex: "#F4F4F0" },
      { name: "CLOUD WHITE", code: "2125D", hex: "#ECECEC" },
      { name: "CHALK WHITE", code: "2129P", hex: "#E8E8E8" },
      { name: "LIGHT GREY", code: "2130T", hex: "#E0E0E0" },
      { name: "SILVER WHITE", code: "2131D", hex: "#D6D6D6" },
      { name: "DOVE GREY", code: "2132D", hex: "#CCCCCC" },
      { name: "ASH WHITE", code: "2133C", hex: "#C4C4C4" },
      { name: "FROST GREY", code: "2135P", hex: "#B8B8B8" },
      { name: "MIST GREY", code: "2136P", hex: "#ADADAD" }
    ]
  },

  // Pink Colours Page Data (Media 1 Exact Match)
  pinkColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Pink Colours",
      image: "Images/All Colours/Color7.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Pink Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "Baby Pink", code: "2116T", hex: "#FCE4EC" },
      { name: "Soft Pink", code: "2117D", hex: "#F8BBD0" },
      { name: "Blush Pink", code: "2118T", hex: "#F48FB1" },
      { name: "Rose Pink", code: "2119T", hex: "#F06292" },
      { name: "Light Coral Pink", code: "2121P", hex: "#E57373" },
      { name: "Candy Pink", code: "2122P", hex: "#FF4081" },
      { name: "Hot Pink", code: "2123T", hex: "#FF1744" },
      { name: "Flamingo Pink", code: "2124D", hex: "#F472B6" },
      { name: "Cherry Blossom", code: "2125D", hex: "#FFC0CB" },
      { name: "Bubblegum Pink", code: "2129P", hex: "#FF80AB" },
      { name: "Raspberry Pink", code: "2130T", hex: "#E91E63" },
      { name: "Magenta Pink", code: "2131D", hex: "#D81B60" },
      { name: "Fuchsia", code: "2132D", hex: "#C2185B" },
      { name: "Deep Rose", code: "2133C", hex: "#AD1457" },
      { name: "Dusty Rose", code: "2135P", hex: "#C28498" },
      { name: "Mauve Pink", code: "2136P", hex: "#A37090" }
    ]
  },

  // Purple Colours Page Data (Media 2 Exact Match)
  purpleColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Purple Colours",
      image: "Images/All Colours/Color7.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Purple Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "Lilac White", code: "2116T", hex: "#F3E5F5" },
      { name: "Soft Lilac", code: "2117D", hex: "#E1BEE7" },
      { name: "Lavender Purple", code: "2118T", hex: "#D1C4E9" },
      { name: "Pastel Purple", code: "2119T", hex: "#B39DDB" },
      { name: "Orchid Purple", code: "2121P", hex: "#9575CD" },
      { name: "Amethyst Purple", code: "2122P", hex: "#7E57C2" },
      { name: "Royal Purple", code: "2123T", hex: "#673AB7" },
      { name: "Grape Purple", code: "2124D", hex: "#512DA8" },
      { name: "Deep Purple", code: "2125D", hex: "#4A148C" },
      { name: "Imperial Purple", code: "2129P", hex: "#311B92" },
      { name: "True Purple", code: "2130T", hex: "#3F51B5" },
      { name: "Dark Plum", code: "2131D", hex: "#1A237E" },
      { name: "Eggplant Purple", code: "2132D", hex: "#28114B" },
      { name: "Mulberry Purple", code: "2133C", hex: "#5C2D91" },
      { name: "Heather Purple", code: "2135P", hex: "#8C73B1" },
      { name: "Dusty Purple", code: "2136P", hex: "#725B82" }
    ]
  },

  // Lilac Colours Page Data (Media 3 Exact Match)
  lilacColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Lilac Colours",
      image: "Images/All Colours/Color7.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Lilac Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "Lilac White", code: "2116T", hex: "#F5EEF8" },
      { name: "Pearl Lilac", code: "2117D", hex: "#EBDEF0" },
      { name: "Soft Lilac", code: "2118T", hex: "#D7BDE2" },
      { name: "Pastel Lilac", code: "2119T", hex: "#C39BD3" },
      { name: "Light Lilac", code: "2121P", hex: "#AF7AC5" },
      { name: "Classic Lilac", code: "2122P", hex: "#9B59B6" },
      { name: "Lavender Lilac", code: "2123T", hex: "#884EA0" },
      { name: "Heather Lilac", code: "2124D", hex: "#76448A" },
      { name: "Muted Lilac", code: "2125D", hex: "#8E44AD" },
      { name: "Orchid Lilac", code: "2129P", hex: "#7D3C98" },
      { name: "Grape Lilac", code: "2130T", hex: "#6C3483" },
      { name: "Dusty Lilac", code: "2131D", hex: "#5B2C6F" },
      { name: "Smoky Lilac", code: "2132D", hex: "#4A235A" },
      { name: "Deep Lilac", code: "2133C", hex: "#341940" },
      { name: "Plum Lilac", code: "2135P", hex: "#2D1336" },
      { name: "Greyed Lilac", code: "2136P", hex: "#70597A" }
    ]
  },

  // Peach Colours Page Data (Media 4 Exact Match)
  peachColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Peach Colours",
      image: "Images/All Colours/Color4.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Peach Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "Peach White", code: "2116T", hex: "#FFF3E0" },
      { name: "Soft Peach", code: "2117D", hex: "#FFE0B2" },
      { name: "Light Peach", code: "2118T", hex: "#FFCC80" },
      { name: "Pastel Peach", code: "2119T", hex: "#FFB74D" },
      { name: "Blush Peach", code: "2121P", hex: "#FFA726" },
      { name: "Classic Peach", code: "2122P", hex: "#FF9800" },
      { name: "Warm Peach", code: "2123T", hex: "#FB8C00" },
      { name: "Coral Peach", code: "2124D", hex: "#F57C00" },
      { name: "Apricot Peach", code: "2125D", hex: "#FF6F00" },
      { name: "Sunset Peach", code: "2129P", hex: "#FF7043" },
      { name: "Salmon Peach", code: "2130T", hex: "#FF8A65" },
      { name: "Rose Peach", code: "2131D", hex: "#FFAB91" },
      { name: "Muted Peach", code: "2132D", hex: "#E64A19" },
      { name: "Dusty Peach", code: "2133C", hex: "#D84315" },
      { name: "Nude Peach", code: "2135P", hex: "#BF360C" },
      { name: "Sand Peach", code: "2136P", hex: "#BCAAA4" }
    ]
  },

  // Cream Colours Page Data (Media 5 Exact Match)
  creamColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Cream Colours",
      image: "Images/All Colours/Color3.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Cream Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "Milk Cream", code: "2116T", hex: "#FFFDD0" },
      { name: "Soft Cream", code: "2117D", hex: "#FFF8DC" },
      { name: "Vanilla Cream", code: "2118T", hex: "#FAF0E6" },
      { name: "Butter Cream", code: "2119T", hex: "#FFF3E0" },
      { name: "Classic Cream", code: "2121P", hex: "#FFE0B2" },
      { name: "Warm Cream", code: "2122P", hex: "#F5DEB3" },
      { name: "Almond Cream", code: "2123T", hex: "#FFE4C4" },
      { name: "Ivory Cream", code: "2124D", hex: "#FFFFF0" },
      { name: "Linen Cream", code: "2125D", hex: "#EEDC82" },
      { name: "Wheat Cream", code: "2129P", hex: "#E6C280" },
      { name: "Biscuit Cream", code: "2130T", hex: "#D2B48C" },
      { name: "Sand Cream", code: "2131D", hex: "#C19A6B" },
      { name: "Honey Cream", code: "2132D", hex: "#DAA520" },
      { name: "Café Cream", code: "2133C", hex: "#B8860B" },
      { name: "Khaki Cream", code: "2135P", hex: "#C3B091" },
      { name: "Earth Cream", code: "2136P", hex: "#9E7B66" }
    ]
  },

  // Grey Colours Page Data (Media 1 Exact Match)
  greyColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Grey Colours",
      image: "Images/All Colours/Color6.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Grey Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "Ice Grey", code: "2116T", hex: "#F4F6F7" },
      { name: "Pearl Grey", code: "2117D", hex: "#EAEDED" },
      { name: "Silver Mist", code: "2118T", hex: "#D5DBDB" },
      { name: "Light Ash Grey", code: "2119T", hex: "#BDC3C7" },
      { name: "Cloud Grey", code: "2121P", hex: "#A6ACAF" },
      { name: "Urban Grey", code: "2122P", hex: "#909497" },
      { name: "Cement Grey", code: "2123T", hex: "#7F8C8D" },
      { name: "Warm Grey", code: "2124D", hex: "#95A5A6" },
      { name: "Stone Grey", code: "2125D", hex: "#707B7C" },
      { name: "Slate Grey", code: "2129P", hex: "#616A6B" },
      { name: "Graphite Grey", code: "2130T", hex: "#515A5A" },
      { name: "Smoke Grey", code: "2131D", hex: "#424949" },
      { name: "Charcoal Grey", code: "2132D", hex: "#34495E" },
      { name: "Gunmetal Grey", code: "2133C", hex: "#2C3E50" },
      { name: "Asphalt Grey", code: "2135P", hex: "#212F3D" },
      { name: "Dark Slate", code: "2136P", hex: "#1B2631" }
    ]
  },

  // Gold Colours Page Data (Media 2 Exact Match)
  goldColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Gold Colours",
      image: "Images/All Colours/Color3.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Gold Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "Champagne Gold", code: "2116T", hex: "#FFF8DC" },
      { name: "Soft Gold", code: "2117D", hex: "#FCE694" },
      { name: "Pale Gold", code: "2118T", hex: "#FAD02C" },
      { name: "Light Antique Gold", code: "2119T", hex: "#E5C158" },
      { name: "Classic Gold", code: "2121P", hex: "#FFD700" },
      { name: "Rich Gold", code: "2122P", hex: "#DAA520" },
      { name: "Metallic Gold", code: "2123T", hex: "#D4AF37" },
      { name: "Royal Gold", code: "2124D", hex: "#C5A059" },
      { name: "Sun Gold", code: "2125D", hex: "#F3C623" },
      { name: "Amber Gold", code: "2129P", hex: "#E5A93C" },
      { name: "Honey Gold", code: "2130T", hex: "#D99B26" },
      { name: "Brass Gold", code: "2131D", hex: "#B5A642" },
      { name: "Old Gold", code: "2132D", hex: "#CFB53B" },
      { name: "Vintage Gold", code: "2133C", hex: "#B8860B" },
      { name: "Antique Gold", code: "2135P", hex: "#91721D" },
      { name: "Deep Gold", code: "2136P", hex: "#7A5E0B" }
    ]
  },

  // Brown Colours Page Data (Media 3 Exact Match)
  brownColoursPage: {
    hero: {
      tagline: "COLOURS",
      title: "Brown Colours",
      image: "Images/All Colours/Color7.webp"
    },
    catalogueHeader: {
      tagline: "PAINT SAHI MILEGA YAHI",
      title: "Brwon Colour Catalogue For Wall Paints",
      description: "With over 1,500 Pickup Global Paint colours to choose from, there is a perfect colour for every occasion, every space, every mood and every project. Use our colour catalogue to try a wall colour shade of your choice and bring your ideas to life."
    },
    shades: [
      { name: "Milk Chocolate", code: "2116T", hex: "#EFEBE9" },
      { name: "Light Cocoa", code: "2117D", hex: "#D7CCC8" },
      { name: "Soft Beige Brown", code: "2118T", hex: "#BCAAA4" },
      { name: "Sand Brown", code: "2119T", hex: "#A1887F" },
      { name: "Camel Brown", code: "2121P", hex: "#8D6E63" },
      { name: "Warm Tan", code: "2122P", hex: "#795548" },
      { name: "Caramel Brown", code: "2123T", hex: "#6D4C41" },
      { name: "Toffee Brown", code: "2124D", hex: "#5D4037" },
      { name: "Coffee Brown", code: "2125D", hex: "#4E342E" },
      { name: "Mocha Brown", code: "2129P", hex: "#3E2723" },
      { name: "Chestnut Brown", code: "2130T", hex: "#5C3A21" },
      { name: "Chocolate Brown", code: "2131D", hex: "#4A2E1B" },
      { name: "Walnut Brown", code: "2132D", hex: "#3B2314" },
      { name: "Wood Brown", code: "2133C", hex: "#543D2B" },
      { name: "Rustic Brown", code: "2135P", hex: "#6E4D3B" },
      { name: "Earth Brown", code: "2136P", hex: "#4A3C31" }
    ]
  },

  // Gallery Page Data (Media 1, 2, 3 Exact Match)
  galleryPage: {
    title: "Gallery",
    images: [
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.36-AM.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.43-AM.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.44-AM-2.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.36-AM-1.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.45-AM.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.45-AM-2.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.44-AM-3.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.48-AM.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.50-AM-1.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.50-AM-3.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.47-AM-2-1024x683.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.47-AM-3-1024x683.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.49-AM-4.webp"
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SITE_DATA;
}
