import React, { useState, useEffect } from "react";
import { 
  Search, Mic, Image as ImageIcon, Filter, ShoppingCart, Heart, RefreshCw, 
  MapPin, Check, Plus, Minus, X, Trash2, Calendar, Star, Send, ArrowRight,
  Sparkles, CreditCard, Download, ClipboardList, Info, HelpCircle
} from "lucide-react";
import { Product, CartItem, Order, Auction, CustomRequest, Review, Coupon } from "../types";

interface CustomerViewProps {
  products: Product[];
  auctions: Auction[];
  coupons: Coupon[];
  reviews: Review[];
  onOrderPlaced: (order: Order) => void;
  onNewReview: (review: Review) => void;
  onNewBid: (auctionId: string, amount: number) => void;
  onSubmitCustomRequest: (req: CustomRequest) => void;
}

export default function CustomerView({
  products,
  auctions,
  coupons,
  reviews,
  onOrderPlaced,
  onNewReview,
  onNewBid,
  onSubmitCustomRequest
}: CustomerViewProps) {
  // Navigation & Search State
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedWoodFilter, setSelectedWoodFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  // Voice & Image Search triggers
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [voiceResult, setVoiceResult] = useState("");
  const [showImageSearchModal, setShowImageSearchModal] = useState(false);

  // Detail & Action Modals State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeTabProduct, setActiveTabProduct] = useState<"desc" | "specs" | "reviews">("desc");
  const [selectedVariant, setSelectedVariant] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  
  // Immersive 360 & AR overlay simulation
  const [showArView, setShowArView] = useState(false);
  const [arRotValue, setArRotValue] = useState(0);

  // Comparison Matrix Deck
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // Cart & Orders State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [enteredCouponCode, setEnteredCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState("");

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Checkout process info
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutName, setCheckoutName] = useState("Aman Gupta");
  const [checkoutPhone, setCheckoutPhone] = useState("9811122233");
  const [checkoutAddress, setCheckoutAddress] = useState("Flat 405, Block B, Goldwood Enclave, Juhu, Mumbai, Maharashtra - 400049");
  const [checkoutPayment, setCheckoutPayment] = useState("UPI (PhonePe)");
  const [isPaying, setIsPaying] = useState(false);
  const [latestInvoice, setLatestInvoice] = useState<Order | null>(null);

  // Custom Cabinetmaker Bespoke Design Request form
  const [customWoodType, setCustomWoodType] = useState("Teak (Sagan)");
  const [customDimensions, setCustomDimensions] = useState("6 Ft Length x 3.5 Ft Width x 30 Inches High");
  const [customDesc, setCustomDesc] = useState("");
  const [customBudget, setCustomBudget] = useState(48000);
  const [customStatusMsg, setCustomStatusMsg] = useState("");

  // Bidding states in Auctions
  const [userBidAmounts, setUserBidAmounts] = useState<{ [auctionId: string]: number }>({});
  const [bidStatusMsg, setBidStatusMsg] = useState<{ [id: string]: string }>({});

  // Dynamic cost parameters (Wood and shipping Estimators API endpoints)
  const [estWoodType, setEstWoodType] = useState<string>("Teak (Sagan)");
  const [estLength, setEstLength] = useState<number>(6);
  const [estWidth, setEstWidth] = useState<number>(3);
  const [estThickness, setEstThickness] = useState<number>(2.5);
  const [estFinish, setEstFinish] = useState<string>("Premium Intricate Carving");
  const [woodCalcResult, setWoodCalcResult] = useState<any>(null);
  const [isCalculatingWood, setIsCalculatingWood] = useState(false);

  // Shipping dynamic estimators API
  const [shipState, setShipState] = useState<string>("Maharashtra");
  const [shipWeight, setShipWeight] = useState<number>(45);
  const [shipSizeCategory, setShipSizeCategory] = useState<string>("Medium (Dining Table, Study Desks, Armchairs)");
  const [shipResult, setShipResult] = useState<any>(null);
  const [isEstimatedShip, setIsEstimatedShip] = useState(false);

  // Search Autocomplete Suggestion triggers
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const matchTerms = [
        "Jodhpur Teak Wood Double Bed",
        "Sheesham Dining Table 6 Seater",
        "Sandalwood Carved Gopuram Temple",
        "Modern Teak Dressing Unit",
        "Plywood Sheet Modular Kitchen",
        "Pine Lattice Private Screens",
        "Aromatic Pooja Room Shrines"
      ];
      const filtered = matchTerms.filter(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      setSearchSuggestions(filtered);
    } else {
      setSearchSuggestions([]);
    }
  }, [searchQuery]);

  // Clean trigger simulation for voice searches
  const triggerVoiceSearch = () => {
    setIsVoiceListening(true);
    setVoiceResult("Listening for timber request...");
    setTimeout(() => {
      setIsVoiceListening(false);
      const recognized = "Teak Bed";
      setVoiceResult(`Recognized: "${recognized}"`);
      setSearchQuery(recognized);
    }, 2400);
  };

  // Image search simulation
  const handleImageUploadSearch = (e: any) => {
    setShowImageSearchModal(true);
    setTimeout(() => {
      setSearchQuery("Sandalwood");
      setShowImageSearchModal(false);
    }, 2000);
  };

  // Wood calculator backend fetch triggers
  const handleCalculateWoodCost = async () => {
    setIsCalculatingWood(true);
    try {
      const response = await fetch("/api/calculate-price", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          woodType: estWoodType,
          lengthFt: estLength,
          widthFt: estWidth,
          thicknessIn: estThickness,
          finishType: estFinish
        })
      });
      const data = await response.json();
      setWoodCalcResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsCalculatingWood(false);
    }
  };

  // Shipping calculator backend fetch triggers
  const handleCalculateShippingCost = async () => {
    setIsEstimatedShip(true);
    try {
      const response = await fetch("/api/calculate-shipping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destinationState: shipState,
          weightKg: shipWeight,
          sizeCategory: shipSizeCategory
        })
      });
      const data = await response.json();
      setShipResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsEstimatedShip(false);
    }
  };

  // Setup basic estimations automatically
  useEffect(() => {
    handleCalculateWoodCost();
    handleCalculateShippingCost();
  }, [estWoodType, estLength, estWidth, estThickness, estFinish, shipState, shipWeight, shipSizeCategory]);

  // Product filters logic computation
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesWoodType = selectedWoodFilter === "All" || p.woodType.includes(selectedWoodFilter);
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.woodType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesWoodType && matchesSearch;
  });

  // Unique woods available based on catalog items
  const woodTypesFromCatalog = ["Teak", "Sheesham", "Sandalwood", "Mahogany", "Mango", "Pine"];

  // Comparison logic functions
  const toggleComparison = (product: Product) => {
    if (compareList.some(p => p.id === product.id)) {
      setCompareList(prev => prev.filter(p => p.id !== product.id));
    } else {
      if (compareList.length >= 3) {
        alert("You can compare up to 3 premium wooden furniture items at one time!");
        return;
      }
      setCompareList(prev => [...prev, product]);
    }
  };

  // Wishlist handler toggle
  const toggleWishlist = (id: string) => {
    if (wishlist.includes(id)) {
      setWishlist(prev => prev.filter(i => i !== id));
    } else {
      setWishlist(prev => [...prev, id]);
    }
  };

  // Cart operations
  const addToCartHelper = (product: Product) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(prev => prev.map(item => 
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart(prev => [...prev, { product, quantity: 1, selectedVariant: selectedVariant || product.variants[0] }]);
    }
    setIsCartOpen(true);
  };

  const updateCartQty = (prodId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === prodId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (prodId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== prodId));
  };

  // Coupon application logic
  const handleApplyCoupon = () => {
    setCouponError("");
    const codeUpper = enteredCouponCode.trim().toUpperCase();
    const found = coupons.find(c => c.code === codeUpper);
    if (!found) {
      setCouponError("Invalid woodcraft promo code. Please check lists!");
      setAppliedCoupon(null);
      return;
    }
    const cartSum = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    if (cartSum < found.minOrder) {
      setCouponError(`Min order requirement for ${codeUpper} is ₹${found.minOrder.toLocaleString()}`);
      setAppliedCoupon(null);
      return;
    }
    setAppliedCoupon(found);
    setEnteredCouponCode("");
  };

  // Calculated totals of active items
  const rawSubTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === "Percentage") {
      discountAmount = Math.round(rawSubTotal * (appliedCoupon.value / 100));
    } else {
      discountAmount = appliedCoupon.value;
    }
  }
  const gstStandard = Math.round((rawSubTotal - discountAmount) * 0.18);
  const grandTotal = Math.max(0, rawSubTotal - discountAmount + gstStandard);

  // Submit order mock call
  const handleConfirmCheckout = async () => {
    setIsPaying(true);
    // Submit transaction request
    const orderPayload = {
      customerId: "cust-1",
      customerName: checkoutName,
      products: cart.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        variant: item.selectedVariant
      })),
      totalAmount: grandTotal,
      paymentMethod: checkoutPayment,
      paymentStatus: checkoutPayment === "Cash on Delivery" ? "COD" : "Paid",
      shippingAddress: checkoutAddress,
      shippingStatus: "Ordered"
    };

    try {
      const resp = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload)
      });
      const data = await resp.json();
      if (data.success) {
        onOrderPlaced(data.order);
        setLatestInvoice(data.order);
        setCart([]);
        setAppliedCoupon(null);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsPaying(false);
      setShowCheckoutModal(false);
    }
  };

  // Submit custom wood request
  const handleSubmitCustomReq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDesc.trim()) return;

    const payload = {
      customerName: checkoutName,
      customerEmail: "user@woodcraft.in",
      customerPhone: checkoutPhone,
      woodType: customWoodType,
      dimensions: customDimensions,
      description: customDesc,
      budget: customBudget
    };

    try {
      const res = await fetch("/api/custom-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        onSubmitCustomRequest(data.request);
        setCustomDesc("");
        setCustomStatusMsg(`Bespoke blueprint registered with ID ${data.request.id}! Carpentry masters are preparing quotes.`);
        setTimeout(() => setCustomStatusMsg(""), 6000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Trigger bid auction placement
  const handlePlaceBid = async (aucId: string) => {
    const userAmt = userBidAmounts[aucId];
    const aucRef = auctions.find(a => a.id === aucId);
    if (!userAmt || !aucRef) return;
    if (userAmt <= aucRef.currentBid) {
      setBidStatusMsg(prev => ({ ...prev, [aucId]: "Must exceed current bid!" }));
      return;
    }

    try {
      const r = await fetch(`/api/auctions/${aucId}/bid`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bidderName: "You (Vip Wood Lover)", amount: userAmt })
      });
      const data = await r.json();
      if (data.success) {
        onNewBid(aucId, userAmt);
        setBidStatusMsg(prev => ({ ...prev, [aucId]: "Bid successfully cast! You are highest bidder." }));
        setTimeout(() => setBidStatusMsg(prev => ({ ...prev, [aucId]: "" })), 4000);
      } else {
        setBidStatusMsg(prev => ({ ...prev, [aucId]: data.error }));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Submitting reviews target
  const handleSubmitReviewReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || !reviewComment.trim()) return;

    const payload = {
      productId: selectedProduct.id,
      customerName: checkoutName,
      rating: reviewRating,
      comment: reviewComment,
      verified: true
    };

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        onNewReview(data.review);
        setReviewComment("");
        // Reload details state
        setSelectedProduct(prev => {
          if (!prev) return null;
          return {
            ...prev,
            rating: parseFloat(((prev.rating * prev.reviewsCount + reviewRating) / (prev.reviewsCount + 1)).toFixed(1)),
            reviewsCount: prev.reviewsCount + 1
          };
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div id="customer-view-root" className="w-full">
      {/* Dynamic Advanced Interactive Search Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mt-12 mb-8">
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-timber-teak/10 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="w-full md:w-1/2 relative">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 text-timber-mahogany/40 w-5 h-5" />
              <input
                id="search-input-field"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search premium teak, imperial rosewood dining setups, lamps, custom doors..."
                className="w-full bg-timber-cream/50 border border-timber-teak/20 rounded-2xl pl-12 pr-12 py-3.5 text-sm font-sans focus:outline-none focus:border-timber-brass focus:ring-2 focus:ring-timber-brass/10 text-timber-dark"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-4 hover:text-timber-teak"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>

            {/* suggestions dropdown */}
            {showSuggestions && searchSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-timber-teak/15 shadow-2xl z-40 overflow-hidden">
                {searchSuggestions.map((term, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSearchQuery(term);
                      setShowSuggestions(false);
                    }}
                    className="w-full text-left px-5 py-3 text-xs hover:bg-timber-cream flex items-center justify-between text-timber-mahogany"
                  >
                    <span>{term}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-timber-brass" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-3 items-center w-full md:w-auto self-stretch md:self-auto shrink-0 justify-end">
            {/* Visual triggers */}
            <button
              id="voice-search-btn"
              onClick={triggerVoiceSearch}
              className={`p-3 rounded-2xl border flex items-center gap-1.5 transition-all text-xs font-mono font-medium ${
                isVoiceListening 
                  ? "bg-red-500 text-white animate-pulse border-red-500" 
                  : "bg-timber-cream/55 text-timber-mahogany border-timber-teak/10 hover:bg-timber-oak/10"
              }`}
            >
              <Mic className="w-4 h-4 text-timber-teak" />
              <span>Voice</span>
            </button>

            <label className="p-3 rounded-2xl border bg-timber-cream/55 text-timber-mahogany border-timber-teak/10 hover:bg-timber-oak/10 cursor-pointer flex items-center gap-1.5 text-xs font-mono font-medium">
              <ImageIcon className="w-4 h-4 text-timber-teak" />
              <span>Image Match</span>
              <input type="file" className="hidden" onChange={handleImageUploadSearch} accept="image/*" />
            </label>

            {compareList.length > 0 && (
              <button
                id="btn-compare-list"
                onClick={() => setShowCompareModal(true)}
                className="bg-timber-brass/15 text-timber-mahogany border border-timber-brass rounded-2xl px-4 py-3 text-xs font-bold leading-none flex items-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5 text-timber-brass animate-spin-slow" />
                <span>Compare Deck ({compareList.length})</span>
              </button>
            )}
          </div>
        </div>
        {voiceResult && (
          <p className="text-[11px] font-mono text-timber-teak mt-2 text-right">{voiceResult}</p>
        )}
      </div>

      {/* Main Grid Store */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
        
        {/* Left Hand: Category & Wood Species Filter widgets */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Categories Tab Widget */}
          <div className="bg-white rounded-3xl p-6 border border-timber-teak/10 premium-card-shadow">
            <h4 className="font-display font-semibold text-timber-mahogany text-sm uppercase tracking-wide mb-4">
              Categories
            </h4>
            <div className="flex flex-col gap-1.5">
              {["All", "Furniture", "Construction Wood", "Decor"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs font-medium transition-all flex items-center justify-between ${
                    activeCategory === cat
                      ? "bg-timber-mahogany text-white font-bold"
                      : "bg-timber-cream/40 text-timber-dark hover:bg-timber-cream"
                  }`}
                >
                  <span>{cat}</span>
                  <span className="text-[10px] font-mono opacity-60">
                    ({cat === "All" ? products.length : products.filter(p => p.category === cat).length})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Genuine Timber Filter chips */}
          <div className="bg-white rounded-3xl p-6 border border-timber-teak/10 premium-card-shadow">
            <h4 className="font-display font-semibold text-timber-mahogany text-sm uppercase tracking-wide mb-4">
              Timber Quality Filter
            </h4>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedWoodFilter("All")}
                className={`px-3 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors ${
                  selectedWoodFilter === "All"
                    ? "bg-timber-teak text-white"
                    : "bg-timber-cream text-timber-mahogany hover:bg-timber-oak/20"
                }`}
              >
                All Woods
              </button>
              {woodTypesFromCatalog.map((wood) => (
                <button
                  key={wood}
                  onClick={() => setSelectedWoodFilter(wood)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors ${
                    selectedWoodFilter === wood
                      ? "bg-timber-teak text-white"
                      : "bg-timber-cream text-timber-mahogany hover:bg-timber-oak/20"
                  }`}
                >
                  {wood}
                </button>
              ))}
            </div>
            <div className="mt-4 p-3.5 bg-timber-brass/10 rounded-xl border border-timber-brass/25 text-[11px] text-timber-mahogany leading-relaxed">
              <strong>Premium Heritage Tip:</strong> Teak (Sagan) remains resistant to water expand and warp, while Sheesham handles large structural weights beautifully.
            </div>
          </div>

          {/* Sizing & Shipping Live Calculation widgets */}
          <div className="bg-white rounded-3xl p-6 border border-timber-teak/10 premium-card-shadow">
            <div className="flex items-center gap-2 mb-3">
              <ClipboardList className="w-5 h-5 text-timber-brass" />
              <h4 className="font-display font-semibold text-timber-mahogany text-sm uppercase tracking-wide">
                Live Wood Cost Estimator
              </h4>
            </div>
            
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[10px] font-mono text-gray-500 uppercase">Wood Species</label>
                <select 
                  value={estWoodType}
                  onChange={(e) => setEstWoodType(e.target.value)}
                  className="w-full bg-timber-cream/40 border border-timber-teak/15 rounded-xl px-2.5 py-2 text-xs text-timber-mahogany"
                >
                  <option value="Teak (Sagan)">Sagan Teak (Vip)</option>
                  <option value="Rosewood (Sheesham)">Imperial Sheesham</option>
                  <option value="Sandalwood">Chandan Sandalwood (Exquisite)</option>
                  <option value="Mahogany">Red Mahogany</option>
                  <option value="Pine (Deodar)">Fragrant Deodar Pine</option>
                  <option value="Mango">Eco-sustainable Mango</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                <div>
                  <label className="text-[9px] font-mono text-gray-500">L (Feet)</label>
                  <input 
                    type="number" 
                    value={estLength} 
                    onChange={(e) => setEstLength(Number(e.target.value))}
                    className="w-full bg-timber-cream/40 border border-timber-teak/15 rounded-xl px-2.5 py-2 text-xs" 
                  />
                </div>
                <div>
                  <label className="text-[9px] font-mono text-gray-500">W (Feet)</label>
                  <input 
                    type="number" 
                    value={estWidth} 
                    onChange={(e) => setEstWidth(Number(e.target.value))}
                    className="w-full bg-timber-cream/40 border border-timber-teak/15 rounded-xl px-2.5 py-2 text-xs" 
                  />
                </div>
                <div>
                  <label className="text-[9px] font-mono text-gray-500">T (Inches)</label>
                  <input 
                    type="number" 
                    value={estThickness} 
                    onChange={(e) => setEstThickness(Number(e.target.value))}
                    className="w-full bg-timber-cream/40 border border-timber-teak/15 rounded-xl px-2.5 py-2 text-xs" 
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-500 uppercase">Craft Finish</label>
                <select 
                  value={estFinish} 
                  onChange={(e) => setEstFinish(e.target.value)}
                  className="w-full bg-timber-cream/40 border border-timber-teak/15 rounded-xl px-2.5 py-2 text-xs text-timber-mahogany"
                >
                  <option value="Basic Polishing">Fine Organic Polishing Only</option>
                  <option value="Premium Intricate Carving">Handcarved Jodhpur Filigree</option>
                  <option value="Royal Antique Gold Accent">Gilded Gold Accents (Royal)</option>
                </select>
              </div>

              {woodCalcResult && (
                <div className="bg-timber-cream/70 p-3 rounded-2xl border border-timber-teak/5 flex flex-col gap-1.5 mt-1 text-[11px] font-mono text-timber-mahogany">
                  <div className="flex justify-between">
                    <span>Vol (Bd. Ft):</span>
                    <span className="font-bold">{woodCalcResult.boardFeet} BF</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Raw Timber:</span>
                    <span>₹{woodCalcResult.rawTimberCost?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Artisan Wage:</span>
                    <span>₹{woodCalcResult.laborAndCraftsmanship?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t border-timber-teak/15 pt-1.5 font-bold text-timber-teak text-xs">
                    <span>Est Total (inc GST):</span>
                    <span>₹{woodCalcResult.totalPriceEstimate?.toLocaleString()}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Delivery Estimator Widget */}
          <div className="bg-white rounded-3xl p-6 border border-timber-teak/10 premium-card-shadow">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5 text-timber-teak" />
              <h4 className="font-display font-semibold text-timber-mahogany text-sm uppercase tracking-wide">
                Indian State Delivery Estimator
              </h4>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[10px] font-mono text-gray-500 uppercase">Destination State</label>
                <select 
                  value={shipState} 
                  onChange={(e) => setShipState(e.target.value)}
                  className="w-full bg-timber-cream/40 border border-timber-teak/15 rounded-xl px-2.5 py-2 text-xs text-timber-mahogany"
                >
                  <option value="Maharashtra">Maharashtra (Mumbai/Pune)</option>
                  <option value="Delhi">Delhi NCR (Noida/Gurugram)</option>
                  <option value="Karnataka">Karnataka (Bengaluru/Hubli)</option>
                  <option value="Kerala">Kerala (Ernakulam/Kochi)</option>
                  <option value="Rajasthan">Rajasthan (Jaipur/Jodhpur)</option>
                  <option value="Tamil Nadu">Tamil Nadu (Chennai/Coimbatore)</option>
                  <option value="West Bengal">West Bengal (Kolkata)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[9px] font-mono text-gray-500">Weight (KG)</label>
                  <input 
                    type="number" 
                    value={shipWeight} 
                    onChange={(e) => setShipWeight(Number(e.target.value))}
                    className="w-full bg-timber-cream/40 border border-timber-teak/15 rounded-xl px-2.5 py-2 text-xs" 
                  />
                </div>
                <div>
                  <label className="text-[9px] font-mono text-gray-500">Cargo Dimension</label>
                  <select 
                    value={shipSizeCategory}
                    onChange={(e) => setShipSizeCategory(e.target.value)}
                    className="w-full bg-timber-cream/40 border border-timber-teak/15 rounded-xl p-1.5 text-[9px]"
                  >
                    <option value="Light (Wall Decor, Lamps, Toys)">Light Packet</option>
                    <option value="Medium (Dining Table, Study Desks, Armchairs)">Medium Wood furniture</option>
                    <option value="Heavy (Beds, Large Wardrobes)">Heavy Cargo Furniture</option>
                  </select>
                </div>
              </div>

              {shipResult && (
                <div className="bg-timber-cream/70 p-3 rounded-2xl border border-timber-teak/5 text-[11px] font-mono text-timber-mahogany flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span>Shipping Fee:</span>
                    <span className="font-bold text-timber-dark">₹{shipResult.shippingAmount?.toLocaleString()}</span>
                  </div>
                  <div className="text-[10px] text-[indigo] mt-0.5 leading-normal">
                    Mode: {shipResult.cargoMode}
                  </div>
                  <div className="text-[10px] text-timber-teak font-sans mt-0.5 font-bold">
                    ETA: {shipResult.etaDays}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Hand / Main catalog area */}
        <div className="lg:col-span-9 flex flex-col gap-8">
          
          {/* Active Filtering Summary */}
          <div className="flex justify-between items-center border-b border-timber-mahogany/10 pb-4">
            <p className="text-xs text-timber-dark/70 font-mono">
              Displaying <strong className="text-timber-mahogany font-bold">{filteredProducts.length}</strong> authenticated premium pieces
            </p>
            <div className="flex gap-2">
              {activeCategory !== "All" && (
                <span className="bg-timber-mahogany text-white text-[10px] px-2.5 py-1 rounded-full font-bold">
                  Cat: {activeCategory}
                </span>
              )}
              {selectedWoodFilter !== "All" && (
                <span className="bg-timber-teak text-white text-[10px] px-2.5 py-1 rounded-full font-bold">
                  Wood: {selectedWoodFilter}
                </span>
              )}
            </div>
          </div>

          {/* Product Items Bento-Colums */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-timber-teak/10 hover:border-timber-teak/30 transition-all duration-300 flex flex-col group relative"
              >
                {/* Image Section */}
                <div className="h-64 overflow-hidden relative bg-timber-cream">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  
                  {/* Heart / Wishlist Trigger */}
                  <button
                    onClick={() => toggleWishlist(p.id)}
                    className="absolute top-4 right-4 p-2 rounded-full glassmorphism text-timber-mahogany hover:text-red-500 shadow-md transition-transform active:scale-95"
                  >
                    <Heart className={`w-4 h-4 ${wishlist.includes(p.id) ? "fill-red-500 text-red-500" : ""}`} />
                  </button>

                  {/* Compare toggle trigger */}
                  <button
                    onClick={() => toggleComparison(p)}
                    className={`absolute top-4 left-4 p-2 rounded-full glassmorphism text-timber-mahogany hover:text-timber-brass shadow-md transition-transform active:scale-95 flex items-center gap-1 text-[9px] font-mono font-bold ${
                      compareList.some(comp => comp.id === p.id) ? "bg-timber-brass text-timber-mahogany gold-glow" : ""
                    }`}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{compareList.some(comp => comp.id === p.id) ? "Compared" : "Compare"}</span>
                  </button>

                  <div className="absolute bottom-4 right-4 px-2.5 py-1 rounded-full bg-timber-dark/80 text-[9px] text-timber-cream uppercase font-mono tracking-wider">
                    {p.woodType}
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-[10px] font-mono text-timber-teak mb-2">
                      <span>{p.subCategory}</span>
                      <span className="flex items-center gap-1 font-bold">
                        <Star className="w-3 h-3 fill-timber-brass text-timber-brass" />
                        {p.rating} ({p.reviewsCount})
                      </span>
                    </div>

                    <h3 
                      onClick={() => setSelectedProduct(p)}
                      className="font-display font-bold text-sm text-timber-dark hover:text-timber-teak cursor-pointer line-clamp-2 leading-tight"
                    >
                      {p.name}
                    </h3>
                    
                    <p className="text-[11px] text-gray-500 mt-2 line-clamp-2 leading-normal">
                      {p.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-timber-mahogany/5 pt-4 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-gray-400 line-through">
                        ₹{p.originalPrice.toLocaleString()}
                      </div>
                      <div className="font-display font-extrabold text-base text-timber-mahogany">
                        ₹{p.price.toLocaleString()}
                      </div>
                    </div>

                    <button
                      id={`btn-add-cart-${p.id}`}
                      onClick={() => addToCartHelper(p)}
                      className="bg-timber-mahogany hover:bg-timber-teak text-white px-4 py-2.5 rounded-xl text-xs font-display font-semibold transition-all hover:scale-102 flex items-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Add Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Premium Heritage Auction Blocks */}
          <div className="bg-timber-dark text-timber-cream p-8 rounded-[36px] mt-8 border border-timber-brass/25 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-timber-brass/5 rounded-full filter blur-3xl" />
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-6 mb-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-timber-brass uppercase">Artisan Exclusive</span>
                <h3 className="font-display font-extrabold text-2xl text-white mt-1">
                  Active Live Heirloom Auctions
                </h3>
              </div>
              <p className="text-xs text-gray-400 max-w-sm">
                Bid directly on handcarved masterpieces from Saharanpur and Marwar. Highest bidder takes ownership when clock expires.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {auctions.map((auc) => (
                <div key={auc.id} className="glassmorphism-dark p-6 rounded-2xl border-white/5 flex flex-col sm:flex-row gap-5">
                  <img
                    src={auc.image}
                    alt={auc.productName}
                    className="w-full sm:w-28 h-28 object-cover rounded-xl border border-white/10 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-bold text-sm text-white leading-snug">
                        {auc.productName}
                      </h4>
                      <p className="text-[10px] text-timber-brass font-mono mt-0.5">
                        Species: {auc.woodType}
                      </p>
                      
                      <div className="flex justify-between items-center bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 mt-3 text-xs">
                        <div>
                          <span className="text-[10px] opacity-60 block">Current High Bid:</span>
                          <span className="font-bold text-timber-brass text-sm">₹{auc.currentBid?.toLocaleString()}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] opacity-60 block">Active Bids:</span>
                          <span className="font-bold text-white">{auc.bidsCount} casts</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-1.5">
                      <div className="flex gap-2">
                        <input
                          type="number"
                          placeholder={`Min ₹${(auc.currentBid + 500).toLocaleString()}`}
                          onChange={(e) => setUserBidAmounts(prev => ({ ...prev, [auc.id]: Number(e.target.value) }))}
                          className="bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-xs text-white max-w-[120px] focus:outline-none focus:border-timber-brass"
                        />
                        <button
                          onClick={() => handlePlaceBid(auc.id)}
                          className="flex-1 bg-timber-brass hover:bg-white text-timber-mahogany hover:text-timber-dark px-3 py-2 rounded-xl text-xs font-bold font-display transition-colors"
                        >
                          Cast Bid Offer
                        </button>
                      </div>
                      {bidStatusMsg[auc.id] && (
                        <span className="text-[10px] text-amber-300 font-mono mt-0.5 block">{bidStatusMsg[auc.id]}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bespoke blueprint design form (Custom requests) */}
          <div id="bespoke-designer" className="bg-white rounded-[32px] p-8 border border-timber-teak/10 premium-card-shadow mt-4">
            <h3 className="font-display font-extrabold text-xl text-timber-mahogany mb-2">
              Bespoke Carpenter Customs
            </h3>
            <p className="text-xs text-gray-500 mb-6 max-w-2xl">
              Can't find exact sizes or carvings in our catalog? Submit custom specifications, select timber species, and master cabinetmakers across India will draw structural sketches & pitch direct quotes.
            </p>

            <form onSubmit={handleSubmitCustomReq} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-[11px] font-mono text-timber-mahogany uppercase tracking-wide block mb-1.5">
                    Select Wooden Species
                  </label>
                  <select
                    value={customWoodType}
                    onChange={(e) => setCustomWoodType(e.target.value)}
                    className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl px-3.5 py-3 text-xs focus:outline-none focus:border-timber-brass"
                  >
                    <option value="Teak (Sagan)">A-Grade Jodhpur Sagar Teak</option>
                    <option value="Rosewood (Sheesham)">Dharwad High-density Shisham</option>
                    <option value="Sandalwood">Sandalwood Mysore (Royal Puja Temples Only)</option>
                    <option value="Mahogany">Red Mahogany Fine rot-resistant core</option>
                    <option value="Pine (Deodar)">Himalayan Deodar Fragrant White Pine</option>
                    <option value="Mango">Sustainable Golden Mango</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-mono text-timber-mahogany uppercase tracking-wide block mb-1.5">
                    Target Dimensions & Shape
                  </label>
                  <input
                    type="text"
                    value={customDimensions}
                    onChange={(e) => setCustomDimensions(e.target.value)}
                    placeholder="E.g., 9 Ft Length, 3 Ft Width, Study table core"
                    className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl px-3.5 py-3 text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono text-timber-mahogany uppercase tracking-wide block mb-1.5">
                    Estimated Budget Cap (INR)
                  </label>
                  <input
                    type="number"
                    value={customBudget}
                    onChange={(e) => setCustomBudget(Number(e.target.value))}
                    className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl px-3.5 py-3 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <label className="text-[11px] font-mono text-timber-mahogany uppercase tracking-wide block mb-1.5">
                    Detailed Carving/Utility Requirements
                  </label>
                  <textarea
                    rows={5}
                    value={customDesc}
                    onChange={(e) => setCustomDesc(e.target.value)}
                    placeholder="Describe carvings details like Jodhpur patterns, brass ring lines, drawer slider counts, cable pathways, and support legs diameter."
                    className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl p-3.5 text-xs focus:outline-none focus:border-timber-brass"
                    required
                  />
                </div>

                <div className="mt-4 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    className="bg-timber-teak hover:bg-timber-mahogany text-white w-full sm:w-auto px-7 py-3 rounded-xl text-xs font-display font-bold transition-all"
                  >
                    Submit Custom Spec blueprint
                  </button>
                  {customStatusMsg && (
                    <span className="text-[11px] font-mono text-emerald-600 block sm:inline leading-tight">
                      {customStatusMsg}
                    </span>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Cart Drawer Slideout */}
      {isCartOpen && (
        <div id="cart-drawer-backdrop" className="fixed inset-0 bg-black/55 backdrop-blur-sm z-50 flex justify-end">
          <div id="cart-drawer" className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col px-6 py-6 animate-in slide-in-from-right duration-300">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-5">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-timber-mahogany" />
                <h3 className="font-display font-bold text-base text-timber-dark">
                  Your Showroom Cart
                </h3>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-gray-400 hover:text-timber-mahogany transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart items list */}
            <div className="flex-1 overflow-y-auto flex flex-col gap-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4 text-gray-400 font-sans py-20">
                  <ShoppingCart className="w-12 h-12 stroke-1 text-timber-teak" />
                  <div>
                    <p className="text-sm font-semibold text-timber-mahogany">Your cart feels lighter than pine shaving!</p>
                    <p className="text-xs mt-1">Browse our luxury teak double beds and handcrafted decor to populate selection.</p>
                  </div>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.product.id} className="flex gap-4 p-3 bg-timber-cream/30 rounded-2xl border border-timber-teak/5">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-xl"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-display font-bold text-xs text-timber-dark truncate">
                        {item.product.name}
                      </h5>
                      <p className="text-[10px] text-timber-teak font-mono mt-0.5">
                        Selected: {item.selectedVariant}
                      </p>
                      
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1.5 bg-white border rounded-lg px-1.5 py-0.5 text-xs">
                          <button onClick={() => updateCartQty(item.product.id, -1)} className="p-0.5 hover:text-timber-teak">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono font-bold px-1">{item.quantity}</span>
                          <button onClick={() => updateCartQty(item.product.id, 1)} className="p-0.5 hover:text-timber-teak">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono font-bold text-xs text-timber-mahogany">
                            ₹{(item.product.price * item.quantity).toLocaleString()}
                          </span>
                          <button onClick={() => removeFromCart(item.product.id)} className="text-gray-400 hover:text-red-500">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Price Calculations and coupons */}
            {cart.length > 0 && (
              <div className="border-t pt-5 mt-5 flex flex-col gap-3">
                
                {/* Coupon entry */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={enteredCouponCode}
                    onChange={(e) => setEnteredCouponCode(e.target.value)}
                    placeholder="Enter Coupon code (e.g. WELCOMEWOOD)"
                    className="flex-1 bg-timber-cream border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-timber-brass"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="bg-timber-teak hover:bg-timber-mahogany text-white px-4 py-2 rounded-xl text-xs font-bold font-display transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[10px] text-red-500 font-mono">{couponError}</p>}
                {appliedCoupon && (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 p-2 rounded-xl flex items-center justify-between text-xs text-emerald-800 font-mono">
                    <span>Applied: **{appliedCoupon.code}** (-{appliedCoupon.discountType === "Percentage" ? `${appliedCoupon.value}%` : `₹${appliedCoupon.value}`})</span>
                    <button onClick={() => setAppliedCoupon(null)} className="text-gray-500 hover:text-red-500 shadow-sm">&times;</button>
                  </div>
                )}

                {/* Sub totals */}
                <div className="flex flex-col gap-1.5 text-xs text-timber-mahogany font-mono border-b pb-3 border-timber-teak/10">
                  <div className="flex justify-between">
                    <span>Furniture Subtotal:</span>
                    <span>₹{rawSubTotal.toLocaleString()}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Promo Discount:</span>
                      <span>-₹{discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>GST (18% Timber Standard):</span>
                    <span>₹{gstStandard.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t border-timber-teak/10 pt-2 text-sm text-timber-dark font-display font-extrabold">
                    <span>Grand Total:</span>
                    <span className="text-amber-700">₹{grandTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Purchase triggers */}
                <div className="grid grid-cols-2 gap-3 mt-1">
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      setCart([]);
                    }}
                    className="bg-timber-cream border border-timber-teak/10 py-3.5 rounded-xl text-xs font-semibold hover:bg-timber-oak/10 transition-colors"
                  >
                    Discard Cart
                  </button>
                  <button 
                    id="btn-cart-checkout"
                    onClick={() => {
                      setIsCartOpen(false);
                      setShowCheckoutModal(true);
                    }}
                    className="bg-timber-mahogany hover:bg-timber-teak text-white py-3 rounded-xl text-xs font-display font-extrabold transition-all shadow-md active:scale-98"
                  >
                    Proceed Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Matrix Portal Modal */}
      {showCheckoutModal && (
        <div id="checkout-modal-backdrop" className="fixed inset-0 bg-timber-dark/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div id="checkout-modal animate-in zoom-in-95 duration-200" className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-timber-teak/10 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-amber-600 animate-bounce" />
                <h4 className="font-display font-extrabold text-base text-timber-dark">
                  Secure WoodCraft Escrow Checkout
                </h4>
              </div>
              <button onClick={() => setShowCheckoutModal(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-timber-dark" />
              </button>
            </div>

            <p className="text-xs text-gray-500 leading-normal">
              Your payments are held in premium timber merchant escrow. Funds are released to verified manufacturers only upon certified delivery.
            </p>

            <div className="flex flex-col gap-3 mt-1">
              <div>
                <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Customer Full Name</label>
                <input
                  type="text"
                  value={checkoutName}
                  onChange={(e) => setCheckoutName(e.target.value)}
                  className="w-full bg-timber-cream/50 border border-timber-teak/15 rounded-xl px-3 py-2.5 text-xs text-timber-dark"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={checkoutPhone}
                  onChange={(e) => setCheckoutPhone(e.target.value)}
                  className="w-full bg-timber-cream/50 border border-timber-teak/15 rounded-xl px-3 py-2.5 text-xs text-timber-dark"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Shipping Estate Location Coordinates</label>
                <textarea
                  rows={2}
                  value={checkoutAddress}
                  onChange={(e) => setCheckoutAddress(e.target.value)}
                  className="w-full bg-timber-cream/50 border border-timber-teak/15 rounded-xl p-3 text-xs text-timber-dark leading-snug"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Select Escrow Gateway Mode</label>
                <select
                  value={checkoutPayment}
                  onChange={(e) => setCheckoutPayment(e.target.value)}
                  className="w-full bg-timber-cream/50 border border-timber-teak/15 rounded-xl px-3 py-2.5 text-xs text-timber-dark"
                >
                  <option value="UPI (PhonePe)">BHIM UPI Gateway - Instant PhonePe/GPay</option>
                  <option value="Stripe (Credit Card)">Stripe - Visa/Mastercard Global Escrow</option>
                  <option value="Cash on Delivery">Cash on Delivery (Standard COD Surcharge)</option>
                </select>
              </div>

              {/* Dynamic pricing confirmation */}
              <div className="bg-timber-cream rounded-2xl p-4 mt-2 text-xs font-mono text-timber-mahogany flex justify-between items-center border border-timber-teak/10">
                <div>
                  <span className="opacity-60 block text-[10px]">TOTAL ESCROW OUTLAY:</span>
                  <span className="font-display font-extrabold text-base text-amber-700">₹{grandTotal.toLocaleString()}</span>
                </div>
                <div className="text-right text-[10px]">
                  <span>18% standard GST and cargo logistics included</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="bg-timber-cream hover:bg-timber-oak/20 py-3 rounded-xl text-xs font-semibold transition-colors"
                disabled={isPaying}
              >
                Cancel Checkout
              </button>
              <button
                id="btn-confirm-checkout-action"
                onClick={handleConfirmCheckout}
                className="bg-amber-600 hover:bg-timber-mahogany text-white py-3 rounded-xl text-xs font-display font-bold transition-all flex items-center justify-center gap-2"
                disabled={isPaying}
              >
                {isPaying ? "Summoning Escrow API..." : "Authorize Escrow Outflow"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Showcase Receipt */}
      {latestInvoice && (
        <div id="invoice-modal-backdrop" className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div id="invoice-modal animate-in zoom-in-95 duration-200" className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setLatestInvoice(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-timber-dark"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-dashed border-timber-mahogany/20 pb-4 text-center mt-2">
              <div className="w-12 h-12 bg-timber-teak/10 text-timber-teak rounded-full flex items-center justify-center mx-auto mb-2">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-display font-extrabold text-base text-timber-mahogany">Order Receipt Authorized</h4>
              <p className="text-[10px] text-gray-500 mt-1 font-mono">Invoice ID: {latestInvoice.id} • {new Date(latestInvoice.date).toLocaleDateString()}</p>
            </div>

            <div className="py-4 flex flex-col gap-3 text-xs font-mono">
              <div className="flex justify-between border-b pb-2">
                <span className="opacity-65">Billed Estate User:</span>
                <span className="font-bold text-timber-dark">{latestInvoice.customerName}</span>
              </div>

              <div>
                <span className="opacity-65 block mb-1">Purchased Timber Masterpieces:</span>
                <div className="flex flex-col gap-1.5 bg-timber-cream/40 p-2.5 rounded-xl border">
                  {latestInvoice.products.map((item, idx) => (
                    <div key={idx} className="flex justify-between leading-normal text-[11px]">
                      <span className="truncate max-w-[200px]">{item.productName} ({item.variant})</span>
                      <span className="font-bold text-timber-dark">Qty {item.quantity} • ₹{item.price?.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between">
                <span className="opacity-65">Escrow Gateway status:</span>
                <span className="bg-emerald-500/10 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">SUCCESS ({latestInvoice.paymentStatus})</span>
              </div>

              <div className="flex justify-between">
                <span className="opacity-65">Logistics Status:</span>
                <span className="font-bold text-timber-dark">{latestInvoice.shippingStatus}</span>
              </div>

              <div className="flex justify-between border-t border-dashed border-timber-mahogany/20 pt-3 text-sm font-display font-bold">
                <span className="text-timber-mahogany">Paid Gross Outlay:</span>
                <span className="text-amber-800 text-base">₹{latestInvoice.totalAmount?.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {/* PDF simulation download */}
              <a
                href={`data:text/plain;charset=utf-8,${encodeURIComponent(JSON.stringify(latestInvoice, null, 2))}`}
                download={`WoodCraft_Invoice_${latestInvoice.id}.json`}
                className="bg-timber-mahogany hover:bg-timber-teak text-white w-full py-3 rounded-xl text-xs font-display font-bold transition-all text-center flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download certified PDF Invoice-Cert
              </a>
              <button
                onClick={() => setLatestInvoice(null)}
                className="bg-timber-cream hover:bg-timber-oak/10 text-timber-mahogany w-full py-2.5 rounded-xl text-xs font-semibold text-center"
              >
                Back To Showroom
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Detail Modal featuring rotational 3D AR Simulator & reviews */}
      {selectedProduct && (
        <div id="product-detail-modal-backdrop" className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div id="product-detail-modal" className="w-full max-w-4xl bg-white rounded-3xl p-6 shadow-2xl border border-timber-teak/10 relative my-8 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => {
                setSelectedProduct(null);
                setShowArView(false);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-timber-dark p-1.5 rounded-full hover:bg-timber-cream transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Column: Image Stack / AR Model viewer */}
              <div className="flex flex-col gap-4">
                <div className="h-80 bg-timber-cream rounded-2xl overflow-hidden relative border border-timber-teak/10 flex items-center justify-center">
                  
                  {showArView ? (
                    /* Immersive AR 360 viewer simulator */
                    <div className="absolute inset-0 bg-timber-dark/95 flex flex-col items-center justify-center p-4 text-white text-center">
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-timber-brass/25 text-timber-brass border border-timber-brass/35 text-[9px] font-mono px-2 py-0.5 rounded-full animate-pulse">
                        <Sparkles className="w-3 h-3" />
                        <span>INTERACTIVE 3D COMPASS</span>
                      </div>

                      <div className="w-56 h-56 relative perspective-1000 flex items-center justify-center mt-3">
                        <img
                          src={selectedProduct.images[0]}
                          alt={selectedProduct.name}
                          style={{ transform: `rotateY(${arRotValue}deg)` }}
                          className="w-48 h-48 object-cover rounded-2xl transition-transform duration-100 shadow-2xl ring-2 ring-timber-brass/30"
                        />
                      </div>

                      <div className="w-full max-w-xs mt-4">
                        <label className="text-[10px] font-mono opacity-80 flex justify-between mb-1 text-timber-cream">
                          <span>Solder Joint Perspective Angle:</span>
                          <span className="font-bold text-timber-brass">{arRotValue}°</span>
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="360"
                          value={arRotValue}
                          onChange={(e) => setArRotValue(Number(e.target.value))}
                          className="w-full accent-timber-brass"
                        />
                      </div>
                      <p className="text-[9px] text-gray-400 max-w-xs mt-2 leading-relaxed">
                        Drag slider to inspect structural mortise interlocking back dowels.
                      </p>
                    </div>
                  ) : (
                    /* Normal product image view with hover zoom */
                    <img
                      src={selectedProduct.images[0]}
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover select-none"
                    />
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setShowArView(false)}
                    className={`p-2.5 rounded-xl text-[10px] font-mono font-bold uppercase transition-all border ${
                      !showArView 
                        ? "bg-timber-mahogany text-white border-timber-mahogany" 
                        : "bg-timber-cream/80 text-timber-dark border-transparent hover:bg-timber-oak/10"
                    }`}
                  >
                    Gallery Image
                  </button>

                  <button
                    onClick={() => {
                      setShowArView(true);
                      setArRotValue(45);
                    }}
                    className={`p-2.5 rounded-xl text-[10px] font-mono font-bold uppercase transition-all border ${
                      showArView 
                        ? "bg-timber-mahogany text-white border-timber-mahogany" 
                        : "bg-timber-cream/80 text-timber-dark border-transparent hover:bg-timber-oak/10"
                    }`}
                  >
                    3D 360° Rotator
                  </button>

                  <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-center flex flex-col justify-center leading-tight">
                    <span className="text-[9px] font-sans font-bold text-amber-800 uppercase block">Cam Preview</span>
                    <span className="text-[8px] font-mono text-gray-500">Iframe Safe AR</span>
                  </div>
                </div>

                {/* Video URL section */}
                {selectedProduct.videoUrl && (
                  <div className="bg-timber-cream/60 p-3.5 rounded-2xl border flex items-center gap-3 mt-1">
                    <div className="w-10 h-10 rounded-xl bg-timber-teak/15 flex items-center justify-center shrink-0">
                      <Star className="w-5 h-5 text-timber-teak fill-timber-teak" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-timber-dark">Artisan Chiseling Video</h5>
                      <p className="text-[9px] text-gray-500">Watch the actual woodcarving of Jodhpur workshop.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Descriptions & Details tab info */}
              <div className="flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-timber-teak uppercase tracking-widest bg-timber-cream p-1 px-2.5 rounded-full inline-block mb-2">
                    {selectedProduct.woodType}
                  </span>
                  
                  <h3 className="font-display font-extrabold text-xl text-timber-dark mb-1">
                    {selectedProduct.name}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="flex items-center gap-0.5 text-xs text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {selectedProduct.rating}
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">{selectedProduct.reviewsCount} verified reviews</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-timber-teak font-mono uppercase bg-timber-brass/15 px-2 py-0.5 rounded font-black">
                      {selectedProduct.stock > 0 ? `${selectedProduct.stock} Left In Stock` : "BORE-FREE CURED BACKORDER"}
                    </span>
                  </div>

                  <div className="border-b border-timber-mahogany/10 flex gap-4 text-xs mb-4">
                    {["desc", "specs", "reviews"].map((t) => (
                      <button
                        key={t}
                        onClick={() => setActiveTabProduct(t as any)}
                        className={`pb-2 uppercase tracking-wide font-extrabold transition-all border-b-2 capitalize ${
                          activeTabProduct === t
                            ? "border-timber-mahogany text-timber-dark"
                            : "border-transparent text-gray-400 hover:text-timber-mahogany"
                        }`}
                      >
                        {t === "desc" ? "Heirloom Description" : t === "specs" ? "Wood Specifications" : "Artisan Reviews"}
                      </button>
                    ))}
                  </div>

                  {/* Tab contents */}
                  <div className="h-44 overflow-y-auto pr-2 text-xs leading-relaxed text-timber-dark/80">
                    {activeTabProduct === "desc" && (
                      <p>{selectedProduct.description}</p>
                    )}

                    {activeTabProduct === "specs" && (
                      <div className="flex flex-col gap-2 font-mono">
                        <div className="flex justify-between border-b pb-1">
                          <span className="text-gray-400">Harvest Dimensions:</span>
                          <span className="font-bold text-timber-dark">{selectedProduct.dimensions}</span>
                        </div>
                        <div className="flex justify-between border-b pb-1">
                          <span className="text-gray-400">Timber Hardness Rating:</span>
                          <span className="font-bold text-timber-dark">Janka Standard 4,200 lbf</span>
                        </div>
                        <div className="flex justify-between border-b pb-1">
                          <span className="text-gray-400">Seller Artisan Loft:</span>
                          <span className="font-bold text-timber-teak">{selectedProduct.sellerName}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 block mb-1">Key Joint Features:</span>
                          <div className="flex flex-wrap gap-1.5 mt-0.5">
                            {selectedProduct.features?.map((f, i) => (
                              <span key={i} className="bg-timber-cream text-timber-dark border text-[9px] px-2 py-0.5 rounded-full font-sans">
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTabProduct === "reviews" && (
                      <div className="flex flex-col gap-3">
                        {reviews.filter(r => r.productId === selectedProduct.id).length === 0 ? (
                          <p className="text-gray-400 italic font-sans">No reviews submitted on this wood configuration yet. Be the first to share your estate review!</p>
                        ) : (
                          reviews.filter(r => r.productId === selectedProduct.id).map((r, i) => (
                            <div key={i} className="bg-timber-cream/45 p-2.5 rounded-xl border flex flex-col gap-1 text-[11px]">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-timber-dark">{r.customerName}</span>
                                <span className="text-[9px] text-gray-400 font-mono">{r.date}</span>
                              </div>
                              <div className="flex gap-0.5 text-amber-500 text-[10px]">
                                {Array.from({ length: r.rating }).map((_, j) => (
                                  <Star key={j} className="w-3 h-3 fill-current text-amber-500" />
                                ))}
                              </div>
                              <p className="text-gray-600 mt-1 italic leading-snug">"{r.comment}"</p>
                            </div>
                          ))
                        )}

                        {/* Add Review inline form */}
                        <form onSubmit={handleSubmitReviewReview} className="border-t pt-3 mt-2 flex flex-col gap-2">
                          <span className="font-bold text-timber-dark text-[10px] uppercase">Leave Rating & Review</span>
                          <div className="flex gap-4 items-center">
                            <div className="flex gap-1 text-amber-500">
                              {[1, 2, 3, 4, 5].map((num) => (
                                <button
                                  type="button"
                                  key={num}
                                  onClick={() => setReviewRating(num)}
                                  className="focus:outline-none hover:scale-110 transition-transform"
                                >
                                  <Star className={`w-4 h-4 ${reviewRating >= num ? "fill-amber-500 text-amber-500" : "text-gray-300"}`} />
                                </button>
                              ))}
                            </div>
                            <span className="text-[10px] text-gray-500">Click stars to evaluate</span>
                          </div>

                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Write your review comments (materials details, joint sturdiness)..."
                              value={reviewComment}
                              onChange={(e) => setReviewComment(e.target.value)}
                              className="flex-1 bg-timber-cream rounded-xl px-3 py-2 text-[11px] focus:outline-none focus:border-timber-brass"
                              required
                            />
                            <button
                              type="submit"
                              className="bg-timber-mahogany hover:bg-timber-teak text-white px-3 py-2 rounded-xl text-[11px] font-bold"
                            >
                              Post
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                  </div>

                  {/* Variants Selector */}
                  <div className="mt-4">
                    <label className="text-[10px] uppercase font-mono text-gray-400 block mb-1.5">Select finish Variant</label>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProduct.variants?.map((v, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedVariant(v)}
                          className={`text-[10px] font-sans px-3 py-1.5 rounded-xl border font-semibold ${
                            selectedVariant === v || (selectedVariant === "" && i === 0)
                              ? "bg-timber-teak text-white border-timber-teak shadow-sm"
                              : "bg-timber-cream text-timber-dark border-timber-teak/10 hover:bg-timber-oak/10"
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Confirm Action Outlay */}
                <div className="mt-6 border-t pt-5 border-timber-mahogany/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 line-through">₹{selectedProduct.originalPrice?.toLocaleString()}</span>
                    <h5 className="font-display font-extrabold text-lg text-timber-mahogany leading-tight">
                      ₹{selectedProduct.price?.toLocaleString()}
                    </h5>
                    <span className="text-[9px] text-emerald-600 font-mono block">18% standard GST and cargo logistics computed</span>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => addToCartHelper(selectedProduct)}
                      className="bg-timber-mahogany hover:bg-timber-teak text-white px-5 py-3 rounded-xl text-xs font-display font-bold transition-all hover:scale-102 flex items-center gap-1.5"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add Showroom Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comparison Modal Matrix */}
      {showCompareModal && (
        <div id="compare-modal-backdrop" className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div id="compare-modal animate-in zoom-in-95 duration-200" className="w-full max-w-3xl bg-white rounded-3xl p-6 shadow-2xl border border-timber-teak/10 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-timber-brass animate-spin-slow" />
                <h4 className="font-display font-extrabold text-base text-timber-dark">
                  Authentic Timber Comparison Matrix
                </h4>
              </div>
              <button onClick={() => {
                setShowCompareModal(false);
                setCompareList([]);
              }}>
                <X className="w-5 h-5 text-gray-400 hover:text-timber-dark" />
              </button>
            </div>

            <p className="text-xs text-gray-500 leading-normal">
              Compare different woodcarvings, dimensions, joints, and prices directly to assess best structural fitting for your estate rooms.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
              {compareList.map((p) => (
                <div key={p.id} className="bg-timber-cream/40 p-4 rounded-2xl border border-timber-teak/10 relative">
                  <button 
                    onClick={() => setCompareList(prev => prev.filter(item => item.id !== p.id))}
                    className="absolute top-2 right-2 bg-white text-gray-400 hover:text-red-500 rounded-full p-1 border shadow-xs"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>

                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-32 object-cover rounded-xl border mb-3"
                  />
                  
                  <h5 className="font-display font-bold text-xs text-timber-dark mb-1 leading-tight line-clamp-1">{p.name}</h5>
                  <span className="text-[9px] font-mono uppercase bg-amber-50 text-amber-800 border px-1.5 py-0.5 rounded inline-block mb-3">{p.woodType}</span>

                  <div className="flex flex-col gap-1.5 text-[10px] font-mono text-timber-mahogany">
                    <div className="flex justify-between border-b pb-0.5">
                      <span>Rate:</span>
                      <span className="font-bold">₹{p.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-b pb-0.5">
                      <span>Rating:</span>
                      <span className="font-bold">★ {p.rating}</span>
                    </div>
                    <div className="flex justify-between border-b pb-0.5">
                      <span>Stock Status:</span>
                      <span>{p.stock} units</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[9px]">Jointing System:</span>
                      <p className="font-sans text-[9px] border-l-2 border-timber-teak pl-1 italic leading-tight text-gray-600">Mortise-and-Tenon dowels</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setCompareList([])}
                className="bg-timber-cream hover:bg-timber-oak/10 text-timber-mahogany px-5 py-2.5 rounded-xl text-xs font-semibold"
              >
                Clear Matrix
              </button>
              <button
                onClick={() => setShowCompareModal(false)}
                className="bg-timber-mahogany hover:bg-timber-teak text-white px-5 py-2.5 rounded-xl text-xs font-display font-medium"
              >
                Back To Showroom
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
