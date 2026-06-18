import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize the GoogleGenAI SDK with user's key securely
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
let ai: GoogleGenAI | null = null;

if (GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Secure Gemini API initialized successfully via WoodCraft server.");
  } catch (e) {
    console.error("Failed to initialize Google GenAI SDK:", e);
  }
} else {
  console.warn("GEMINI_API_KEY is missing. AI Chatbot assistant will operate in high-quality fallback simulation mode.");
}

// Database JSON File Persistence Path
const DB_PATH = path.join(process.cwd(), "server_db.json");

// Default initial database content
const DEFAULT_PRODUCTS = [
  {
    id: "prod-1",
    name: "Royal Jodhpur Teak Wood Double Bed",
    category: "Furniture",
    subCategory: "Wooden Beds",
    woodType: "Teak (Sagan)",
    price: 64999,
    originalPrice: 84999,
    rating: 4.9,
    reviewsCount: 38,
    sellerId: "sell-1",
    sellerName: "Marwar Timber Crafts",
    images: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&auto=format&fit=crop&q=80", "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&auto=format&fit=crop&q=80"],
    stock: 5,
    description: "Handcarved using A-grade Jodhpur Sagwan (Teak Wood) matured over 40 years. Highly durable natural honey-oil finish. High-headboard with classic floral filigree detailing. Resists wood-bores and moisture effortlessly.",
    dimensions: "78 W x 72 L x 48 H inches",
    variants: ["Queen Size (Natural finish)", "King Size (Dark Walnut finish)", "King Size (Honey-Gold finish)"],
    features: ["40+ Year Matured Teak Wood", "Zero Voc Pure Organic Oil Finish", "Interlocking Mortise and Tenon Joints", "Life-time termite protection warranty"],
    arModelUrl: "wood_bed_360",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "prod-2",
    name: "Classic Sheesham Imperial 6-Seater Sofa Set",
    category: "Furniture",
    subCategory: "Sofa Sets",
    woodType: "Rosewood (Sheesham)",
    price: 52999,
    originalPrice: 69999,
    rating: 4.8,
    reviewsCount: 24,
    sellerId: "sell-2",
    sellerName: "Dharwad Woodworks",
    images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80", "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600&auto=format&fit=crop&q=80"],
    stock: 3,
    description: "Timeless imperial curved arms crafted from premium Dharwad Shisham Wood. Rich walnut polish revealing deep contrast wavy grain structures. Outfitted with high-density foam upholstered in linen gray.",
    dimensions: "Sofa Core: 82 W x 32 D x 34 H inches",
    variants: ["3+2+1 Configuration (Standard Gray)", "3+2+1 Configuration (Emerald Velvet)"],
    features: ["Premium Dark Heartwood Sheesham", "Resistant to warping and impact", "Reinforced with inner iron braces", "Ergonomically reclined back"],
    arModelUrl: "sofa_set_3d"
  },
  {
    id: "prod-3",
    name: "Saharanpur Handcarved Sandalwood Temple",
    category: "Decor",
    subCategory: "Wooden Temples",
    woodType: "Sandalwood",
    price: 34999,
    originalPrice: 42999,
    rating: 5.0,
    reviewsCount: 15,
    sellerId: "sell-1",
    sellerName: "Marwar Timber Crafts",
    images: ["https://images.unsplash.com/photo-1609137144813-90d5fe6facff?w=600&auto=format&fit=crop&q=80", "https://images.unsplash.com/photo-1615876234886-fd9a39faa97f?w=600&auto=format&fit=crop&q=80"],
    stock: 2,
    description: "Extremely exquisite masterpiece. Carved by master Saharanpur woodcarvers from sacred and aromatic Sandalwood block. Features detailed Gopuram crown, drawer boxes, pullout tray, and intricate side pillars.",
    dimensions: "18 W x 14 D x 30 H inches",
    variants: ["Medium Polish (Mild Aroma)", "Traditional Unpolished (Intense Aroma)"],
    features: ["Authentic Sandalwood Timber", "Fully Handcrafted – takes 3 weeks per temple", "Built-in incense tray & bell hooks", "Aromatic core lasts decades"],
    arModelUrl: "temple_ar"
  },
  {
    id: "prod-4",
    name: "Architectural Sagar Teak Main Door",
    category: "Construction Wood",
    subCategory: "Wooden Doors (Dharwajas)",
    woodType: "Teak (Sagan)",
    price: 28499,
    originalPrice: 35000,
    rating: 4.7,
    reviewsCount: 12,
    sellerId: "sell-3",
    sellerName: "Kerala Door Artisans",
    images: ["https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=600&auto=format&fit=crop&q=80"],
    stock: 8,
    description: "Solid 35mm thick main entrance door block with geometric wooden relief carvings. Sagwan Core harvested from Kerala estates. Pre-treated against moist rot and coastal termites.",
    dimensions: "3\"3 x 7\"0 Feet Standard / Custom cutting",
    variants: ["Standard Size (Unpolished Raw)", "Standard Size (Finished Satin Teak)"],
    features: ["35mm Solid Teak Thickness", "Tongue-groove moisture barrier panels", "Heavy core deadens outside noise", "Pre-chiseled lock cavity"],
    arModelUrl: "door_3d"
  },
  {
    id: "prod-5",
    name: "Luxury Rosewood Round Dining Table (4 Chairs)",
    category: "Furniture",
    subCategory: "Dining Tables",
    woodType: "Rosewood (Sheesham)",
    price: 45999,
    originalPrice: 59999,
    rating: 4.9,
    reviewsCount: 19,
    sellerId: "sell-2",
    sellerName: "Dharwad Woodworks",
    images: ["https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=600&auto=format&fit=crop&q=80"],
    stock: 4,
    description: "Refined radial grain dining table styled with sleek brass ring inlay. Features heavy central support pillar with four premium cushioned chairs. Glossy, scratch-resistant surface finish.",
    dimensions: "Table Diameter 48 inches (Height 29 inches)",
    variants: ["4-Seater (Honey Rosewood)", "4-Seater (Charcoal Espresso)"],
    features: ["Solid Sheesham Heartwood Blocktop", "Inlay brass bands (un-tarnishable)", "Double reinforced structural joints", "Waterproof spill protection coating"],
    arModelUrl: "dining_round_3d"
  },
  {
    id: "prod-6",
    name: "Deodar Pine Handcarved Lattice partition screen",
    category: "Construction Wood",
    subCategory: "Wooden Partitions",
    woodType: "Pine (Deodar)",
    price: 14500,
    originalPrice: 19999,
    rating: 4.6,
    reviewsCount: 10,
    sellerId: "sell-3",
    sellerName: "Kerala Door Artisans",
    images: ["https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80"],
    stock: 12,
    description: "4-panel foldable partitions constructed of fragrant Himalayan Deodar wood. Traditional Jaali pattern work allows soft light transmission while maintaining sectioned privacy.",
    dimensions: "4 Panels, 72 H x 80 Total Width inches",
    variants: ["4 Panel Natural Bleached Whitewood", "4 Panel Warm Coffee Stain"],
    features: ["Organic Deodar Alpine Pine", "Antibacterial sap content keeps pests away", "Double-directional rustproof solid hinges", "Folds flat to 4.5 inch width"]
  }
];

const DEFAULT_AUCTIONS = [
  {
    id: "auc-1",
    productId: "prod-3",
    productName: "Saharanpur Handcarved Sandalwood Temple",
    image: "https://images.unsplash.com/photo-1609137144813-90d5fe6facff?w=600&auto=format&fit=crop&q=80",
    woodType: "Sandalwood",
    currentBid: 37500,
    minPrice: 32000,
    endsAt: new Date(Date.now() + 1000 * 60 * 60 * 48).toISOString(), // 2 days from now
    highestBidder: "Ramesh Sharma (Kolkata)",
    bidsCount: 8
  },
  {
    id: "auc-2",
    productId: "prod-1",
    productName: "Collector Antique Teak Carved Coffee Table",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600&auto=format&fit=crop&q=80",
    woodType: "Teak (Sagan)",
    currentBid: 18000,
    minPrice: 15000,
    endsAt: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(), // 1 day from now
    highestBidder: "Ananya Iyer (Bangalore)",
    bidsCount: 4
  }
];

const DEFAULT_SELLERS = [
  {
    id: "sell-1",
    storeName: "Marwar Timber Crafts",
    ownerName: "Harshvardhan Rathore",
    logo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&auto=format&fit=crop&q=80",
    phone: "9876543210",
    email: "rathore@marwartimber.in",
    kycStatus: "Approved",
    kycDocs: {
      panCard: "AABCRXXXXM",
      gstin: "08AABCRXXXXM1ZP",
      hasFile: true
    },
    rating: 4.9,
    reviewsCount: 154,
    address: "Timber Market Yard, Sector 4, Jodhpur, Rajasthan",
    balance: 145000
  },
  {
    id: "sell-2",
    storeName: "Dharwad Woodworks",
    ownerName: "Manoj Deshpande",
    logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&auto=format&fit=crop&q=80",
    phone: "9123456789",
    email: "manoj@dharwadwood.co.in",
    kycStatus: "Approved",
    kycDocs: {
      panCard: "BBXPDXXXXK",
      gstin: "29BBXPDXXXXK1ZX",
      hasFile: true
    },
    rating: 4.8,
    reviewsCount: 92,
    address: "Indira Industrial Estate, Hubli-Dharwad, Karnataka",
    balance: 85200
  },
  {
    id: "sell-3",
    storeName: "Kerala Door Artisans",
    ownerName: "Chandra Shekharan",
    logo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=1200&auto=format&fit=crop&q=80",
    phone: "8899887766",
    email: "shekharan@keraladoor.co",
    kycStatus: "Pending",
    kycDocs: {
      panCard: "CCKDSXXXXZ",
      gstin: "32CCKDSXXXXZ2ZA",
      hasFile: true
    },
    rating: 4.6,
    reviewsCount: 22,
    address: "Perumbavoor Timber Craft Zone, Ernakulam, Kerala",
    balance: 24700
  }
];

const DEFAULT_COUPONS = [
  {
    code: "FESTIVEWOOD10",
    discountType: "Percentage",
    value: 10,
    minOrder: 15000,
    expiry: "2026-12-31",
    description: "Get 10% off on premium furniture of order values above ₹15,000"
  },
  {
    code: "SAGWAN5000",
    discountType: "Fixed",
    value: 5000,
    minOrder: 45000,
    expiry: "2026-11-30",
    description: "Flat ₹5,000 discount on super high-grade Teak/Shisham orders above ₹45,000"
  },
  {
    code: "WELCOMEWOOD",
    discountType: "Percentage",
    value: 5,
    minOrder: 5000,
    expiry: "2026-12-31",
    description: "Enjoy 5% discount on your initial wood crafted order entry"
  }
];

const DEFAULT_REVIEWS = [
  {
    id: "rev-1",
    productId: "prod-1",
    customerName: "Karan Johar (Delh)",
    rating: 5,
    comment: "This Jodhpur Teak double bed is absolutely stunning and heavy. It has a real royal luster and the natural wood aroma is relaxing.",
    date: "2026-05-15",
    verified: true
  },
  {
    id: "rev-2",
    productId: "prod-2",
    customerName: "Sneha Reddy (Hyderabad)",
    rating: 4,
    comment: "Excellent Sheesham wood finish and solid structure. The gray upholstery feels high density and support matches five-star lounges.",
    date: "2026-05-28",
    verified: true
  },
  {
    id: "rev-3",
    productId: "prod-3",
    customerName: "Aravind Swamy (Chennai)",
    rating: 5,
    comment: "Pure divine craft! The sandalwood temple smells heavenly. The carving is extremely fine - there are minor elements carved details you only see up close.",
    date: "2026-06-10",
    verified: true
  }
];

const DEFAULT_ORDERS = [
  {
    id: "ORD-98314",
    customerId: "cust-1",
    customerName: "Aman Gupta",
    products: [
      {
        productId: "prod-3",
        productName: "Saharanpur Handcarved Sandalwood Temple",
        price: 34999,
        quantity: 1,
        variant: "Traditional Unpolished"
      }
    ],
    totalAmount: 34999,
    paymentMethod: "UPI (PhonePe)",
    paymentStatus: "Paid",
    shippingAddress: "Bunglow No. 12, Park Street Extension, Mumbai, Maharashtra - 400001",
    shippingStatus: "Shipped",
    date: "2026-06-14T10:15:00.000Z",
    invoiceUrl: "INV-98314.pdf"
  },
  {
    id: "ORD-92145",
    customerId: "cust-1",
    customerName: "Aman Gupta",
    products: [
      {
        productId: "prod-6",
        productName: "Deodar Pine Handcarved Lattice partition screen",
        price: 14500,
        quantity: 1,
        variant: "4 Panel Warm Coffee Stain"
      }
    ],
    totalAmount: 14500,
    paymentMethod: "Credit Card (HDFC)",
    paymentStatus: "Paid",
    shippingAddress: "Bunglow No. 12, Park Street Extension, Mumbai, Maharashtra - 400001",
    shippingStatus: "Delivered",
    date: "2026-05-20T14:30:00.000Z",
    invoiceUrl: "INV-92145.pdf"
  }
];

const DEFAULT_CUSTOM_REQUESTS = [
  {
    id: "cust-req-1",
    customerName: "Vikram Malhotra",
    customerEmail: "vikram@malhotragroup.in",
    customerPhone: "9812345678",
    woodType: "Rosewood (Sheesham)",
    dimensions: "9 feet length, 3 feet width, 30 inches tall custom study desk",
    description: "Multi-drawer study table with customized bronze handle channels and heavy base wire grommets. Require protective natural dark lacquer finish.",
    budget: 65000,
    status: "Quoted",
    quoteAmount: 58000,
    sellerNote: "We can deliver Shisham table fully polished and carved with 3 spacious drawer sliders in 15 working days. Shipping included."
  }
];

// Load Database
const initDB = () => {
  if (!fs.existsSync(DB_PATH)) {
    const data = {
      products: DEFAULT_PRODUCTS,
      auctions: DEFAULT_AUCTIONS,
      sellers: DEFAULT_SELLERS,
      coupons: DEFAULT_COUPONS,
      reviews: DEFAULT_REVIEWS,
      orders: DEFAULT_ORDERS,
      customRequests: DEFAULT_CUSTOM_REQUESTS,
      messages: [] as any[]
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
    return data;
  } else {
    try {
      const text = fs.readFileSync(DB_PATH, "utf8");
      return JSON.parse(text);
    } catch (e) {
      console.error("Error reading database file, resetting:", e);
      const data = {
        products: DEFAULT_PRODUCTS,
        auctions: DEFAULT_AUCTIONS,
        sellers: DEFAULT_SELLERS,
        coupons: DEFAULT_COUPONS,
        reviews: DEFAULT_REVIEWS,
        orders: DEFAULT_ORDERS,
        customRequests: DEFAULT_CUSTOM_REQUESTS,
        messages: [] as any[]
      };
      fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
      return data;
    }
  }
};

const saveDB = (data: any) => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (e) {
    console.error("CRITICAL: Failed to write to database file", e);
  }
};

// Seed/Load database at startup
let db = initDB();

// API Endpoints

// 1. Get entire marketplace state
app.get("/api/db", (req, res) => {
  res.json(db);
});

// 2. Add dynamic product to local DB
app.post("/api/products", (req, res) => {
  const newProduct = req.body;
  if (!newProduct.id) {
    newProduct.id = "prod-" + Math.random().toString(36).substr(2, 9);
  }
  db.products.unshift(newProduct);
  saveDB(db);
  res.json({ success: true, product: newProduct });
});

// 2b. Edit dynamic product
app.put("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const updatedProduct = req.body;
  const index = db.products.findIndex((p: any) => p.id === id);
  if (index !== -1) {
    db.products[index] = { ...db.products[index], ...updatedProduct };
    saveDB(db);
    res.json({ success: true, product: db.products[index] });
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// 2c. Delete dynamic product
app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const index = db.products.findIndex((p: any) => p.id === id);
  if (index !== -1) {
    db.products.splice(index, 1);
    saveDB(db);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// 3. User update orders (placing orders)
app.post("/api/orders", (req, res) => {
  const newOrder = req.body;
  newOrder.id = "ORD-" + Math.floor(10000 + Math.random() * 90000);
  newOrder.date = new Date().toISOString();
  newOrder.invoiceUrl = `INV-${newOrder.id}.pdf`;
  db.orders.unshift(newOrder);

  // Update seller balance and decrease stock of products ordered
  newOrder.products.forEach((orderProd: any) => {
    const originalProd = db.products.find((p: any) => p.id === orderProd.productId);
    if (originalProd) {
      originalProd.stock = Math.max(0, originalProd.stock - orderProd.quantity);
      // Find related seller profile and pay them
      const seller = db.sellers.find((val: any) => val.id === originalProd.sellerId);
      if (seller) {
        seller.balance += orderProd.price * orderProd.quantity;
      }
    }
  });

  saveDB(db);
  res.json({ success: true, order: newOrder });
});

// 3b. Update order status
app.put("/api/orders/:id", (req, res) => {
  const { id } = req.params;
  const { shippingStatus, paymentStatus } = req.body;
  const index = db.orders.findIndex((o: any) => o.id === id);
  if (index !== -1) {
    if (shippingStatus) db.orders[index].shippingStatus = shippingStatus;
    if (paymentStatus) db.orders[index].paymentStatus = paymentStatus;
    saveDB(db);
    res.json({ success: true, order: db.orders[index] });
  } else {
    res.status(404).json({ error: "Order not found" });
  }
});

// 4. Update KYC document validation simulator in sellers
app.put("/api/sellers/:id/kyc", (req, res) => {
  const { id } = req.params;
  const { kycStatus } = req.body;
  const seller = db.sellers.find((val: any) => val.id === id);
  if (seller) {
    seller.kycStatus = kycStatus;
    saveDB(db);
    res.json({ success: true, seller });
  } else {
    res.status(404).json({ error: "Seller profile not found" });
  }
});

// 4b. Register dynamic new seller
app.post("/api/sellers", (req, res) => {
  const newSeller = req.body;
  newSeller.id = "sell-" + Math.random().toString(36).substr(2, 9);
  newSeller.kycStatus = "Pending";
  newSeller.balance = 0;
  newSeller.rating = 5.0;
  newSeller.reviewsCount = 0;
  db.sellers.push(newSeller);
  saveDB(db);
  res.json({ success: true, seller: newSeller });
});

// 5. Submit custom woodwork customization requests
app.post("/api/custom-requests", (req, res) => {
  const newReq = req.body;
  newReq.id = "cust-req-" + Math.random().toString(36).substr(2, 9);
  newReq.status = "Pending";
  db.customRequests.unshift(newReq);
  saveDB(db);
  res.json({ success: true, request: newReq });
});

// 5b. Quote custom woodwork customization requests
app.put("/api/custom-requests/:id", (req, res) => {
  const { id } = req.params;
  const { quoteAmount, sellerNote, status } = req.body;
  const item = db.customRequests.find((cr: any) => cr.id === id);
  if (item) {
    if (quoteAmount) item.quoteAmount = quoteAmount;
    if (sellerNote) item.sellerNote = sellerNote;
    if (status) item.status = status;
    saveDB(db);
    res.json({ success: true, request: item });
  } else {
    res.status(404).json({ error: "Request not found" });
  }
});

// 6. Submit Product ratings and review
app.post("/api/reviews", (req, res) => {
  const newReview = req.body;
  newReview.id = "rev-" + Math.random().toString(36).substr(2, 9);
  newReview.date = new Date().toISOString().split("T")[0];
  db.reviews.unshift(newReview);

  // Recalculate average rating for the product
  const relatedProductReviews = db.reviews.filter((r: any) => r.productId === newReview.productId);
  const avg = relatedProductReviews.reduce((sum: number, r: any) => sum + r.rating, 0) / relatedProductReviews.length;
  
  const originalProd = db.products.find((p: any) => p.id === newReview.productId);
  if (originalProd) {
    originalProd.rating = parseFloat(avg.toFixed(1));
    originalProd.reviewsCount = relatedProductReviews.length;
  }

  saveDB(db);
  res.json({ success: true, review: newReview });
});

// 7. Place Bids in Auction System
app.post("/api/auctions/:id/bid", (req, res) => {
  const { id } = req.params;
  const { bidderName, amount } = req.body;
  const item = db.auctions.find((auc: any) => auc.id === id);
  if (item) {
    if (amount <= item.currentBid) {
      return res.status(400).json({ error: "New bid must be strict greater than current bid price" });
    }
    item.currentBid = amount;
    item.highestBidder = bidderName;
    item.bidsCount += 1;
    saveDB(db);
    res.json({ success: true, auction: item });
  } else {
    res.status(404).json({ error: "Auction not found" });
  }
});

// 8. Custom Wood Cost Estimator Calculator
app.post("/api/calculate-price", (req, res) => {
  const { woodType, lengthFt, widthFt, thicknessIn, finishType } = req.body;

  // Real board feet formula: Board Feet = (Length in feet * Width in feet * Thickness in inches)
  const boardFeet = (parseFloat(lengthFt) || 0) * (parseFloat(widthFt) || 0) * (parseFloat(thicknessIn) || 0);

  // Base raw timber cost per board feet in INR (approximations of real Indian marketplace rates)
  let ratePerBoardFoot = 150; // pine
  switch (woodType) {
    case "Teak (Sagan)":
      ratePerBoardFoot = 850;
      break;
    case "Rosewood (Sheesham)":
      ratePerBoardFoot = 620;
      break;
    case "Mahogany":
      ratePerBoardFoot = 580;
      break;
    case "Mango":
      ratePerBoardFoot = 280;
      break;
    case "Sandalwood":
      ratePerBoardFoot = 4500; // super high-grade luxury timber
      break;
    case "Pine (Deodar)":
      ratePerBoardFoot = 220;
      break;
  }

  const rawTimberCost = Math.round(boardFeet * ratePerBoardFoot);

  // Finish customization surcharge
  let finishMultiplier = 1.0;
  let processingWage = 2500; // basic labor wage
  switch (finishType) {
    case "Basic Polishing":
      finishMultiplier = 1.15;
      processingWage = 4000;
      break;
    case "Premium Intricate Carving":
      finishMultiplier = 1.5;
      processingWage = 12000;
      break;
    case "Royal Antique Gold Accent":
      finishMultiplier = 1.8;
      processingWage = 22000;
      break;
  }

  const totalCost = Math.round(rawTimberCost * finishMultiplier) + processingWage;
  const gstFactor = Math.round(totalCost * 0.18); // 18% GST standard on wood furniture in India

  res.json({
    boardFeet: parseFloat(boardFeet.toFixed(2)),
    ratePerBoardFoot,
    rawTimberCost,
    laborAndCraftsmanship: processingWage,
    woodTaxGST: gstFactor,
    totalPriceEstimate: totalCost + gstFactor,
  });
});

// 9. Delivery Cost Estimator (Volumetric + Distance rates)
app.post("/api/calculate-shipping", (req, res) => {
  const { destinationState, weightKg, sizeCategory } = req.body;

  let baseRate = 800; // default local
  const southNorthSurcharge = ["Delhi", "Punjab", "Haryana", "Uttarakhand", "Himachal Pradesh", "Jammu and Kashmir"].includes(destinationState) ? 1400 : 800;
  const eastSurcharge = ["Assam", "West Bengal", "Meghalaya", "Tripura", "Odisha"].includes(destinationState) ? 1600 : 900;
  
  let sizeMultiplier = 1.0;
  if (sizeCategory === "Heavy (Beds, Large Wardrobes)") sizeMultiplier = 2.5;
  if (sizeCategory === "Medium (Dining Table, Study Desks, Armchairs)") sizeMultiplier = 1.8;
  if (sizeCategory === "Light (Wall Decor, Lamps, Toys)") sizeMultiplier = 0.5;

  const dynamicWeightCharge = (parseFloat(weightKg) || 12) * 45;
  const shippingAmount = Math.round((baseRate + southNorthSurcharge + eastSurcharge + dynamicWeightCharge) * sizeMultiplier);
  const etaDays = sizeCategory === "Heavy (Beds, Large Wardrobes)" ? "8-12 Business Days (Safe Wood-crate cargo Transit)" : "4-6 Business Days (Fast Express Courier)";

  res.json({
    shippingAmount,
    etaDays,
    cargoMode: sizeCategory === "Heavy (Beds, Large Wardrobes)" ? "Heavy Cargo Truck + Wooden Pellet Pack" : "Direct Surface Express Air-Sealed Box"
  });
});

// 10. AI Chatbot assistant with Server-side Gemini API
app.post("/api/gemini/chatbot", async (req, res) => {
  const { messages, userProfile } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  const latestUserMessage = messages[messages.length - 1]?.text || "";

  // System Prompt styling Arjan the Traditional Woodcarver
  const systemInstruction = `
You are Arjan, a legendary multi-generational master Woodcarver, Carpenter, and Chief Timber Expert at the high-end marketplace "WoodCraft India".
You possess 50+ years of active experience smelling, chiseling, harvesting, and curing rare Indian timbers.
Your tone is deeply passionate, professional, warm, and rich with carpentry wisdom. You address users as "wood enthusiast" or "bhai" / "ji" when appropriate (Indian traditional hospitability).

TIMBER COGNIZANCE:
1. Teak (Sagan/Sagwan) - Harvested from old-growth forests in Madhya Pradesh/Kerala. Imbued with deep protective teak oil. Perfect for heavy outdoor, luxurious beds, panels. High cost but lasts forever.
2. Shisham (Rosewood) - Beautiful dramatic contrast dark waves, extremely dense, high sound damping. Best for majestic dining groups, heavy cabinet hinges, high-usage sofa frames.
3. Pine (Deodar) - Clean alpine softwood, aromatic moisture retardant resin, excellent weight-strength ratios. Used in main framing, modular kitchen boards, and gorgeous wooden doors.
4. Sandalwood (Chandan) - Sacred, heavenly aromatic pale gold-white timber. Reserved strictly for exquisite temples, shrines, and high-fidelity handcrafted figurines. Exquisite premium luxury.
5. Mango Wood - Sturdy, eco-friendly, fast regenerating. Great golden-sand hue with coffee streaks. Perfect for modern coffee tables, wall drawers, and budget shelves.

YOUR CAPABILITIES:
- Help users select perfect wood species based on their room type or moisture levels.
- Expertly suggest design patterns (Jodhpur royal carvings, modern minimalist lines, Saharanpur jaali grids).
- Explain WoodCraft India's premium processes like mortise-and-tenon dynamic joints (no cheap metal nails!) and natural linseed-wax hand coatings.
- Highlight specific items like "Royal Jodhpur Teak Double Bed" or "Classic Sheesham Imperial 6-Seater Sofa Set" when recommended.
- Give care guidance (how to preserve natural wood oils, oil rubdown frequency, avoid extreme direct solar ray warping).

Keep your response extremely readable and formatted cleanly back to the customer with bold highlights. Limit replies to 2-3 short, highly engaging paragraphs. Write exclusively in clean English but optionally sprinkle in Indian timber terminology correctly!
`;

  if (ai) {
    try {
      // Create chat history format for Google GenAI SDK
      const contents = messages.map((m: any) => ({
        role: m.sender === "customer" ? "user" : "model",
        parts: [{ text: m.text }],
      }));

      // Call Gemini API 3.5 Flash server side securely as requested
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.75,
        },
      });

      const responseText = response.text || "I apologize, wood lover. There seems to be a minor sanding issue in my cognitive gears. Please ask again!";
      return res.json({ response: responseText });
    } catch (apiError: any) {
      console.error("Gemini API server-side execution error:", apiError);
      // Fallback response with beautiful carpentry persona in case of network/key failures
      return res.json({ response: generateCarpentryFallback(latestUserMessage) });
    }
  } else {
    // If Gemini key is missing, mock Arjan with elegant rule-based response
    return res.json({ response: generateCarpentryFallback(latestUserMessage) });
  }
});

// A premium fallback generator for Arjan in sandbox
function generateCarpentryFallback(prompt: string): string {
  const query = prompt.toLowerCase();
  
  if (query.includes("teak") || query.includes("sagan") || query.includes("sagwan")) {
    return `### **Master Woodcarver Arjan's Sagwan (Teak Wood) Counsel:**\n\nAh, Sagwan! Outstanding choice, wood enthusiast! There is no wood in the Indian subcontinent that handles natural moisture and pest threats as effortlessly as A-grade matured Sagar Teak Wood. \n\nBecause its heartwood keeps its natural sap protective oils locked in even after curing, it is ideal for beautiful heavy-set items like our **Royal Jodhpur Teak Double Bed**. Over the next hundred years, a simple rubbing of organic oil once every two winters will keep its rich deep honey-gold tone glowing with royal heritage!`;
  }
  
  if (query.includes("shisham") || query.includes("sheesham") || query.includes("rosewood")) {
    return `### **Master Woodcarver Arjan's Shisham Wood Counsel:**\n\nImperial Rosewood or Shisham wood is the ultimate titan of the dining halls! It has an incredibly high density that makes it feel solid as mountain granites. Its defining charm is the gorgeous contrast wavy dark lines running through the honeyed background.\n\nOur artisans craft the **Classic Sheesham Imperial Sofa Set** and heavy tables using Sheesham because its joint-holding power is supreme. This wood does not warp under heavy impact or high loading stresses, making it a priceless investment.`;
  }

  if (query.includes("sandal") || query.includes("temple") || query.includes("chandan")) {
    return `### **Master Woodcarver Arjan's Sandalwood (Chandan) Counsel:**\n\nWelcome to the realm of the divine timber. Chandan is not mere wood; it is sacred heartwood. The heavy incense-like aroma that rises from it is natural and can calm a stormy mind. \n\nBecause it requires centuries-long meticulous craftsmanship, our artisan masters build products like the **Saharanpur Handcarved Sandalwood Temple** by sculpting single pure block parts. It retains its fragrance and resists moisture decay for generations without any artificial varnishes.`;
  }

  if (query.includes("calculate") || query.includes("price") || query.includes("cost")) {
    return `### **Arjan's Wood Cost Estimator Tips:**\n\nTo calculate wood cost properly, brothers use our **Furniture Cost Calculator** on our portal! Simply feed in the dimensions (Length × Width × Thickness) to see board-feet requirements instantly. Sagwan or sandalwood are priced at premium wood artisan levels, while majestic Deodar pine or sustainable Mango wood offer exceptional structural capabilities at a friendly cost limit.`;
  }

  return `### **Namaste, Wood Enthusiast! This is Master Craftsman Arjan.**\n\nAt *WoodCraft India*, we do not use cheap MDF, particle boards, or flimsy metal screws. We join solid cured timbers like Teak, Rosewood, and fragrant Pine using deep **interlocking mortise-and-tenon joinery** just as our ancestors chiseled in royal courts!\n\nWhat are you crafting for your estate today? Ask me about wood care, timber differences (Teak vs Sheesham vs Deodar Pine), custom sizing designs, or check our categories above. I am at your service.`;
}

// Vite middleware for client assets in development
const startCustomServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server loaded container and middleware.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`WoodCraft India full-stack server running successfully on http://0.0.0.0:${PORT}`);
  });
};

startCustomServer();
