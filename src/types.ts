export interface Product {
  id: string;
  name: string;
  category: "Furniture" | "Construction Wood" | "Decor";
  subCategory: string;
  woodType: "Teak (Sagan)" | "Rosewood (Sheesham)" | "Mahogany" | "Mango" | "Sandalwood" | "Pine (Deodar)";
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  sellerId: string;
  sellerName: string;
  images: string[];
  stock: number;
  description: string;
  dimensions: string;
  variants: string[];
  features: string[];
  videoUrl?: string;
  arModelUrl?: string; // For AR preview simulator
  isAuction?: boolean;
}

export interface Auction {
  id: string;
  productId: string;
  productName: string;
  image: string;
  woodType: string;
  currentBid: number;
  minPrice: number;
  endsAt: string;
  highestBidder?: string;
  bidsCount: number;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface SellerProfile {
  id: string;
  storeName: string;
  ownerName: string;
  logo: string;
  banner: string;
  phone: string;
  email: string;
  kycStatus: "Pending" | "Approved" | "Rejected";
  kycDocs: {
    panCard: string;
    gstin: string;
    hasFile: boolean;
  };
  rating: number;
  reviewsCount: number;
  address: string;
  balance: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  products: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
    variant?: string;
  }[];
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: "Paid" | "Pending" | "Refunded" | "COD";
  shippingAddress: string;
  shippingStatus: "Ordered" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  date: string;
  invoiceUrl?: string;
}

export interface CustomRequest {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  woodType: string;
  dimensions: string;
  description: string;
  sketches?: string[];
  budget: number;
  status: "Pending" | "Quoted" | "InProgress" | "Completed";
  quoteAmount?: number;
  sellerNote?: string;
}

export interface ChatMessage {
  id: string;
  sender: "customer" | "seller" | "admin" | "ai";
  senderName: string;
  text: string;
  timestamp: string;
}

export interface Coupon {
  code: string;
  discountType: "Percentage" | "Fixed";
  value: number;
  minOrder: number;
  expiry: string;
  description: string;
}
