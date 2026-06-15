/* ================= PRODUCT DATA ================= */
function getDeliveryDate() {
  var now = new Date();
  now.setHours(0, 0, 0, 0);
  var start = new Date(now);
  start.setDate(now.getDate() + 5);
  var end = new Date(now);
  end.setDate(now.getDate() + 12);
  var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return months[start.getMonth()] + " " + start.getDate() + " - " + months[end.getMonth()] + " " + end.getDate();
}

const products = [
    {
        id: 1,
        name: "Wood Craft Wall Decor",
        category: "woodcraft",
        price: 1149,
        mrp: 1915,
        stock: 44,
        size: "12 x 8 inches",
        brand: "Ancient Artisans",
        delivery: getDeliveryDate(),
        description: "Handcrafted wooden wall decor made by skilled artisans using traditional techniques.",
        image: "/images/woodcraft.JPG"
    },
    {
        id: 2,
        name: "Brass Pooja Lamp",
        category: "pooja",
        price: 1299,
        mrp: 1899,
        stock: 20,
        size: "10 inches",
        brand: "Heritage Brass",
        delivery: getDeliveryDate(),
        description: "Traditional brass lamp ideal for daily pooja rituals and home decor.",
        image: "/images/poojacraft.jpg"
    },
    {
        id: 3,
        name: "Madhubani Painting",
        category: "madhubani",
        price: 2499,
        mrp: 3499,
        stock: 12,
        size: "18 x 24 inches",
        brand: "Bihar Folk Arts",
        delivery: getDeliveryDate(),
        description: "Authentic hand-painted Madhubani artwork representing the finest of Indian folk art.",
        image: "/images/madhurani paintings.jpg"
    },
    {
        id: 4,
        name: "Resin Earrings",
        category: "resin",
        price: 699,
        mrp: 999,
        stock: 50,
        size: "Medium",
        brand: "ResinCraft",
        delivery: getDeliveryDate(),
        description: "Stylish handmade resin earrings with unique designs.",
        image: "/images/resine.jpg"
    },
    {
        id: 5,
        name: "Decorative Candle",
        category: "candles",
        price: 499,
        mrp: 799,
        stock: 60,
        size: "Standard",
        brand: "Glow Art",
        delivery: getDeliveryDate(),
        description: "Aromatic decorative candle for home decor.",
        image: "/images/candle.jpg"
    },
    {
        id: 6,
        name: "Handmade Cushion",
        category: "cushion",
        price: 899,
        mrp: 1299,
        stock: 30,
        size: "16 x 16 inches",
        brand: "Soft Loom",
        delivery: getDeliveryDate(),
        description: "Comfortable handmade cushion with ethnic design.",
        image: "/images/handmadecushion.jpg"
    },
    {
        id: 7,
        name: "Wall Clock",
        category: "wall-clock",
        price: 1599,
        mrp: 2199,
        stock: 18,
        size: "12 inches",
        brand: "Time Heritage",
        delivery: getDeliveryDate(),
        description: "Vintage handmade wall clock with antique finish.",
        image: "/images/clock.jpg"
    },
    {
        id: 8,
        name: "Traditional Saree",
        category: "sarees",
        price: 1898,
        mrp: 2799,
        stock: 15,
        size: "Free Size",
        brand: "Ethnic Weaves",
        delivery: getDeliveryDate(),
        description: "Traditional handcrafted saree with intricate designs.",
        image: "/images/saree.jpg"
    },
    {
        id: 9,
        name: "Decorative Bottle",
        category: "bottle",
        price: 1000,
        mrp: 1499,
        stock: 22,
        size: "Medium",
        brand: "Ancient Decor",
        delivery: getDeliveryDate(),
        description: "Hand-painted decorative glass bottle with ancient designs.",
        image: "/images/bottle.jpg"
    },
    {
        id: 10,
        name: "Tealights Pack",
        category: "lights",
        price: 1099,
        mrp: 1599,
        stock: 40,
        size: "Pack of 10",
        brand: "Glow Home",
        delivery: getDeliveryDate(),
        description: "Decorative tealight candles for festivals and celebrations.",
        image: "/images/tealights.jpg"
    },
    {
        id: 11,
        name: "Wooden Box with Carvings",
        category: "woodcraft",
        price: 899,
        mrp: 1499,
        stock: 35,
        size: "8 x 8 x 5 inches",
        brand: "Wood Masters",
        delivery: getDeliveryDate(),
        description: "Intricately carved wooden storage box with traditional patterns.",
        image: "https://images.pexels.com/photos/30996822/pexels-photo-30996822.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 12,
        name: "Wooden Decorative Mask",
        category: "woodcraft",
        price: 1299,
        mrp: 1999,
        stock: 28,
        size: "10 x 12 inches",
        brand: "Ancient Artisans",
        delivery: getDeliveryDate(),
        description: "Traditional wooden mask with vibrant hand-painted designs.",
        image: "https://images.pexels.com/photos/34112721/pexels-photo-34112721.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 13,
        name: "Wooden Frame Set",
        category: "woodcraft",
        price: 1599,
        mrp: 2299,
        stock: 22,
        size: "Set of 3",
        brand: "Wood Heritage",
        delivery: getDeliveryDate(),
        description: "Beautiful set of wooden photo frames with traditional carvings.",
        image: "https://images.pexels.com/photos/34112728/pexels-photo-34112728.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 14,
        name: "Wooden Serving Tray",
        category: "woodcraft",
        price: 749,
        mrp: 1199,
        stock: 50,
        size: "14 x 10 inches",
        brand: "Craft King",
        delivery: getDeliveryDate(),
        description: "Handmade wooden serving tray with beautiful inlay work.",
        image: "https://images.pexels.com/photos/34186423/pexels-photo-34186423.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 15,
        name: "Baby Krishna Idol",
        category: "pooja",
        price: 799,
        mrp: 1299,
        stock: 32,
        size: "6 inches",
        brand: "Divine Arts",
        delivery: getDeliveryDate(),
        description: "Beautiful handcrafted baby Krishna idol made of brass and stone.",
        image: "/images/babykrishna.jpg"
    },
    {
        id: 16,
        name: "Krishna Idol",
        category: "pooja",
        price: 1499,
        mrp: 2199,
        stock: 25,
        size: "8 inches",
        brand: "Divine Arts",
        delivery: getDeliveryDate(),
        description: "Ornate Krishna idol with traditional carvings for pooja rooms.",
        image: "/images/poojacraft.jpg"
    },
    {
        id: 17,
        name: "Pooja Thali",
        category: "pooja",
        price: 649,
        mrp: 999,
        stock: 45,
        size: "12 inches",
        brand: "Heritage Brass",
        delivery: getDeliveryDate(),
        description: "Decorative brass pooja thali with intricate designs.",
        image: "/images/pooja-thali.jpg"
    },
    {
        id: 18,
        name: "Silver Pooja Thali",
        category: "pooja",
        price: 1899,
        mrp: 2799,
        stock: 18,
        size: "14 inches",
        brand: "Silver House",
        delivery: getDeliveryDate(),
        description: "Premium silver plated pooja thali with divine engravings.",
        image: "/images/silverpoojatali.jpg"
    },
    {
        id: 26,
        name: "Resin Necklace",
        category: "resin",
        price: 849,
        mrp: 1299,
        stock: 38,
        size: "Standard",
        brand: "ResinCraft",
        delivery: getDeliveryDate(),
        description: "Beautiful handmade resin necklace with colorful patterns.",
        image: "https://images.pexels.com/photos/28933799/pexels-photo-28933799.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 27,
        name: "Resin Bracelet",
        category: "resin",
        price: 599,
        mrp: 999,
        stock: 55,
        size: "One Size",
        brand: "ResinArt",
        delivery: getDeliveryDate(),
        description: "Trendy resin bracelet with modern artistic designs.",
        image: "https://images.pexels.com/photos/28933800/pexels-photo-28933800.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 28,
        name: "Resin Ring Collection",
        category: "resin",
        price: 499,
        mrp: 799,
        stock: 60,
        size: "Adjustable",
        brand: "ResinCraft",
        delivery: getDeliveryDate(),
        description: "Collection of stylish resin rings with artistic finishes.",
        image: "https://images.pexels.com/photos/28976815/pexels-photo-28976815.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 29,
        name: "Handmade Earrings - Floral",
        category: "handmade-earrings",
        price: 599,
        mrp: 999,
        stock: 45,
        size: "Medium",
        brand: "Artisan Crafts",
        delivery: getDeliveryDate(),
        description: "Beautiful handmade earrings with floral patterns.",
        image: "https://images.pexels.com/photos/16181033/pexels-photo-16181033.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 30,
        name: "Handmade Earrings - Beaded",
        category: "handmade-earrings",
        price: 649,
        mrp: 1099,
        stock: 40,
        size: "Medium",
        brand: "Bead Artistry",
        delivery: getDeliveryDate(),
        description: "Elegant beaded handmade earrings with traditional designs.",
        image: "https://images.pexels.com/photos/17408593/pexels-photo-17408593.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 31,
        name: "Handmade Earrings - Ethnic",
        category: "handmade-earrings",
        price: 699,
        mrp: 1199,
        stock: 35,
        size: "Medium",
        brand: "Ethnic Wear",
        delivery: getDeliveryDate(),
        description: "Trendy ethnic handmade earrings perfect for any occasion.",
        image: "https://images.pexels.com/photos/28207713/pexels-photo-28207713.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 32,
        name: "Handmade Earrings - Pearl",
        category: "handmade-earrings",
        price: 749,
        mrp: 1299,
        stock: 30,
        size: "Medium",
        brand: "Pearl Crafts",
        delivery: getDeliveryDate(),
        description: "Sophisticated pearl handmade earrings with vintage charm.",
        image: "https://images.pexels.com/photos/31970996/pexels-photo-31970996.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 33,
        name: "Handmade Earrings - Stone",
        category: "handmade-earrings",
        price: 799,
        mrp: 1399,
        stock: 28,
        size: "Medium",
        brand: "Stone Art",
        delivery: getDeliveryDate(),
        description: "Stunning stone handmade earrings with intricate carvings.",
        image: "https://images.pexels.com/photos/32828107/pexels-photo-32828107.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 34,
        name: "Madhubani Painting - Traditional",
        category: "madhubani",
        price: 2199,
        mrp: 3299,
        stock: 15,
        size: "18 x 24 inches",
        brand: "Bihar Folk Arts",
        delivery: getDeliveryDate(),
        description: "Traditional Madhubani painting with intricate patterns.",
        image: "https://images.pexels.com/photos/37607316/pexels-photo-37607316.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 35,
        name: "Madhubani Painting - Mythological",
        category: "madhubani",
        price: 2499,
        mrp: 3699,
        stock: 12,
        size: "20 x 24 inches",
        brand: "Bihar Folk Arts",
        delivery: getDeliveryDate(),
        description: "Exquisite Madhubani painting depicting mythological scenes.",
        image: "https://images.pexels.com/photos/30108529/pexels-photo-30108529.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 36,
        name: "Madhubani Painting - Peacock",
        category: "madhubani",
        price: 2299,
        mrp: 3499,
        stock: 14,
        size: "18 x 22 inches",
        brand: "Bihar Folk Arts",
        delivery: getDeliveryDate(),
        description: "Beautiful Madhubani painting featuring peacock motifs.",
        image: "https://images.pexels.com/photos/36817155/pexels-photo-36817155.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 37,
        name: "Madhubani Painting - Festival",
        category: "madhubani",
        price: 2399,
        mrp: 3599,
        stock: 16,
        size: "19 x 23 inches",
        brand: "Bihar Folk Arts",
        delivery: getDeliveryDate(),
        description: "Vibrant Madhubani painting celebrating festival themes.",
        image: "https://images.pexels.com/photos/33740572/pexels-photo-33740572.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 38,
        name: "Glass Painting - Landscape",
        category: "bottle",
        price: 1299,
        mrp: 1899,
        stock: 20,
        size: "12 x 16 inches",
        brand: "Glass Artistry",
        delivery: getDeliveryDate(),
        description: "Beautiful glass painting with landscape scenery.",
        image: "https://images.pexels.com/photos/34472836/pexels-photo-34472836.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 39,
        name: "Glass Painting - Floral",
        category: "bottle",
        price: 1399,
        mrp: 1999,
        stock: 18,
        size: "14 x 18 inches",
        brand: "Glass Artistry",
        delivery: getDeliveryDate(),
        description: "Elegant glass painting featuring floral designs.",
        image: "https://images.pexels.com/photos/37252645/pexels-photo-37252645.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 40,
        name: "Glass Painting - Abstract",
        category: "bottle",
        price: 1499,
        mrp: 2099,
        stock: 16,
        size: "16 x 20 inches",
        brand: "Glass Artistry",
        delivery: getDeliveryDate(),
        description: "Modern abstract glass painting with artistic flair.",
        image: "https://images.pexels.com/photos/32463423/pexels-photo-32463423.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 41,
        name: "Glass Painting - Traditional",
        category: "bottle",
        price: 1349,
        mrp: 1949,
        stock: 19,
        size: "13 x 17 inches",
        brand: "Glass Artistry",
        delivery: getDeliveryDate(),
        description: "Traditional glass painting with cultural motifs.",
        image: "https://images.pexels.com/photos/27673868/pexels-photo-27673868.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 42,
        name: "Glass Painting - Spiritual",
        category: "bottle",
        price: 1449,
        mrp: 2049,
        stock: 17,
        size: "15 x 19 inches",
        brand: "Glass Artistry",
        delivery: getDeliveryDate(),
        description: "Spiritual glass painting with divine imagery.",
        image: "https://images.pexels.com/photos/31197303/pexels-photo-31197303.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 43,
        name: "Wall Decor - Floral",
        category: "wall-decor",
        price: 899,
        mrp: 1499,
        stock: 25,
        size: "18 x 24 inches",
        brand: "Wall Art Studios",
        delivery: getDeliveryDate(),
        description: "Beautiful wall decor with floral patterns.",
        image: "/images/walldecore.jpg"
    },
    {
        id: 44,
        name: "Wall Decor - Traditional",
        category: "wall-decor",
        price: 999,
        mrp: 1599,
        stock: 22,
        size: "20 x 26 inches",
        brand: "Wall Art Studios",
        delivery: getDeliveryDate(),
        description: "Traditional wall decor with ethnic designs.",
        image: "/images/walldecore1.jpg"
    },
    {
        id: 45,
        name: "Wall Decor - Geometric",
        category: "wall-decor",
        price: 1099,
        mrp: 1699,
        stock: 20,
        size: "22 x 28 inches",
        brand: "Wall Art Studios",
        delivery: getDeliveryDate(),
        description: "Modern geometric wall decor with bold designs.",
        image: "/images/walldecore2.jpg"
    },
    {
        id: 46,
        name: "Wall Decor - Mandala",
        category: "wall-decor",
        price: 1199,
        mrp: 1799,
        stock: 18,
        size: "24 x 30 inches",
        brand: "Wall Art Studios",
        delivery: getDeliveryDate(),
        description: "Intricate mandala wall decor for spiritual spaces.",
        image: "/images/walldecore3.jpg"
    },
    {
        id: 47,
        name: "Wall Decor - Abstract",
        category: "wall-decor",
        price: 1299,
        mrp: 1899,
        stock: 16,
        size: "26 x 32 inches",
        brand: "Wall Art Studios",
        delivery: getDeliveryDate(),
        description: "Contemporary abstract wall decor for modern homes.",
        image: "/images/walldecore4.jpg"
    },
    {
        id: 48,
        name: "Decorative Lamp - Brass",
        category: "lamps",
        price: 1499,
        mrp: 2199,
        stock: 22,
        size: "10 inches",
        brand: "Lamp Crafts",
        delivery: getDeliveryDate(),
        description: "Elegant brass decorative lamp with traditional design.",
        image: "https://images.pexels.com/photos/15229662/pexels-photo-15229662.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 49,
        name: "Decorative Lamp - Wooden",
        category: "lamps",
        price: 1399,
        mrp: 2099,
        stock: 24,
        size: "12 inches",
        brand: "Lamp Crafts",
        delivery: getDeliveryDate(),
        description: "Beautiful wooden decorative lamp with ethnic craftsmanship.",
        image: "https://images.pexels.com/photos/17299918/pexels-photo-17299918.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 50,
        name: "Decorative Lamp - Ceramic",
        category: "lamps",
        price: 1599,
        mrp: 2299,
        stock: 20,
        size: "11 inches",
        brand: "Lamp Crafts",
        delivery: getDeliveryDate(),
        description: "Artistic ceramic decorative lamp with handpainted details.",
        image: "https://images.pexels.com/photos/26870522/pexels-photo-26870522.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 51,
        name: "Decorative Lamp - Glass",
        category: "lamps",
        price: 1699,
        mrp: 2399,
        stock: 18,
        size: "13 inches",
        brand: "Lamp Crafts",
        delivery: getDeliveryDate(),
        description: "Stunning glass decorative lamp with intricate patterns.",
        image: "https://images.pexels.com/photos/30094297/pexels-photo-30094297.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 52,
        name: "Decorative Lamp - Crystal",
        category: "lamps",
        price: 1799,
        mrp: 2499,
        stock: 16,
        size: "14 inches",
        brand: "Lamp Crafts",
        delivery: getDeliveryDate(),
        description: "Premium crystal decorative lamp with elegant finish.",
        image: "https://images.pexels.com/photos/30561628/pexels-photo-30561628.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 53,
        name: "Photo Frame - Wooden",
        category: "photo-frames",
        price: 549,
        mrp: 899,
        stock: 50,
        size: "8 x 10 inches",
        brand: "Frame House",
        delivery: getDeliveryDate(),
        description: "Classic wooden photo frame with natural finish.",
        image: "https://images.pexels.com/photos/17345426/pexels-photo-17345426.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 54,
        name: "Photo Frame - Metal",
        category: "photo-frames",
        price: 599,
        mrp: 999,
        stock: 45,
        size: "10 x 12 inches",
        brand: "Frame House",
        delivery: getDeliveryDate(),
        description: "Elegant metal photo frame with decorative design.",
        image: "https://images.pexels.com/photos/29985393/pexels-photo-29985393.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 55,
        name: "Photo Frame - Brass",
        category: "photo-frames",
        price: 649,
        mrp: 1099,
        stock: 40,
        size: "12 x 14 inches",
        brand: "Frame House",
        delivery: getDeliveryDate(),
        description: "Beautiful brass photo frame with antique appeal.",
        image: "https://images.pexels.com/photos/32559174/pexels-photo-32559174.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 56,
        name: "Photo Frame - Glass",
        category: "photo-frames",
        price: 699,
        mrp: 1199,
        stock: 38,
        size: "11 x 13 inches",
        brand: "Frame House",
        delivery: getDeliveryDate(),
        description: "Modern glass photo frame with sleek finish.",
        image: "https://images.pexels.com/photos/35930288/pexels-photo-35930288.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 57,
        name: "Photo Frame - Carved",
        category: "photo-frames",
        price: 749,
        mrp: 1299,
        stock: 35,
        size: "13 x 15 inches",
        brand: "Frame House",
        delivery: getDeliveryDate(),
        description: "Intricately carved photo frame with traditional artistry.",
        image: "https://images.pexels.com/photos/33152693/pexels-photo-33152693.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 58,
        name: "Wooden Elephant Statue",
        category: "woodcraft",
        price: 999,
        mrp: 1599,
        stock: 28,
        size: "10 x 8 x 6 inches",
        brand: "Wood Masters",
        delivery: getDeliveryDate(),
        description: "Handcarved wooden elephant statue symbolizing wisdom and strength.",
        image: "https://images.pexels.com/photos/36778613/pexels-photo-36778613.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 59,
        name: "Wooden Wall Clock",
        category: "woodcraft",
        price: 1299,
        mrp: 1999,
        stock: 20,
        size: "14 inches diameter",
        brand: "Wood Heritage",
        delivery: getDeliveryDate(),
        description: "Handcrafted wooden wall clock with intricate carvings and silent movement.",
        image: "https://images.pexels.com/photos/30996818/pexels-photo-30996818.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 60,
        name: "Wooden Jewelry Box",
        category: "woodcraft",
        price: 849,
        mrp: 1399,
        stock: 35,
        size: "8 x 6 x 4 inches",
        brand: "Craft King",
        delivery: getDeliveryDate(),
        description: "Beautiful wooden jewelry box with velvet lining and multiple compartments.",
        image: "https://images.pexels.com/photos/15392594/pexels-photo-15392594.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 61,
        name: "Wooden Toy Set",
        category: "woodcraft",
        price: 699,
        mrp: 1099,
        stock: 40,
        size: "Set of 5",
        brand: "Ancient Artisans",
        delivery: getDeliveryDate(),
        description: "Ecofriendly handmade wooden toy set with traditional designs.",
        image: "https://images.pexels.com/photos/36590068/pexels-photo-36590068.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 62,
        name: "Brass Bell",
        category: "pooja",
        price: 599,
        mrp: 999,
        stock: 38,
        size: "6 inches",
        brand: "Heritage Brass",
        delivery: getDeliveryDate(),
        description: "Traditional brass bell with deep resonant sound for pooja rituals.",
        image: "https://images.pexels.com/photos/17669464/pexels-photo-17669464.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 63,
        name: "Incense Holder",
        category: "pooja",
        price: 449,
        mrp: 749,
        stock: 50,
        size: "4 x 6 inches",
        brand: "Divine Arts",
        delivery: getDeliveryDate(),
        description: "Handcrafted brass incense holder with elegant floral patterns.",
        image: "https://images.pexels.com/photos/28627217/pexels-photo-28627217.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 64,
        name: "Copper Kalash",
        category: "pooja",
        price: 899,
        mrp: 1399,
        stock: 25,
        size: "8 inches",
        brand: "Silver House",
        delivery: getDeliveryDate(),
        description: "Traditional copper kalash with intricate engravings for sacred rituals.",
        image: "https://images.pexels.com/photos/30623344/pexels-photo-30623344.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 65,
        name: "Wall Decor - Tree of Life",
        category: "wall-decor",
        price: 1399,
        mrp: 1999,
        stock: 18,
        size: "24 x 30 inches",
        brand: "Wall Art Studios",
        delivery: getDeliveryDate(),
        description: "Stunning tree of life wall decor representing growth and connection.",
        image: "https://images.pexels.com/photos/15877975/pexels-photo-15877975.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 66,
        name: "Wall Decor - Warli Art",
        category: "wall-decor",
        price: 1099,
        mrp: 1699,
        stock: 22,
        size: "20 x 26 inches",
        brand: "Wall Art Studios",
        delivery: getDeliveryDate(),
        description: "Traditional Warli art wall decor showcasing tribal heritage.",
        image: "https://images.pexels.com/photos/19059817/pexels-photo-19059817.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 67,
        name: "Wall Decor - Peacock",
        category: "wall-decor",
        price: 1299,
        mrp: 1899,
        stock: 20,
        size: "22 x 28 inches",
        brand: "Wall Art Studios",
        delivery: getDeliveryDate(),
        description: "Elegant peacock wall decor with vibrant colors and intricate details.",
        image: "https://images.pexels.com/photos/19251484/pexels-photo-19251484.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 68,
        name: "Resin Pendant",
        category: "resin",
        price: 549,
        mrp: 899,
        stock: 48,
        size: "Small",
        brand: "ResinCraft",
        delivery: getDeliveryDate(),
        description: "Beautiful resin pendant with dried flower embedments.",
        image: "https://images.pexels.com/photos/29080968/pexels-photo-29080968.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 69,
        name: "Resin Keychain",
        category: "resin",
        price: 399,
        mrp: 699,
        stock: 60,
        size: "Standard",
        brand: "ResinArt",
        delivery: getDeliveryDate(),
        description: "Colorful resin keychain with unique artistic patterns.",
        image: "https://images.pexels.com/photos/33737462/pexels-photo-33737462.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 70,
        name: "Resin Cufflinks",
        category: "resin",
        price: 749,
        mrp: 1199,
        stock: 32,
        size: "One Size",
        brand: "ResinCraft",
        delivery: getDeliveryDate(),
        description: "Stylish resin cufflinks with modern abstract designs.",
        image: "https://images.pexels.com/photos/34523447/pexels-photo-34523447.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 71,
        name: "Resin Hairpin Set",
        category: "resin",
        price: 499,
        mrp: 799,
        stock: 45,
        size: "Set of 3",
        brand: "ResinArt",
        delivery: getDeliveryDate(),
        description: "Elegant resin hairpin set with natureinspired motifs.",
        image: "https://images.pexels.com/photos/32039109/pexels-photo-32039109.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 72,
        name: "Handmade Earrings - Tribal",
        category: "handmade-earrings",
        price: 649,
        mrp: 1099,
        stock: 35,
        size: "Medium",
        brand: "Tribal Crafts",
        delivery: getDeliveryDate(),
        description: "Bold tribal style handmade earrings with ethnic patterns.",
        image: "https://images.pexels.com/photos/16156877/pexels-photo-16156877.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 73,
        name: "Handmade Earrings - Jhumka",
        category: "handmade-earrings",
        price: 799,
        mrp: 1299,
        stock: 30,
        size: "Medium",
        brand: "Ethnic Wear",
        delivery: getDeliveryDate(),
        description: "Traditional jhumka earrings handcrafted with intricate detailing.",
        image: "https://images.pexels.com/photos/31605846/pexels-photo-31605846.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 74,
        name: "Handmade Earrings - Gold Plated",
        category: "handmade-earrings",
        price: 899,
        mrp: 1499,
        stock: 25,
        size: "Medium",
        brand: "Artisan Crafts",
        delivery: getDeliveryDate(),
        description: "Elegant goldplated handmade earrings with contemporary design.",
        image: "https://images.pexels.com/photos/32989030/pexels-photo-32989030.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 75,
        name: "Madhubani Painting - Elephant",
        category: "madhubani",
        price: 2599,
        mrp: 3799,
        stock: 12,
        size: "20 x 24 inches",
        brand: "Bihar Folk Arts",
        delivery: getDeliveryDate(),
        description: "Vibrant Madhubani painting featuring adorned elephants.",
        image: "https://images.pexels.com/photos/37223288/pexels-photo-37223288.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 76,
        name: "Madhubani Painting - Fish",
        category: "madhubani",
        price: 2199,
        mrp: 3299,
        stock: 14,
        size: "18 x 22 inches",
        brand: "Bihar Folk Arts",
        delivery: getDeliveryDate(),
        description: "Traditional Madhubani fish painting symbolizing prosperity.",
        image: "https://images.pexels.com/photos/16599519/pexels-photo-16599519.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 77,
        name: "Madhubani Painting - Wedding",
        category: "madhubani",
        price: 2799,
        mrp: 3999,
        stock: 10,
        size: "22 x 28 inches",
        brand: "Bihar Folk Arts",
        delivery: getDeliveryDate(),
        description: "Exquisite Madhubani wedding scene painting with rich details.",
        image: "https://images.pexels.com/photos/20220747/pexels-photo-20220747.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 78,
        name: "Glass Painting - Nature",
        category: "bottle",
        price: 1399,
        mrp: 1999,
        stock: 18,
        size: "14 x 18 inches",
        brand: "Glass Artistry",
        delivery: getDeliveryDate(),
        description: "Serene glass painting depicting beautiful nature scenery.",
        image: "https://images.pexels.com/photos/35930058/pexels-photo-35930058.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 79,
        name: "Glass Painting - Mandala",
        category: "bottle",
        price: 1499,
        mrp: 2099,
        stock: 16,
        size: "16 x 20 inches",
        brand: "Glass Artistry",
        delivery: getDeliveryDate(),
        description: "Intricate mandala glass painting with meditative patterns.",
        image: "https://images.pexels.com/photos/37745790/pexels-photo-37745790.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 80,
        name: "Decorative Lamp - Paper",
        category: "lamps",
        price: 999,
        mrp: 1599,
        stock: 28,
        size: "10 inches",
        brand: "Lamp Crafts",
        delivery: getDeliveryDate(),
        description: "Elegant paper decorative lamp with subtle warm glow.",
        image: "https://images.pexels.com/photos/32811204/pexels-photo-32811204.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 81,
        name: "Decorative Lamp - Fabric",
        category: "lamps",
        price: 1199,
        mrp: 1799,
        stock: 24,
        size: "12 inches",
        brand: "Lamp Crafts",
        delivery: getDeliveryDate(),
        description: "Handcrafted fabric decorative lamp with embroidered details.",
        image: "https://images.pexels.com/photos/32824756/pexels-photo-32824756.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 82,
        name: "Decorative Lamp - Stone",
        category: "lamps",
        price: 1899,
        mrp: 2699,
        stock: 15,
        size: "14 inches",
        brand: "Lamp Crafts",
        delivery: getDeliveryDate(),
        description: "Premium stone decorative lamp with natural earthy finish.",
        image: "https://images.pexels.com/photos/33792074/pexels-photo-33792074.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 83,
        name: "Photo Frame - Bamboo",
        category: "photo-frames",
        price: 499,
        mrp: 799,
        stock: 55,
        size: "8 x 10 inches",
        brand: "Frame House",
        delivery: getDeliveryDate(),
        description: "Ecofriendly bamboo photo frame with natural texture.",
        image: "https://images.pexels.com/photos/34363886/pexels-photo-34363886.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 84,
        name: "Photo Frame - Resin",
        category: "photo-frames",
        price: 649,
        mrp: 1099,
        stock: 42,
        size: "10 x 12 inches",
        brand: "Frame House",
        delivery: getDeliveryDate(),
        description: "Modern resin photo frame with artistic marbled finish.",
        image: "https://images.pexels.com/photos/34767318/pexels-photo-34767318.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 85,
        name: "Photo Frame - Vintage",
        category: "photo-frames",
        price: 799,
        mrp: 1299,
        stock: 32,
        size: "12 x 14 inches",
        brand: "Frame House",
        delivery: getDeliveryDate(),
        description: "Vintagestyle photo frame with antique gold finish.",
        image: "https://images.pexels.com/photos/37192120/pexels-photo-37192120.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 86,
        name: "Scented Candle - Lavender",
        category: "candles",
        price: 399,
        mrp: 649,
        stock: 55,
        size: "6 oz",
        brand: "Glow Art",
        delivery: getDeliveryDate(),
        description: "Calming lavender scented candle for relaxation and aromatherapy.",
        image: "https://images.pexels.com/photos/15364823/pexels-photo-15364823.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 87,
        name: "Scented Candle - Rose",
        category: "candles",
        price: 449,
        mrp: 699,
        stock: 50,
        size: "6 oz",
        brand: "Glow Art",
        delivery: getDeliveryDate(),
        description: "Romantic rose scented candle with delightful floral fragrance.",
        image: "https://images.pexels.com/photos/16775341/pexels-photo-16775341.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 88,
        name: "Soy Candle - Vanilla",
        category: "candles",
        price: 549,
        mrp: 849,
        stock: 40,
        size: "8 oz",
        brand: "Glow Art",
        delivery: getDeliveryDate(),
        description: "Natural soy candle with warm vanilla bean fragrance.",
        image: "https://images.pexels.com/photos/17590139/pexels-photo-17590139.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 89,
        name: "Floating Candles Set",
        category: "candles",
        price: 299,
        mrp: 499,
        stock: 70,
        size: "Set of 12",
        brand: "Glow Home",
        delivery: getDeliveryDate(),
        description: "Set of colorful floating candles perfect for centerpieces.",
        image: "https://images.pexels.com/photos/18325566/pexels-photo-18325566.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 90,
        name: "Pillar Candle - Red",
        category: "candles",
        price: 599,
        mrp: 899,
        stock: 35,
        size: "4 x 6 inches",
        brand: "Glow Art",
        delivery: getDeliveryDate(),
        description: "Elegant red pillar candle for festive celebrations.",
        image: "https://images.pexels.com/photos/19536404/pexels-photo-19536404.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 91,
        name: "Tea Light Candle Set",
        category: "candles",
        price: 349,
        mrp: 549,
        stock: 65,
        size: "Pack of 24",
        brand: "Glow Home",
        delivery: getDeliveryDate(),
        description: "Bulk tea light candles set for events and decorations.",
        image: "https://images.pexels.com/photos/29789480/pexels-photo-29789480.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 92,
        name: "Aromatherapy Candle",
        category: "candles",
        price: 699,
        mrp: 1099,
        stock: 30,
        size: "8 oz",
        brand: "Glow Art",
        delivery: getDeliveryDate(),
        description: "Therapeutic aromatherapy candle with essential oils blend.",
        image: "https://images.pexels.com/photos/35133653/pexels-photo-35133653.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 93,
        name: "Embroidered Cushion",
        category: "cushion",
        price: 699,
        mrp: 1099,
        stock: 35,
        size: "18 x 18 inches",
        brand: "Soft Loom",
        delivery: getDeliveryDate(),
        description: "Handembroidered cushion with vibrant traditional patterns.",
        image: "https://images.pexels.com/photos/22484957/pexels-photo-22484957.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 94,
        name: "Silk Cushion Cover",
        category: "cushion",
        price: 549,
        mrp: 899,
        stock: 40,
        size: "16 x 16 inches",
        brand: "Soft Loom",
        delivery: getDeliveryDate(),
        description: "Luxurious silk cushion cover with smooth elegant finish.",
        image: "https://images.pexels.com/photos/30280226/pexels-photo-30280226.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 95,
        name: "Block Print Cushion",
        category: "cushion",
        price: 649,
        mrp: 999,
        stock: 38,
        size: "18 x 18 inches",
        brand: "Soft Loom",
        delivery: getDeliveryDate(),
        description: "Hand block printed cushion with traditional Indian motifs.",
        image: "https://images.pexels.com/photos/30554293/pexels-photo-30554293.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 96,
        name: "Mirror Work Cushion",
        category: "cushion",
        price: 799,
        mrp: 1299,
        stock: 28,
        size: "18 x 18 inches",
        brand: "Soft Loom",
        delivery: getDeliveryDate(),
        description: "Beautiful mirror work cushion with Rajasthani craft style.",
        image: "https://images.pexels.com/photos/35382791/pexels-photo-35382791.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 97,
        name: "Wool Cushion",
        category: "cushion",
        price: 899,
        mrp: 1399,
        stock: 25,
        size: "18 x 18 inches",
        brand: "Soft Loom",
        delivery: getDeliveryDate(),
        description: "Warm wool cushion with handwoven textures for cozy spaces.",
        image: "https://images.pexels.com/photos/37023123/pexels-photo-37023123.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 98,
        name: "Cotton Cushion",
        category: "cushion",
        price: 499,
        mrp: 799,
        stock: 50,
        size: "16 x 16 inches",
        brand: "Soft Loom",
        delivery: getDeliveryDate(),
        description: "Breathable cotton cushion with minimalist contemporary design.",
        image: "https://images.pexels.com/photos/37023127/pexels-photo-37023127.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 99,
        name: "Tie-Dye Cushion",
        category: "cushion",
        price: 599,
        mrp: 949,
        stock: 42,
        size: "18 x 18 inches",
        brand: "Soft Loom",
        delivery: getDeliveryDate(),
        description: "Vibrant tiedye cushion with unique colorful patterns.",
        image: "https://images.pexels.com/photos/37023131/pexels-photo-37023131.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 100,
        name: "Banarasi Silk Saree",
        category: "sarees",
        price: 2999,
        mrp: 4499,
        stock: 12,
        size: "6.3 meters",
        brand: "Ethnic Weaves",
        delivery: getDeliveryDate(),
        description: "Authentic Banarasi silk saree with intricate gold zari work.",
        image: "https://images.pexels.com/photos/30722459/pexels-photo-30722459.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 101,
        name: "Cotton Handloom Saree",
        category: "sarees",
        price: 1599,
        mrp: 2499,
        stock: 20,
        size: "6 meters",
        brand: "Ethnic Weaves",
        delivery: getDeliveryDate(),
        description: "Lightweight cotton handloom saree with traditional patterns.",
        image: "https://images.pexels.com/photos/35962177/pexels-photo-35962177.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 102,
        name: "Kanjivaram Silk Saree",
        category: "sarees",
        price: 3999,
        mrp: 5999,
        stock: 8,
        size: "6.5 meters",
        brand: "Ethnic Weaves",
        delivery: getDeliveryDate(),
        description: "Premium Kanjivaram silk saree with rich contrast borders.",
        image: "https://images.pexels.com/photos/36516572/pexels-photo-36516572.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 103,
        name: "Chanderi Silk Saree",
        category: "sarees",
        price: 2499,
        mrp: 3799,
        stock: 15,
        size: "6.3 meters",
        brand: "Ethnic Weaves",
        delivery: getDeliveryDate(),
        description: "Elegant Chanderi silk saree with subtle golden motifs.",
        image: "https://images.pexels.com/photos/18359538/pexels-photo-18359538.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 104,
        name: "Linen Saree",
        category: "sarees",
        price: 1899,
        mrp: 2899,
        stock: 18,
        size: "6 meters",
        brand: "Ethnic Weaves",
        delivery: getDeliveryDate(),
        description: "Comfortable linen saree perfect for casual and office wear.",
        image: "https://images.pexels.com/photos/18359545/pexels-photo-18359545.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 105,
        name: "Tussar Silk Saree",
        category: "sarees",
        price: 2199,
        mrp: 3399,
        stock: 14,
        size: "6.3 meters",
        brand: "Ethnic Weaves",
        delivery: getDeliveryDate(),
        description: "Rich Tussar silk saree with natural golden texture.",
        image: "https://images.pexels.com/photos/31868560/pexels-photo-31868560.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 106,
        name: "Organza Saree",
        category: "sarees",
        price: 2799,
        mrp: 4199,
        stock: 10,
        size: "6 meters",
        brand: "Ethnic Weaves",
        delivery: getDeliveryDate(),
        description: "Sheer organza saree with delicate embroidered floral patterns.",
        image: "https://images.pexels.com/photos/34634858/pexels-photo-34634858.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 107,
        name: "String Lights",
        category: "lights",
        price: 599,
        mrp: 999,
        stock: 45,
        size: "10 meters",
        brand: "Glow Home",
        delivery: getDeliveryDate(),
        description: "Warm white string lights for festive home decoration.",
        image: "https://images.pexels.com/photos/15589677/pexels-photo-15589677.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 108,
        name: "LED Candle Set",
        category: "lights",
        price: 799,
        mrp: 1299,
        stock: 35,
        size: "Set of 5",
        brand: "Glow Home",
        delivery: getDeliveryDate(),
        description: "Flameless LED candle set with remote control.",
        image: "https://images.pexels.com/photos/17241518/pexels-photo-17241518.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 109,
        name: "Paper Lantern Set",
        category: "lights",
        price: 449,
        mrp: 749,
        stock: 50,
        size: "Set of 6",
        brand: "Glow Home",
        delivery: getDeliveryDate(),
        description: "Colorful paper lantern set for parties and celebrations.",
        image: "https://images.pexels.com/photos/17989059/pexels-photo-17989059.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 110,
        name: "Fairy String Lights",
        category: "lights",
        price: 349,
        mrp: 599,
        stock: 60,
        size: "5 meters",
        brand: "Glow Home",
        delivery: getDeliveryDate(),
        description: "Twinkling fairy lights with copper wire for magical ambiance.",
        image: "https://images.pexels.com/photos/28766439/pexels-photo-28766439.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 111,
        name: "Night Lamp",
        category: "lights",
        price: 899,
        mrp: 1399,
        stock: 28,
        size: "6 inches",
        brand: "Glow Home",
        delivery: getDeliveryDate(),
        description: "Soft glow night lamp with dimmable feature and modern design.",
        image: "https://images.pexels.com/photos/30198271/pexels-photo-30198271.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 112,
        name: "Diya Set",
        category: "lights",
        price: 499,
        mrp: 799,
        stock: 55,
        size: "Set of 10",
        brand: "Glow Home",
        delivery: getDeliveryDate(),
        description: "Traditional clay diya set for festivals and prayer rituals.",
        image: "https://images.pexels.com/photos/30314250/pexels-photo-30314250.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 113,
        name: "Himalayan Salt Lamp",
        category: "lights",
        price: 1299,
        mrp: 1899,
        stock: 22,
        size: "5 x 7 inches",
        brand: "Glow Home",
        delivery: getDeliveryDate(),
        description: "Natural Himalayan salt lamp with warm amber glow.",
        image: "https://images.pexels.com/photos/33668125/pexels-photo-33668125.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
];


/* ================= RENDER PRODUCTS ================= */
const grid = document.getElementById("productGrid");

function renderProducts(list) {
    if (!grid) return;
    
    grid.innerHTML = "";
    list.forEach(p => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <a href="product.html?id=${p.id}">
                <img src="${p.image}" alt="${p.name}">
            </a>
            <div class="card-body">
                <h4>${p.name}</h4>
                <p class="price">₹${p.price}</p>
                <button class="add-cart" onclick="addToCart(${p.id}, event)">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

/* ================= FILTER PRODUCTS ================= */
function filterProducts(category) {
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    renderProducts(filtered);
}

/* ================= CART MANAGEMENT ================= */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(productId, event) {
    event.preventDefault();
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert(product.name + " added to cart!");
    }
}

/* ================= HERO BANNER SLIDER ================= */
document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("heroSlider");
    if (!slider) return;
    
    const slides = document.querySelectorAll(".hero-slide");
    let currentIndex = 0;
    const totalSlides = slides.length;
    const slideInterval = 4000;
    let autoSlide;

    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    window.moveSlide = function(direction) {
        currentIndex += direction;
        if (currentIndex < 0) currentIndex = totalSlides - 1;
        if (currentIndex >= totalSlides) currentIndex = 0;
        updateSlider();
        resetAutoSlide();
    };

    function startAutoSlide() {
        autoSlide = setInterval(() => {
            currentIndex++;
            if (currentIndex >= totalSlides) currentIndex = 0;
            updateSlider();
        }, slideInterval);
    }

    function resetAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    updateSlider();
    startAutoSlide();

    // Load products on home page
    renderProducts(products);
});
