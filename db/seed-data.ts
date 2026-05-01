import { getDb } from "../api/queries/connection";
import { circuits, destinations, blogPosts, testimonials, adminUsers } from "./schema";
import bcrypt from "bcryptjs";

async function seed() {
  const db = getDb();

  // Seed admin user
  const passwordHash = await bcrypt.hash("Admin@2024!", 10);
  await db.insert(adminUsers).values({
    email: "admin@suenos-travel.ma",
    passwordHash,
    name: "Super Admin",
    role: "super_admin",
    isActive: true,
  });
  console.log("Admin user created: admin@suenos-travel.ma / Admin@2024!");

  // Seed circuits
  await db.insert(circuits).values([
    {
      slugEn: "imperial-cities", slugFr: "villes-imperiales",
      titleEn: "Imperial Cities", titleFr: "Villes Imperiales",
      subtitleEn: "8-day journey through Morocco's historic capitals",
      duration: "8 Days / 7 Nights", cities: "Casablanca, Rabat, Fes, Marrakech",
      descriptionEn: "Discover the four imperial cities of Morocco: Marrakech, Fes, Rabat, and Meknes. Each city offers a unique glimpse into Morocco's rich history, stunning architecture, and vibrant culture.",
      image: "/circuit-imperial.jpg", isActive: true, isFeatured: true, order: 1,
    },
    {
      slugEn: "sahara-desert", slugFr: "desert-sahara",
      titleEn: "Sahara Desert Experience", titleFr: "Experience du Desert du Sahara",
      subtitleEn: "3-day desert adventure from Marrakech",
      duration: "3 Days / 2 Nights", cities: "Marrakech, Ouarzazate, Merzouga",
      descriptionEn: "Journey from the vibrant city of Marrakech through the Atlas Mountains to the golden dunes of Erg Chebbi. Experience camel trekking, desert camping under the stars, and Berber hospitality.",
      image: "/circuit-sahara.jpg", isActive: true, isFeatured: true, order: 2,
    },
    {
      slugEn: "coastal-escape", slugFr: "escapade-cotiere",
      titleEn: "Coastal Escape", titleFr: "Escapade Cotiere",
      subtitleEn: "Relaxing journey along Morocco's Atlantic coast",
      duration: "6 Days / 5 Nights", cities: "Agadir, Essaouira, Casablanca",
      descriptionEn: "Explore Morocco's beautiful Atlantic coastline. From the laid-back surf town of Taghazout to the charming fishing port of Essaouira and the modern city of Casablanca.",
      image: "/circuit-coastal.jpg", isActive: true, isFeatured: true, order: 3,
    },
  ]);
  console.log("Circuits seeded");

  // Seed destinations
  await db.insert(destinations).values([
    {
      slugEn: "marrakech", slugFr: "marrakech", nameEn: "Marrakech", nameFr: "Marrakech",
      descriptionEn: "The Red City is a sensory feast of vibrant souks, stunning palaces, and lively squares. Marrakech blends ancient traditions with modern luxury.",
      whyVisitEn: "Experience the magical Jemaa el-Fnaa square, explore stunning palaces and gardens, shop in vibrant souks, enjoy world-class dining",
      bestPeriod: "Year-round (Mar-May and Sep-Nov ideal)",
      image: "/dest-marrakech.jpg", isActive: true, order: 1,
    },
    {
      slugEn: "fes", slugFr: "fes", nameEn: "Fes", nameFr: "Fes",
      descriptionEn: "Morocco's spiritual and cultural capital, Fes is home to the world's oldest university and the largest intact medieval medina.",
      whyVisitEn: "Walk through the ancient medina, visit the oldest university, see traditional leather tanneries, discover exquisite crafts",
      bestPeriod: "Mar-May and Sep-Nov",
      image: "/dest-fes.jpg", isActive: true, order: 2,
    },
    {
      slugEn: "agadir", slugFr: "agadir", nameEn: "Agadir", nameFr: "Agadir",
      descriptionEn: "A modern coastal city with beautiful beaches, Agadir is Morocco's premier beach resort destination.",
      whyVisitEn: "Beautiful sandy beaches, modern resorts, excellent water sports, nearby Atlas Mountains excursions",
      bestPeriod: "Year-round (Apr-Oct for beach)",
      image: "/dest-agadir.jpg", isActive: true, order: 3,
    },
    {
      slugEn: "chefchaouen", slugFr: "chefchaouen", nameEn: "Chefchaouen", nameFr: "Chefchaouen",
      descriptionEn: "The Blue Pearl of Morocco, nestled in the Rif Mountains. Famous for its striking blue-washed streets.",
      whyVisitEn: "Photograph the iconic blue streets, hike in the Rif Mountains, shop for unique handicrafts",
      bestPeriod: "Apr-Jun and Sep-Nov",
      image: "/dest-bluecity.jpg", isActive: true, order: 4,
    },
    {
      slugEn: "erg-chebbi", slugFr: "erg-chebbi", nameEn: "Erg Chebbi", nameFr: "Erg Chebbi",
      descriptionEn: "The iconic golden sand dunes of the Sahara Desert near Merzouga. Experience camel treks and desert camping.",
      whyVisitEn: "Ride camels at sunset, sleep in desert camps, stargaze in the Sahara, experience Berber culture",
      bestPeriod: "Oct-Apr (avoid summer heat)",
      image: "/dest-erg-chebbi.jpg", isActive: true, order: 5,
    },
  ]);
  console.log("Destinations seeded");

  // Seed blog posts
  await db.insert(blogPosts).values([
    {
      slugEn: "best-time-visit-morocco", titleEn: "Best Time to Visit Morocco",
      excerptEn: "Planning your trip to Morocco? Learn about the ideal seasons for visiting different regions.",
      contentEn: "Morocco is a year-round destination, but the best time to visit depends on your itinerary. Spring (March to May) and autumn (September to November) offer the most pleasant temperatures across the country.",
      category: "Travel Tips", image: "/blog-morocco-time.jpg",
      isPublished: true, isFeatured: true,
    },
    {
      slugEn: "moroccan-cuisine-guide", titleEn: "Moroccan Cuisine: A Complete Guide",
      excerptEn: "From tagine to couscous, discover the rich flavors and culinary traditions of Moroccan food.",
      contentEn: "Moroccan cuisine is a delightful blend of Berber, Arabic, and Mediterranean influences. Signature dishes include tagine, couscous, pastilla, and harira. Don't miss the iconic mint tea.",
      category: "Food & Culture", image: "/blog-cuisine.jpg",
      isPublished: true, isFeatured: true,
    },
    {
      slugEn: "mice-destinations-morocco", titleEn: "Top MICE Destinations in Morocco",
      excerptEn: "Morocco has become a leading destination for corporate events and incentives.",
      contentEn: "Morocco offers an impressive array of venues for MICE events. Marrakech leads with luxury hotels and riads. Casablanca provides modern conference facilities. Agadir offers beachfront resorts.",
      category: "MICE", image: "/blog-mice.jpg",
      isPublished: true, isFeatured: true,
    },
  ]);
  console.log("Blog posts seeded");

  // Seed testimonials
  await db.insert(testimonials).values([
    { quote: "Suenos Travel organized an exceptional tour for our group. Every detail was perfectly handled.", author: "Sarah Mitchell", role: "Tour Director", company: "Wanderlust Tours UK", isActive: true, order: 1 },
    { quote: "Our MICE event in Marrakech exceeded all expectations. The venue selection and logistics were outstanding.", author: "Marco Rossi", role: "Event Manager", company: "Italia Congressi", isActive: true, order: 2 },
    { quote: "A reliable DMC partner with deep local knowledge. They consistently deliver unique experiences.", author: "Julia Bergmann", role: "Product Manager", company: "Nordic Travel Group", isActive: true, order: 3 },
  ]);
  console.log("Testimonials seeded");

  console.log("\nAll data seeded successfully!");
}

seed().catch(console.error);
