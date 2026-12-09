import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();

const UPLOAD_DIR = path.join(process.env.UPLOAD_ROOT ?? path.join(process.cwd(), "uploads"), "seed");

function placeholderSvg(label: string, accent: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b1220"/>
      <stop offset="60%" stop-color="#101c33"/>
      <stop offset="100%" stop-color="#0a0f1a"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#bg)"/>
  <rect width="1200" height="800" fill="url(#glow)"/>
  <g transform="translate(600 360)" stroke="${accent}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.9">
    <path d="M -210 70 L -210 -10 Q -210 -40 -180 -40 L -140 -40 L -110 -110 Q -100 -130 -75 -130 L 90 -130 Q 115 -130 125 -110 L 160 -40 L 185 -40 Q 215 -40 215 -10 L 215 70"/>
    <path d="M -140 -40 L 160 -40"/>
    <circle cx="-130" cy="80" r="46"/>
    <circle cx="135" cy="80" r="46"/>
    <path d="M -84 80 L 89 80"/>
  </g>
  <text x="600" y="600" font-family="Georgia, serif" font-size="44" fill="#e8e3d8" text-anchor="middle" letter-spacing="6">${label.toUpperCase()}</text>
  <text x="600" y="650" font-family="Helvetica, Arial, sans-serif" font-size="20" fill="#8a94a6" text-anchor="middle" letter-spacing="4">BARN CARTS CUSTOMS</text>
</svg>`;
}

function writePlaceholder(name: string, label: string, accent: string): string {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  const file = `${name}.svg`;
  fs.writeFileSync(path.join(UPLOAD_DIR, file), placeholderSvg(label, accent));
  return `/uploads/seed/${file}`;
}

async function main() {
  const passwordHash = await bcrypt.hash("barncarts2024", 10);
  await prisma.adminUser.upsert({
    where: { username: "admin" },
    update: {},
    create: { username: "admin", passwordHash },
  });

  const carts = [
    {
      slug: "icon-i40l-signature",
      displayOrder: 3,
      name: "ICON i40L Signature Edition",
      brand: "ICON",
      model: "i40L",
      year: 2024,
      price: 13995,
      condition: "New",
      featured: true,
      seats: 4,
      powerType: "Electric",
      battery: "48V Lithium-Ion",
      range: "45 miles",
      topSpeed: "25 mph",
      color: "Midnight Black",
      description:
        "A statement in refined utility. The i40L Signature Edition pairs a lifted stance with premium two-tone seating, LED lighting throughout, and a whisper-quiet lithium powertrain. Built for those who expect more from every drive.",
      features:
        "14\" machined alloy wheels\nPremium two-tone diamond-stitch seats\nFull LED light package with turn signals\nBluetooth soundbar\nExtended roof with rain gutters\nDigital dash with battery meter\nRear flip seat with grab bar",
      accents: ["#8b1e24", "#8a94a6"],
    },
    {
      slug: "evolution-d5-maverick",
      displayOrder: 2,
      name: "Evolution D5 Maverick 6-Seater",
      brand: "Evolution",
      model: "D5 Maverick",
      year: 2024,
      price: 16495,
      condition: "New",
      featured: true,
      seats: 6,
      powerType: "Electric",
      battery: "48V 105Ah Lithium",
      range: "50 miles",
      topSpeed: "25 mph",
      color: "Pearl White",
      description:
        "Room for the whole crew without compromising on luxury. The D5 Maverick six-seater delivers limousine-level comfort, a commanding ride height, and class-leading lithium range.",
      features:
        "Six forward-facing luxury seats\n10\" touchscreen display\nApple CarPlay & Android Auto\n48V lithium battery with onboard charger\nIndependent front suspension\nLED headlights, taillights & underglow\nUSB-C charging at every row",
      accents: ["#1f3a5f", "#8b1e24"],
    },
    {
      slug: "club-car-onward-custom",
      displayOrder: 1,
      name: "Club Car Tempo Coastal Edition",
      brand: "Club Car",
      model: "Tempo",
      year: 2023,
      price: 11900,
      condition: "Custom Build",
      featured: true,
      seats: 4,
      powerType: "Electric",
      battery: "48V AGM",
      range: "35 miles",
      topSpeed: "19 mph",
      color: "Ocean Teal / Tan",
      description:
        "A coastal-inspired build finished in ocean teal over blacked-out trim. Diamond-stitched tan seating, a factory lift with all-terrain tires on machined alloys, LED headlight bar, extended canopy, and a rear flip seat for the crew.",
      features:
        "Ocean teal body with blacked-out trim\nDiamond-stitched tan premium seats\nFactory lift kit\nAll-terrain tires on machined alloy wheels\nLED headlight bar\nExtended canopy top\nRear flip seat",
      accents: ["#2e7f8c", "#d4af37"],
      photo: "/uploads/carts/showcase-cart-1.png",
    },
    {
      slug: "ezgo-express-s4-preowned",
      displayOrder: 6,
      name: "E-Z-GO Express S4 Elite",
      brand: "E-Z-GO",
      model: "Express S4",
      year: 2022,
      price: 8750,
      condition: "Pre-Owned",
      featured: false,
      seats: 4,
      powerType: "Gas",
      battery: null,
      range: "Unlimited (13.5hp EX1 gas)",
      topSpeed: "19 mph",
      color: "Slate Grey",
      description:
        "Dealer-inspected and reconditioned to our showroom standard. This Express S4 Elite runs the proven EX1 closed-loop EFI engine — quiet, efficient, and ready for years of service.",
      features:
        "13.5hp Kawasaki EX1 EFI engine\nFactory lift kit\nAll-terrain tires\nFold-down windshield\nRear flip seat\nFull dealer inspection & service records",
      accents: ["#8a94a6", "#1f3a5f"],
    },
    {
      slug: "icon-i60-eco-navy",
      displayOrder: 5,
      name: "ICON i60 ECO Navy Edition",
      brand: "ICON",
      model: "i60 ECO",
      year: 2024,
      price: 15495,
      condition: "New",
      featured: false,
      seats: 6,
      powerType: "Electric",
      battery: "48V Lithium Eco",
      range: "40 miles",
      topSpeed: "25 mph",
      color: "Deep Navy",
      description:
        "Six seats, deep navy paint, and the efficiency-tuned ECO lithium pack. A refined family hauler for the neighborhood, the club, or the coast.",
      features:
        "Six-passenger seating\nECO lithium battery pack\nLED light package\nAluminum frame — rust-free for life\nCustom navy body with silver accents\n2-year manufacturer warranty",
      accents: ["#1f3a5f", "#e8e3d8"],
    },
    {
      slug: "madjax-x-series-storm",
      displayOrder: 4,
      name: "MadJax X-Series Storm",
      brand: "MadJax",
      model: "X-Series Storm",
      year: 2024,
      price: 17995,
      condition: "New",
      featured: false,
      seats: 4,
      powerType: "Electric",
      battery: "48V 105Ah Eco Lithium",
      range: "50+ miles",
      topSpeed: "25 mph",
      color: "Charcoal / Red",
      description:
        "Aggressive styling meets street-legal capability. The X-Series Storm arrives with alloy wheels, a premium cockpit, and the hardware to back up its looks.",
      features:
        "Street-legal LSV package\n14\" alloy wheels with all-terrain tires\n7\" smart touchscreen\nPremium bucket-style seating\nFront & rear disc brakes\nFold-flat windshield",
      accents: ["#8b1e24", "#0b1220"],
    },
  ];

  for (const c of carts) {
    const { accents, photo, ...data } = c;
    const existing = await prisma.cart.findUnique({ where: { slug: c.slug } });
    if (existing) continue;
    const images = photo
      ? [photo]
      : accents.map((accent, i) =>
          writePlaceholder(`${c.slug}-${i + 1}`, c.brand + " " + c.model, accent)
        );
    await prisma.cart.create({
      data: {
        ...data,
        images: { create: images.map((url, i) => ({ url, sortOrder: i })) },
      },
    });
  }

  const accessories = [
    { slug: "14-gloss-black-wheel-set", name: "14\" Gloss Black Alloy Wheel & Tire Set", category: "Wheels & Tires", price: 899, featured: true, description: "Four 14-inch gloss-black machined alloys mounted on premium street tires. Direct bolt-on for most lifted carts.", accent: "#8b1e24" },
    { slug: "premium-led-light-kit", name: "Premium LED Light Kit", category: "Lighting", price: 349, featured: true, description: "Full LED conversion: headlights, taillights, brake lights, and turn signals with horn. Plug-and-play harness included.", accent: "#d4af37" },
    { slug: "diamond-stitch-seat-covers", name: "Diamond-Stitch Luxury Seat Covers", category: "Seating", price: 489, featured: true, description: "Marine-grade vinyl with hand-finished diamond stitching. Available in black, tan, and two-tone barn red.", accent: "#1f3a5f" },
    { slug: "bluetooth-soundbar-pro", name: "Bluetooth Soundbar Pro", category: "Audio", price: 429, featured: false, description: "Weatherproof 500W soundbar with RGB accent lighting, Bluetooth 5.0, and roof-mount hardware.", accent: "#8a94a6" },
    { slug: "underglow-rgb-kit", name: "RGB Underglow Lighting Kit", category: "Lighting", price: 189, featured: false, description: "App-controlled million-color underglow with music sync. IP67 waterproof strips.", accent: "#8b1e24" },
    { slug: "cargo-bed-kit", name: "Aluminum Cargo Bed Kit", category: "Storage", price: 649, featured: false, description: "Powder-coated aluminum cargo bed that replaces the rear seat in minutes. 300 lb capacity.", accent: "#1f3a5f" },
    { slug: "lithium-conversion-105ah", name: "48V 105Ah Lithium Conversion", category: "Performance", price: 2199, featured: true, description: "Ditch lead-acid forever. Complete lithium conversion with charger — more range, less weight, zero maintenance.", accent: "#d4af37" },
    { slug: "extended-top-86", name: "86\" Extended Roof Top", category: "General", price: 579, featured: false, description: "Full-coverage extended top shades rear-seat passengers. Includes struts and hardware.", accent: "#8a94a6" },
  ];

  const accessoryCount = await prisma.accessory.count();
  for (const a of accessoryCount === 0 ? accessories : []) {
    const { accent, ...data } = a;
    const existing = await prisma.accessory.findUnique({ where: { slug: a.slug } });
    if (existing) continue;
    const imageUrl = writePlaceholder(`acc-${a.slug}`, a.category, accent);
    await prisma.accessory.create({ data: { ...data, imageUrl } });
  }

  console.log("Seed complete. Admin login: admin / barncarts2024");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
