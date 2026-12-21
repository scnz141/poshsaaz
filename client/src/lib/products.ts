export interface Product {
  id: string;
  title: string;
  category: string;
  badge?: string;
  featuredOnHome?: boolean;
  price: string;
  image: string;
  images: string[];
  detailFallback?: string;
  description: string;
  details?: string;
  instagramUrl?: string;
  features?: string[];
}

export const newArrivals: Product[] = [
  {
    id: "pink-red-floral-clock",
    featuredOnHome: true,
    title: "Pink & Red Floral Wall Clock",
    category: "Wall Clocks",
    price: "₹900",
    image: "/shop/pink-red-floral-clock.webp",
    images: ["https://res.cloudinary.com/dtcy9bbux/image/upload/v1797845199/poshsaaz/catalog/pink-red-floral-clock-e5ec29a7d8.png"],
    detailFallback: "/shop/pink-red-floral-clock-detail.webp",
    description:
      "A cream dial edged in pink and deep red flowers, with gold hands and numerals.",
  },
  {
    id: "lifestyle-clock",
    title: "Lifestyle Heart Wall Clock",
    category: "Wall Clocks",
    price: "₹650",
    image: "/shop/lifestyle-clock.webp",
    images: ["https://res.cloudinary.com/dtcy9bbux/image/upload/v1797845211/poshsaaz/catalog/lifestyle-clock-80654af601.png"],
    detailFallback: "/shop/lifestyle-clock-detail.webp",
    description:
      "A tiny red heart sits above the yellow LIFE STYLE lettering on a green floral dial.",
  },
  {
    id: "sg3-clock",
    title: "SG3 Wall Clock",
    category: "Wall Clocks",
    price: "₹1,600",
    image: "/shop/sg3-clock.webp",
    images: ["https://res.cloudinary.com/dtcy9bbux/image/upload/v1797845211/poshsaaz/catalog/sg3-clock-47754f1938.png"],
    detailFallback: "/shop/sg3-clock-detail.webp",
    description:
      "Orange petals frame a black dial with silver numerals, SG3 lettering and two white flowers.",
  },
  {
    id: "lavender-clock",
    title: "Lavender Floral Wall Clock",
    category: "Wall Clocks",
    price: "₹1,500",
    image: "/shop/lavender-clock.webp",
    images: ["https://res.cloudinary.com/dtcy9bbux/image/upload/v1797845211/poshsaaz/catalog/lavender-clock-8d0be2b4f5.png"],
    detailFallback: "/shop/lavender-clock-detail.webp",
    description:
      "Lavender and violet flowers with pearl centres frame a lilac dial with gold hands.",
  },
  {
    id: "red-floral-name-hoop",
    title: "Red Floral Wall Hanging",
    category: "Wall Décor",
    price: "₹1,300",
    image: "/shop/red-floral-name-hoop.webp",
    images: ["https://res.cloudinary.com/dtcy9bbux/image/upload/v1797845212/poshsaaz/catalog/red-floral-name-hoop-32c90a3113.png"],
    detailFallback: "/shop/red-floral-name-hoop-detail.webp",
    description:
      "A ribbon-hung hoop with red flowers and pearl accents. Personalise the centre with Urdu or Arabic lettering.",
    details:
      "Shown with sample Poshsaaz lettering. Share your preferred spelling when ordering.",
  },
  {
    id: "lavender-pearl-ornament",
    featuredOnHome: true,
    title: "Lavender Pearl Ornament",
    category: "Hanging Ornaments",
    price: "₹400",
    image: "/shop/lavender-pearl-ornament.webp",
    images: ["https://res.cloudinary.com/dtcy9bbux/image/upload/v1797845212/poshsaaz/catalog/lavender-pearl-ornament-d224467a46.png"],
    detailFallback: "/shop/lavender-pearl-ornament-detail.webp",
    description:
      "A purple floral ring with pearl accents, white blossoms and green leaves.",
  },
  {
    id: "car-dashboard-ring",
    title: "Car Dashboard Ring",
    category: "Car Charms",
    price: "₹350",
    image: "",
    images: [],
    description:
      "A ring ornament for the car dashboard, displayed near the mirror.",
  },
  {
    id: "lavender-candle-stand",
    title: "Lavender Floral Candle Stand",
    category: "Candle Stands",
    price: "₹450",
    image: "/shop/lavender-candle-stand.webp",
    images: ["https://res.cloudinary.com/dtcy9bbux/image/upload/v1797845212/poshsaaz/catalog/lavender-candle-stand-92fbc1276c.png"],
    detailFallback: "/shop/lavender-candle-stand-detail.webp",
    description:
      "A brass-toned bowl framed by lavender flowers and pearl accents.",
  },
  {
    id: "sunflower-mirror",
    featuredOnHome: true,
    title: "Customised Sunflower Mirror",
    category: "Wall Décor",
    price: "₹360",
    image: "/shop/sunflower-mirror.webp",
    images: ["https://res.cloudinary.com/dtcy9bbux/image/upload/v1797845212/poshsaaz/catalog/sunflower-mirror-91c96f6efa.png"],
    detailFallback: "/shop/sunflower-mirror-detail.webp",
    description:
      "Orange sunflowers and green leaves surround a round hanging mirror with a pearl drop.",
  },
  {
    id: "custom-wall-hanging-15-inch",
    featuredOnHome: true,
    title: "Wall Hanging Customized (15 inch)",
    category: "Wall Décor",
    price: "₹1,500",
    image: "/shop/custom-wall-hanging-15-inch.webp",
    images: ["https://res.cloudinary.com/dtcy9bbux/image/upload/v1797845213/poshsaaz/catalog/custom-wall-hanging-15-inch-d7a60fe19d.png"],
    detailFallback: "/shop/custom-wall-hanging-15-inch-detail.webp",
    description:
      "A 15-inch floral hoop with two personalised names in navy, purple and lilac. Send the exact spelling of each name when ordering.",
  },
];

export const products: Product[] = [
  ...newArrivals,

  // 1. CURTAIN TIEBACKS
  {
    id: "curtain-tie-orange-white",
    title: "Floral Curtain Tie (Orange & White)",
    category: "Curtain Tiebacks",
    badge: "New Arrival",
    price: "₹200 per piece",
    image: "/shop/curtain-tie-orange-white.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923239/poshsaaz/wall_hanging_cascading_sage_green_roses.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923245/poshsaaz/wall_hanging_cascading_mocha_brown_roses.jpg"
    ],
    description: "Handcrafted 5-petal orange and white striped chenille velvet flower curtain tieback with flexible holdback.",
    details: "Gentle on all curtain fabrics. Secure wrap and hold without damaging silk or velvet drapes.",
    features: ["Orange & white striped petals", "Magnetic / tieback closure", "Handmade in Kashmir", "₹200 per piece"]
  },
  {
    id: "curtain-tie-maroon-rose",
    title: "Floral Curtain Tie (Maroon & Rose)",
    category: "Curtain Tiebacks",
    badge: "New Arrival",
    price: "₹250 per piece",
    image: "/shop/curtain-tie-maroon-rose.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924834/poshsaaz/curtain_tieback_maroon_rose_logo.jpg"
    ],
    description: "Twin layered maroon and rose pink striped velvet flower curtain holdbacks with soft braided cord ties.",
    details: "Rich velvet texture designed for living rooms, bedrooms, and festive home drapery.",
    features: ["Twin maroon & rose blooms", "Soft braided cord", "No wall drilling needed", "₹250 per piece"]
  },
  {
    id: "curtain-tie-purple-pompom",
    title: "Floral Curtain Tie with Pom-Poms (Purple)",
    category: "Curtain Tiebacks",
    badge: "New Arrival",
    price: "₹250 per piece",
    image: "/shop/curtain-tie-purple-pompom.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923145/poshsaaz/curtain_tieback_purple_pompom_pattern.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923157/poshsaaz/curtain_tieback_purple_pompom_sheer.png"
    ],
    description: "Royal purple and white velvet flower curtain tieback centered with a pearl and playful dangling pom-poms.",
    details: "Universal fit for all drapery types. Adds charming floral elegance to curtains.",
    features: ["Purple & white velvet petals", "Centered white pearl", "Dangling velvet pom-poms", "₹250 per piece"]
  },

  // 2. FLOWER POTS & CAR CHARMS
  {
    id: "flower-pot-sunflower",
    title: "Flower Pot (Sunflower)",
    category: "Flower Pots",
    badge: "New Arrival",
    price: "₹400",
    image: "/shop/flower-pot-sunflower.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923224/poshsaaz/scrunchie_lavender_pink_band.jpg"
    ],
    description: "Handmade fuzzy orange sunflowers in a hand-woven brown chenille velvet pot for desks and home decor.",
    details: "Freestanding everlasting potted flower. Never wilts and requires zero maintenance.",
    features: ["Handcrafted sunflowers", "Woven chenille pot", "Freestanding base", "₹400"]
  },
  {
    id: "flower-pot-striped-heart",
    title: "Flower Pot (Striped Heart)",
    category: "Flower Pots",
    badge: "New Arrival",
    price: "₹400",
    image: "/shop/flower-pot-striped-heart.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923229/poshsaaz/scrunchie_violet_pink_band.png"
    ],
    description: "Bright yellow and pink fuzzy blossoms in a candy-striped pot decorated with a purple heart applique.",
    details: "Tactile, playful desk bloom hand-twisted from premium soft velvet stems.",
    features: ["Pink & yellow flowers", "Striped pot with heart", "Zero maintenance", "₹400"]
  },
  {
    id: "flower-pot-blue-pearl",
    title: "Flower Pot (Blue Pearl)",
    category: "Flower Pots",
    badge: "New Arrival",
    price: "₹400",
    image: "/shop/flower-pot-blue-pearl.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923232/poshsaaz/scrunchie_orange_cream_band.jpg"
    ],
    description: "Vibrant orange flowers with pearl centers in a royal blue velvet pot ringed with a lustrous white pearl garland.",
    details: "Opulent color combination with delicate floral side charm.",
    features: ["Pearl-centered flowers", "Pearl garland pot rim", "Royal blue plush pot", "₹400"]
  },
  {
    id: "flower-car-charm",
    title: "Flower Car Charm",
    category: "Car Charms",
    badge: "New Arrival",
    price: "₹250",
    image: "/shop/flower-car-charm.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923188/poshsaaz/car_charm_peppermint_white_pot.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923190/poshsaaz/car_charm_peppermint_cyan_pot.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923193/poshsaaz/car_charm_peppermint_navy_pot.jpg"
    ],
    description: "Miniature handmade red and white peppermint flower in a mini planter pot for car dashboards and study tables.",
    details: "Available in White, Cyan-Striped, and Navy-Striped mini pot options.",
    features: ["Dashboard & desktop size", "Red & white flower petals", "Available in 3 pot colors", "₹250"]
  },

  // 3. HAIR ACCESSORIES & SETS
  {
    id: "hairpin-hairband-tricolor-set",
    title: "Hair Pin with Hair Band Set (Tricolor)",
    category: "Hairbands",
    badge: "Heritage Edition",
    price: "Hair Pin with Hair Band ₹300 | Only Hair Pin ₹150",
    image: "/shop/hairpin-hairband-tricolor-set.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923235/poshsaaz/scrunchies_four_color_collection.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923269/poshsaaz/bouquet_yellow_pearl_daisy_monochrome.jpg"
    ],
    description: "Saffron, white, and emerald green chenille flower headband and matching alligator hairpins with pearl centers.",
    details: "Choose between complete combo set (Hair Pin with Hair Band ₹300) or individual hairpins (Only Hair Pin ₹150).",
    features: ["Hair Pin with Hair Band ₹300", "Only Hair Pin ₹150", "Tricolor saffron, white & green", "Pearl center details"]
  },
  {
    id: "hair-bun-ring-stick",
    title: "Flower Hair Bun Ring with Hair Stick",
    category: "Hairbands",
    badge: "Trending",
    price: "₹200",
    image: "/shop/hair-bun-ring-stick.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924849/poshsaaz/hair_bun_rings_showcase_logo.jpg"
    ],
    description: "Handcrafted flower hair bun ring paired with a matching floral hairpin stick for effortless, elegant hair styling.",
    details: "Available in 15 vibrant colors (sunflower yellow, pink, purple, lavender, blue, green, orange, red, and mocha).",
    features: ["Includes bun ring & matching stick pin", "Available in 15 vibrant colors", "Snag-free velvet finish", "₹200"]
  },
  {
    id: "hairband-clips-boutique-set",
    title: "Floral Hairband & Clips Set (4-Piece Set)",
    category: "Hairbands",
    badge: "Boutique Set",
    price: "₹350",
    image: "/shop/hairband-clips-boutique-set.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924850/poshsaaz/hair_set_red_white_four_piece.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924852/poshsaaz/hair_set_pink_white_four_piece.jpg"
    ],
    description: "4-piece luxury hair accessory boutique gift set including matching floral hairband, claw clip / scrunchies, and hairpins.",
    details: "Available in Red & White and Pink & White color editions.",
    features: ["4-piece matching hair set", "Floral hairband + claw clip + hairpins", "Velvet chenille finish", "₹350"]
  },
  {
    id: "flower-hair-rubber-band",
    title: "Flower Hair Rubber Band",
    category: "Hairbands",
    badge: "Best Seller",
    price: "₹100",
    image: "/shop/flower-hair-rubber-band.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923205/poshsaaz/hairband_tricolor_flower_set.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923177/poshsaaz/flower_pot_pastel_striped_heart.png",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923169/poshsaaz/flower_pot_sunflower_mocha.png",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923185/poshsaaz/flower_pot_orange_blue_pearl.png",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923200/poshsaaz/hair_clips_tricolor_puff_pearl.png"
    ],
    description: "Plush velvet daisy flowers securely mounted on soft, gentle elastic hair rubber bands / scrunchies.",
    details: "Available in Lavender, Deep Violet, Amber Orange, and Royal Blue shades.",
    features: ["Soft elastic rubber band", "Fuzzy chenille daisy flower", "No hair snagging", "₹100"]
  },

  // 4. WALL DÉCOR & HANGINGS
  {
    id: "grand-cascading-wall-hanging",
    title: "Grand Cascading Wall Hanging",
    category: "Wall Décor",
    badge: "Masterpiece",
    price: "₹1,000",
    image: "/shop/grand-cascading-wall-hanging.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924820/poshsaaz/wall_hanging_pink_cascading_logo.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924819/poshsaaz/wall_hanging_yellow_cascading_logo.png",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924821/poshsaaz/wall_hanging_mocha_cascading_logo.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924827/poshsaaz/wall_hanging_purple_cascading_logo.png"
    ],
    description: "Grand double-hoop wall hanging with over 25 hand-sculpted velvet roses cascading down leafy vines.",
    details: "Available in Blush Pink, Sunshine Yellow, Chocolate Mocha, and Lavender Purple colorways.",
    features: ["25+ handmade velvet roses", "Double wrapped hoop frame", "4 signature colorways", "₹1,000"]
  },
  {
    id: "floral-wall-hanging",
    title: "Floral Wall Hanging",
    category: "Wall Décor",
    badge: "New Arrival",
    price: "₹500",
    image: "/shop/floral-wall-hanging.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923284/poshsaaz/keychains_lollipop_mouse_rainbow_collection.png"
    ],
    description: "Handcrafted circular floral wall hanging wreath with velvet flowers in terracotta, mocha, and cream tones with hanging ribbon.",
    details: "Handmade Kashmiri floral wreath for door and wall decoration.",
    features: ["Autumn botanical flowers", "Hanging satin loop ribbon", "Everlasting wall decor", "₹500"]
  },

  // 5. HAND CUFFS & BRACELETS
  {
    id: "floral-hand-cuff-noir-daisy",
    title: "Floral Hand Cuffs / Bracelet (Noir Daisy)",
    category: "Hand Cuffs",
    badge: "New Arrival",
    price: "₹200",
    image: "/shop/floral-hand-cuff-noir-daisy.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924829/poshsaaz/hand_cuff_noir_daisy_wrist.jpg"
    ],
    description: "Black and ivory velvet daisy chain wrist cuff bracelet handcrafted with soft chenille stems.",
    details: "Lightweight and comfortable floral jewelry for casual and festive wear.",
    features: ["Noir velvet daisy chain", "Flexible wrist fit", "Soft against skin", "₹200"]
  },
  {
    id: "floral-hand-cuff-blue-pearl",
    title: "Floral Hand Cuffs / Bracelet (Blue Rose & Pearl)",
    category: "Hand Cuffs",
    badge: "New Arrival",
    price: "₹200",
    image: "/shop/floral-hand-cuff-blue-pearl.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924831/poshsaaz/hand_cuff_blue_rose_pearl_logo.jpg"
    ],
    description: "Sky blue and white velvet rose bloom with pearl center on a lustrous white pearl bead wrist strand.",
    details: "Photogenic bridal and special occasion hand jewelry.",
    features: ["Two-tone blue velvet rose", "Lustrous pearl bead strand", "Secure clasp", "₹200"]
  },

  // 6. BOUQUETS COLLECTION
  {
    id: "royal-crimson-flower-bouquet",
    title: "Royal Crimson Flower Bouquet",
    category: "Bouquets",
    badge: "Luxury Edition",
    price: "₹700",
    image: "/shop/royal-crimson-flower-bouquet.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923219/poshsaaz/hair_set_crimson_white_four_piece.png"
    ],
    description: "Deep crimson red roses with pearl centers in a gold-crested matte black wrap with green planter base.",
    details: "Opulent romantic bouquet handcrafted from premium velvet chenille wire.",
    features: ["Deep crimson pearl roses", "Gold-foiled luxury wrap", "Freestanding pot base", "₹700"]
  },
  {
    id: "peppermint-daisy-flower-bouquet",
    title: "Peppermint Daisy Flower Bouquet",
    category: "Bouquets",
    badge: "New Arrival",
    price: "₹500",
    image: "/shop/peppermint-daisy-flower-bouquet.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923221/poshsaaz/hair_set_blush_pink_four_piece.jpg"
    ],
    description: "Red and white striped daisy stem arrangement seated in a red knit-textured holder cup.",
    details: "Everlasting boutique gift bouquet for home and office decor.",
    features: ["Red & white striped daisy", "Knit-textured vase cup", "Never wilts or fades", "₹500"]
  },
  {
    id: "pearl-daisy-flower-bouquet",
    title: "Pearl Daisy Flower Bouquet (Pink / Yellow / Lavender)",
    category: "Bouquets",
    badge: "Best Seller",
    price: "₹800",
    image: "/shop/pearl-daisy-flower-bouquet.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923137/poshsaaz/curtain_tieback_crimson_rose_black_silk.png",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923129/poshsaaz/curtain_tieback_amber_ivory_silk.jpg"
    ],
    description: "Monochromatic bouquet of 18+ velvety daisies with pearl centers wrapped in frosted paper with matching satin bow.",
    details: "Available in Blush Pink, Sunshine Yellow, and Lavender Violet.",
    features: ["18+ handmade pearl daisies", "Frosted paper wrap & ribbon", "3 color choices", "₹800"]
  },
  {
    id: "currency-origami-bouquet",
    title: "Currency Origami Bouquet",
    category: "Money Bouquets",
    badge: "Luxury Bespoke",
    price: "Starting ₹1,500",
    image: "/shop/currency-origami-bouquet.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787921259/poshsaaz/money_bouquet_purple_mandala.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787921255/poshsaaz/money_bouquet_white_flower.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787921257/poshsaaz/money_bouquet_purple_teal.jpg"
    ],
    description: "Bespoke origami currency note bouquet folded into geometric floral petals with a velvet flower center in gold-bordered black wrap.",
    details: "Custom-made for weddings, anniversaries, and high-prestige gifting. Banknotes folded without damaging currency.",
    features: ["Precision folded currency petals", "Handmade velvet floral core", "Luxury gold-edge wrapping", "Starting ₹1,500 + custom cash"]
  },

  // 7. BOOKMARKS
  {
    id: "floral-stem-bookmark",
    title: "Floral Stem Bookmark",
    category: "Bookmarks",
    badge: "New Arrival",
    price: "₹150",
    image: "/shop/floral-stem-bookmark.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924838/poshsaaz/bookmarks_five_colors_logo.png",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924844/poshsaaz/bookmark_purple_ikigai_card.png",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924847/poshsaaz/bookmark_pink_ikigai_cover.png"
    ],
    description: "Slim handmade chenille flower stem bookmarks with pearl centers that rest flat between book pages.",
    details: "Available in Pink, Red, Orange, Blue, Yellow, and Lavender.",
    features: ["Slim page-safe stem", "Lustrous white pearl center", "Available in 6 vibrant colors", "₹150"]
  },

  // 8. KEYCHAINS & CHARMS
  {
    id: "flower-mobile-keychain",
    title: "Flower Mobile Keychain",
    category: "Keychains",
    badge: "New Arrival",
    price: "₹150",
    image: "/shop/flower-mobile-keychain.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923214/poshsaaz/hair_bun_ring_collection_showcase.png"
    ],
    description: "Pastel velvet daisy phone charm with lanyard strap for phone cases, keychains, and bag zippers.",
    details: "Available in Lavender, Sky Blue, and Fresh Green.",
    features: ["Pastel daisy flower head", "Phone case lanyard strap", "Lightweight & tactile", "₹150"]
  },
  {
    id: "shaped-keychains-novelty",
    title: "Shaped Keychain (Lollipop / Mouse / Rainbow)",
    category: "Keychains",
    badge: "New Arrival",
    price: "₹150 per piece",
    image: "/shop/shaped-keychains-novelty.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923127/poshsaaz/curtain_tieback_amber_ivory_blue_drape.jpg"
    ],
    description: "Whimsical handcrafted shaped chenille keychains with pearl accents: Swirl Lollipop, Mouse Charm, and Rainbow Arch.",
    details: "Sturdy keyrings for bag tags, backpacks, keys, and accessories.",
    features: ["Lollipop, Mouse & Rainbow designs", "Pearl bead embellishments", "Durable wire sculpting", "₹150 per piece"]
  },
  {
    id: "keychain-mini-flower-bouquets",
    title: "Handcrafted Keychain (Mini Bouquets & Potted Flowers)",
    category: "Keychains",
    badge: "New Arrival",
    price: "₹200",
    image: "/shop/keychain-mini-flower-bouquets.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923275/poshsaaz/bookmarks_five_color_daisy_row.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923278/poshsaaz/bookmark_lavender_ikigai_open_book.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923280/poshsaaz/bookmark_pink_ikigai_book_cover.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923248/poshsaaz/hand_cuff_noir_daisy_chain.jpg"
    ],
    description: "Pocket-sized handmade miniature bouquets, 3D potted plants, and mini storybook charms with keyrings.",
    details: "Choose from Mini Lavender Bouquet, Mini Tulip Cone, Potted Purple Flower, or Mini Velvet Book.",
    features: ["Mini floral bouquets & potted plants", "Sturdy silver keyring & chain", "High-durability wire craft", "₹200"]
  },

  // 9. EARRINGS COLLECTION
  {
    id: "handmade-velvet-earrings-classic",
    title: "Handmade Velvet Earrings (Classic Styles)",
    category: "Earrings",
    badge: "New Arrival",
    price: "₹150",
    image: "/shop/handmade-velvet-earrings-classic.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787920961/poshsaaz/earrings_black_heart_pearl.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787920963/poshsaaz/earrings_pink_white_bunny_pearl.jpg",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787920966/poshsaaz/earrings_peppermint_swirl_studs.png",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787920967/poshsaaz/earrings_chocolate_brown_heart.jpg"
    ],
    description: "Handcrafted fuzzy chenille velvet stud earrings with pearl centers on signature Poshsaaz presentation card.",
    details: "Styles available: Black Heart Pearl, Blush & White Heart, Peppermint Swirl, and Chocolate Brown Heart.",
    features: ["Plush chenille velvet", "Lustrous white pearls", "Lightweight hypoallergenic studs", "₹150"]
  },
  {
    id: "handmade-velvet-earrings-dangles",
    title: "Handmade Velvet Earrings (Dangles & Bows)",
    category: "Earrings",
    badge: "New Arrival",
    price: "₹160",
    image: "/shop/handmade-velvet-earrings-dangles.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923256/poshsaaz/bouquet_royal_crimson_pearl_velvet.png",
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787923260/poshsaaz/bouquet_peppermint_daisy_cup_bench.jpg"
    ],
    description: "Artisan botanical blossom dangles, baby blue velvet bow-ties, and ballerina heart studs with pearls and gold spheres.",
    details: "Styles available: Noir Blossom Gold, Lavender Blossom Pearl, Baby Blue Bow Pearl, and Noir & Crimson Ballerina Heart.",
    features: ["Botanical dangles & bow-ties", "Pearls & metallic gold spheres", "French hook wires & studs", "₹160"]
  },

  // 10. CHARGER & MOBILE COVERS & GIFT HAMPERS
  {
    id: "charger-cover-spiral",
    title: "Handcrafted Spiral Charger Cable Cover",
    category: "Charger Covers",
    badge: "Made to Order",
    price: "Starting ₹299",
    image: "/shop/charger-cover-spiral.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924156/poshsaaz/charger_cover_luxury.jpg"
    ],
    description: "Velvet floral cable protector coiled with blush pink blossoms and pearl beads. Prevents fraying while looking gorgeous.",
    details: "Universal fit for iPhone, USB-C, and all charging cables.",
    features: ["Protective spiral velvet wrap", "Pearl blossom design", "Universal cable fit", "Starting ₹299"]
  },
  {
    id: "mobile-cover-floral",
    title: "3D Floral Mobile Phone Cover",
    category: "Mobile Covers",
    badge: "Custom Order",
    price: "Starting ₹499",
    image: "/shop/mobile-cover-floral.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924159/poshsaaz/mobile_cover_luxury.jpg"
    ],
    description: "Carry art in your pocket. Soft 3D chenille flower bouquet sculpted directly onto crystal clear protective phone case.",
    details: "Custom made for iPhone, Samsung, OnePlus, and other phone models upon request.",
    features: ["3D raised velvet floral texture", "Transparent protective case", "Pearl-centered daisies", "Starting ₹499"]
  },
  {
    id: "gift-hamper-luxury-box",
    title: "Poshsaaz Luxury Bespoke Gift Hamper",
    category: "Gift Hampers",
    badge: "Bespoke Luxury",
    price: "Custom Pricing",
    image: "/shop/gift-hamper-luxury-box.webp",
    images: [
      "https://res.cloudinary.com/dtcy9bbux/image/upload/v1787924161/poshsaaz/gift_hamper_luxury_box.jpg"
    ],
    description: "Signature Poshsaaz gift hamper box presented in gold-embossed matte cream packaging with champagne silk ribbons and custom product selections.",
    details: "Customized for weddings, bridal showers, corporate gifting, and luxury celebrations.",
    features: ["Gold-embossed gift box", "Curated full collection ensemble", "Champagne satin ribbon", "Fully customizable"]
  }
];

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Amira Khan",
    role: "Bride",
    rating: 5,
    text: "The most beautiful floral pieces I've ever seen. The Kashmir craftsmanship is impeccable and it made our celebration extra special.",
  },
  {
    id: 2,
    name: "Fatima Ahmed",
    role: "Event Planner",
    rating: 5,
    text: "Poshsaaz creates magic with every piece. My clients are always amazed by the quality, softness, and attention to detail.",
  },
  {
    id: 3,
    name: "Zara Malik",
    role: "Fashion Designer",
    rating: 5,
    text: "The artistry and Kashmir tradition in every creation is remarkable. I recommend Poshsaaz to everyone looking for unique bespoke gifts.",
  },
  {
    id: 4,
    name: "Noor Hassan",
    role: "Customer",
    rating: 5,
    text: "Exceeded all my expectations. The bouquet and curtain tiebacks arrived beautifully packaged and looked even better in person.",
  },
  {
    id: 5,
    name: "Leila Syed",
    role: "Home Decor Enthusiast",
    rating: 5,
    text: "Every detail was perfect. The team was so helpful and the cascading rose wall hanging is the centerpiece of our living room.",
  },
];
