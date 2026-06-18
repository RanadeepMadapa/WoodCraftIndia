import React, { useState } from "react";
import { 
  Plus, Edit, Trash2, ArrowUpRight, DollarSign, Package, ShoppingBag, Percent, 
  Upload, FileText, CheckCircle2, TrendingUp, Sparkles, CreditCard, HelpCircle, X
} from "lucide-react";
import { Product, SellerProfile, Coupon } from "../types";

interface SellerDashboardProps {
  products: Product[];
  coupons: Coupon[];
  allSellers: SellerProfile[];
  onAddProduct: (prod: any) => void;
  onEditProduct: (id: string, prod: any) => void;
  onDeleteProduct: (id: string) => void;
  onAddCoupon: (c: any) => void;
  onUpdateSellerKYC: (sellerId: string, status: "Pending" | "Approved") => void;
}

export default function SellerDashboard({
  products,
  coupons,
  allSellers,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onAddCoupon,
  onUpdateSellerKYC
}: SellerDashboardProps) {
  // Demo Active Seller ID
  const activeSellerId = "sell-1";
  const activeSeller = allSellers.find(s => s.id === activeSellerId) || allSellers[0];

  // Selected Active Tab
  const [activeTab, setActiveTab] = useState<"analytics" | "inventory" | "coupons" | "kyc">("analytics");

  // Add/Edit Product Modal & states
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form states for Products
  const [prodName, setProdName] = useState("");
  const [prodCategory, setProdCategory] = useState<"Furniture" | "Construction Wood" | "Decor">("Furniture");
  const [prodSub, setProdSub] = useState("Wooden Beds");
  const [prodWood, setProdWood] = useState<any>("Teak (Sagan)");
  const [prodPrice, setProdPrice] = useState(25000);
  const [prodOriginal, setProdOriginal] = useState(35500);
  const [prodStock, setProdStock] = useState(8);
  const [prodDesc, setProdDesc] = useState("");
  const [prodDims, setProdDims] = useState("72 W x 78 L x 45 H inches");
  const [prodImg, setProdImg] = useState("https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&auto=format&fit=crop&q=80");
  const [prodVariantsString, setProdVariantsString] = useState("Natural Finish, Warm Oak Stain");
  const [prodFeaturesString, setProdFeaturesString] = useState("Matured Teak Core, Mortise Wood Joints");

  // Coupon Creator forms
  const [couponCode, setCouponCode] = useState("");
  const [couponType, setCouponType] = useState<"Percentage" | "Fixed">("Percentage");
  const [couponVal, setCouponVal] = useState(15);
  const [couponMinOrder, setCouponMinOrder] = useState(15000);
  const [couponExp, setCouponExp] = useState("2026-11-30");
  const [couponDesc, setCouponDesc] = useState("");

  // KYC upload simulation
  const [panCardInp, setPanCardInp] = useState(activeSeller?.kycDocs?.panCard || "");
  const [gstinInp, setGstinInp] = useState(activeSeller?.kycDocs?.gstin || "");
  const [kycFileAttached, setKycFileAttached] = useState(false);
  const [kycSuccessMsg, setKycSuccessMsg] = useState("");

  // Withdraw cash state handles
  const [withdrawAmount, setWithdrawAmount] = useState(20000);
  const [withdrawStatusMsg, setWithdrawStatusMsg] = useState("");

  // Products belonging purely to this specific active vendor
  const sellerProducts = products.filter(p => p.sellerId === activeSellerId);

  // Compute stats of active vendor
  const grossSales = activeSeller?.balance || 0;
  const itemsInStock = sellerProducts.reduce((sum, p) => sum + p.stock, 0);

  // Open modal for editing
  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setProdName(p.name);
    setProdCategory(p.category);
    setProdSub(p.subCategory);
    setProdWood(p.woodType);
    setProdPrice(p.price);
    setProdOriginal(p.originalPrice);
    setProdStock(p.stock);
    setProdDesc(p.description);
    setProdDims(p.dimensions);
    setProdImg(p.images[0]);
    setProdVariantsString(p.variants?.join(", ") || "");
    setProdFeaturesString(p.features?.join(", ") || "");
    setShowProductModal(true);
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setProdName("");
    setProdCategory("Furniture");
    setProdSub("Sofa Sets");
    setProdWood("Teak (Sagan)");
    setProdPrice(18000);
    setProdOriginal(24000);
    setProdStock(5);
    setProdDesc("Handcrafted by local carpenters. Exquisite finish with deep grains preservation.");
    setProdDims("36 W x 36 L x 30 H inches");
    setProdImg("https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80");
    setProdVariantsString("Classic Polish, Dark Walnut Finish");
    setProdFeaturesString("Zero Chemical Wax, Hidden Mortise Braces");
    setShowProductModal(true);
  };

  // Submit product addition/modification
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: prodName,
      category: prodCategory,
      subCategory: prodSub,
      woodType: prodWood,
      price: Number(prodPrice),
      originalPrice: Number(prodOriginal),
      stock: Number(prodStock),
      description: prodDesc,
      dimensions: prodDims,
      images: [prodImg],
      variants: prodVariantsString.split(",").map(v => v.trim()).filter(Boolean),
      features: prodFeaturesString.split(",").map(f => f.trim()).filter(Boolean),
      sellerId: activeSellerId,
      sellerName: activeSeller?.storeName,
      rating: editingProduct ? editingProduct.rating : 5.0,
      reviewsCount: editingProduct ? editingProduct.reviewsCount : 0
    };

    if (editingProduct) {
      try {
        const r = await fetch(`/api/products/${editingProduct.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const d = await r.json();
        if (d.success) {
          onEditProduct(editingProduct.id, d.product);
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      try {
        const r = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const d = await r.json();
        if (d.success) {
          onAddProduct(d.product);
        }
      } catch (err) {
        console.error(err);
      }
    }
    setShowProductModal(false);
  };

  // Delete product call to back
  const handleDeleteProductHelper = async (id: string) => {
    if (!window.confirm("Are you absolutely sure you want to remove this wooden masterpiece listing from storefront?")) return;
    try {
      const resp = await fetch(`/api/products/${id}`, {
        method: "DELETE"
      });
      const d = await resp.json();
      if (d.success) {
        onDeleteProduct(id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Create new merchant promocode coupon
  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    const payload = {
      code: couponCode.trim().toUpperCase(),
      discountType: couponType,
      value: Number(couponVal),
      minOrder: Number(couponMinOrder),
      expiry: couponExp,
      description: couponDesc || `${couponVal}% Off on woodcraft orders`
    };

    onAddCoupon(payload);
    setCouponCode("");
    setCouponDesc("");
    alert(`Success: Promocode ${payload.code} is now active across entire buyer checkout portals.`);
  };

  // Simulate KYC submit docs
  const handleUploadKycSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!panCardInp.trim() || !gstinInp.trim()) {
      alert("Please provide both valid PAN Card and GSTIN coordinates.");
      return;
    }
    
    // update status to pending on server
    onUpdateSellerKYC(activeSellerId, "Pending");
    setKycSuccessMsg("KYC paperwork details with certified PDF attachments uploaded successfully. Admin review is pending.");
    setTimeout(() => setKycSuccessMsg(""), 6000);
  };

  // Withdraw cash trigger
  const handleWithdrawRequest = () => {
    if (withdrawAmount <= 0 || withdrawAmount > grossSales) {
      setWithdrawStatusMsg("Error: Amount cannot exceed active withdrawable escrow balance.");
      return;
    }
    setWithdrawStatusMsg(`Withdrawal of ₹${withdrawAmount.toLocaleString()} authorized to your linked bank account. Settle window: 24 Business Hours.`);
    setTimeout(() => setWithdrawStatusMsg(""), 6000);
  };

  return (
    <div id="seller-dashboard-root" className="max-w-7xl mx-auto px-6 sm:px-8 mt-12 mb-20">
      
      {/* Upper Store Profile Banner */}
      <div className="bg-timber-mahogany rounded-[36px] p-8 text-timber-cream relative overflow-hidden shadow-xl mb-10 border border-timber-teak/10">
        <div className="absolute inset-0 z-0 opacity-15">
          <img
            src={activeSeller?.banner}
            alt="Timber craft banner"
            className="w-full h-full object-cover filter blur-xs"
          />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src={activeSeller?.logo}
              alt={activeSeller?.storeName}
              className="w-16 h-16 rounded-full border-2 border-timber-brass object-cover shrink-0 bg-white"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono tracking-widest text-timber-brass uppercase">Elite Carpentry Hub</span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                  activeSeller?.kycStatus === "Approved" 
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "bg-amber-500/20 text-amber-300"
                }`}>
                  ID: {activeSeller?.kycStatus} Seller
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl text-white mt-1">
                {activeSeller?.storeName}
              </h1>
              <p className="text-xs text-gray-300 mt-1">
                Manage owner: <strong className="text-white">{activeSeller?.ownerName}</strong> • {activeSeller?.address}
              </p>
            </div>
          </div>

          <div className="flex gap-3 mt-4 md:mt-0">
            <button
              id="btn-seller-add-prod"
              onClick={handleOpenAdd}
              className="bg-timber-brass hover:bg-white text-timber-mahogany hover:text-timber-dark px-5 py-3 rounded-xl text-xs font-display font-extrabold transition-all flex items-center gap-1.5 shadow-md hover:scale-103"
            >
              <Plus className="w-4 h-4" />
              Launch Timber Masterpiece
            </button>
          </div>
        </div>
      </div>

      {/* Seller Navigation Tabs */}
      <div className="flex border-b border-timber-mahogany/10 gap-6 text-xs mb-8">
        {[
          { tabId: "analytics", label: "Business Analytics Overview", icon: TrendingUp },
          { tabId: "inventory", label: "Active Timber Inventory", icon: Package },
          { tabId: "coupons", label: "Merchant Coupon Engine", icon: Percent },
          { tabId: "kyc", label: "KYC Estate Paperwork", icon: FileText }
        ].map((tabConfig) => (
          <button
            key={tabConfig.tabId}
            onClick={() => setActiveTab(tabConfig.tabId as any)}
            className={`pb-3 font-semibold transition-all flex items-center gap-1.5 border-b-2 uppercase tracking-wide ${
              activeTab === tabConfig.tabId
                ? "border-timber-mahogany text-timber-dark font-extrabold"
                : "border-transparent text-gray-400 hover:text-timber-mahogany"
            }`}
          >
            <tabConfig.icon className="w-4 h-4" />
            <span>{tabConfig.label}</span>
          </button>
        ))}
      </div>

      {/* Tab CONTENT Viewports */}

      {/* 1. Analytics & Sales */}
      {activeTab === "analytics" && (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Stat Box 1 */}
            <div className="bg-white rounded-3xl p-6 border border-timber-teak/10 premium-card-shadow flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-gray-400 block uppercase">Withdrawable Escrow balance</span>
                <h3 className="font-display font-extrabold text-2xl text-timber-mahogany mt-1.5">
                  ₹{grossSales.toLocaleString()}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-amber-600 font-bold" />
              </div>
            </div>

            {/* Stat Box 2 */}
            <div className="bg-white rounded-3xl p-6 border border-timber-teak/10 premium-card-shadow flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-gray-400 block uppercase">Active Masterpiece listings</span>
                <h3 className="font-display font-extrabold text-2xl text-timber-mahogany mt-1.5">
                  {sellerProducts.length} items
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-timber-teak/10 flex items-center justify-center">
                <Package className="w-6 h-6 text-timber-teak" />
              </div>
            </div>

            {/* Stat Box 3 */}
            <div className="bg-white rounded-3xl p-6 border border-timber-teak/10 premium-card-shadow flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-gray-400 block uppercase">Logistics stock reserves</span>
                <h3 className="font-display font-extrabold text-2xl text-timber-mahogany mt-1.5">
                  {itemsInStock} units
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>

          {/* Monthly Sales Graph (Custom Premium SVG visual representation) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2 bg-white rounded-[32px] p-6 border border-timber-teak/10 premium-card-shadow">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-display font-bold text-sm tracking-wide text-timber-mahogany uppercase">Escrow Revenue Stream (2026)</h3>
                  <p className="text-[11px] text-gray-400">Aggregated monthly transactions release</p>
                </div>
                <span className="bg-timber-brass/15 text-charcoal text-[10px] font-mono px-2.5 py-1 rounded font-bold">
                  +18.4% YoY Growth
                </span>
              </div>

              {/* GORGEOUS LUXURY CUSTOM SVG GRAPH */}
              <div className="h-64 w-full relative">
                <svg className="w-full h-full" viewBox="0 0 600 220" xmlns="http://www.w3.org/2000/svg">
                  {/* Grid Lines */}
                  <line x1="40" y1="20" x2="580" y2="20" stroke="#f0e9dc" strokeWidth="1" />
                  <line x1="40" y1="70" x2="580" y2="70" stroke="#f0e9dc" strokeWidth="1" />
                  <line x1="40" y1="120" x2="580" y2="120" stroke="#f0e9dc" strokeWidth="1" />
                  <line x1="40" y1="170" x2="580" y2="170" stroke="#f0e9dc" strokeWidth="1" />
                  
                  {/* Fill Area Gradient under Revenue Line */}
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ae6e43" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#ae6e43" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Area fill path */}
                  <path
                    d="M 40 170 Q 130 140 220 160 T 400 60 T 580 40 L 580 170 Z"
                    fill="url(#chartGrad)"
                  />
                  
                  {/* Line pathway */}
                  <path
                    d="M 40 170 Q 130 140 220 160 T 400 60 T 580 40"
                    fill="none"
                    stroke="#471e16"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Nodes values */}
                  <circle cx="40" cy="170" r="5" fill="#d4af37" stroke="#471e16" strokeWidth="2" />
                  <circle cx="220" cy="160" r="5" fill="#d4af37" stroke="#471e16" strokeWidth="2" />
                  <circle cx="400" cy="60" r="6" fill="#d4af37" stroke="#471e16" strokeWidth="2" />
                  <circle cx="580" cy="40" r="6" fill="#d4af37" stroke="#471e16" strokeWidth="2" />

                  {/* Horizontal Labels */}
                  <text x="40" y="195" fill="#ae6e43" fontSize="10" fontFamily="monospace" textAnchor="middle">Mar</text>
                  <text x="130" y="195" fill="#ae6e43" fontSize="10" fontFamily="monospace" textAnchor="middle">Apr</text>
                  <text x="220" y="195" fill="#ae6e43" fontSize="10" fontFamily="monospace" textAnchor="middle">May</text>
                  <text x="400" y="195" fill="#ae6e43" fontSize="10" fontFamily="monospace" textAnchor="middle">Jun</text>
                  <text x="580" y="195" fill="#ae6e43" fontSize="10" fontFamily="monospace" textAnchor="middle">Jul</text>

                  {/* Vertical Surcharges Labels */}
                  <text x="32" y="174" fill="#ae6e43" fontSize="9" fontFamily="monospace" textAnchor="end">₹10K</text>
                  <text x="32" y="124" fill="#ae6e43" fontSize="9" fontFamily="monospace" textAnchor="end">₹50K</text>
                  <text x="32" y="74" fill="#ae6e43" fontSize="9" fontFamily="monospace" textAnchor="end">₹100K</text>
                  <text x="32" y="24" fill="#ae6e43" fontSize="9" fontFamily="monospace" textAnchor="end">₹200K</text>
                </svg>
              </div>
            </div>

            <div className="bg-white rounded-[32px] p-6 border border-timber-teak/10 premium-card-shadow flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-sm tracking-wide text-timber-mahogany uppercase mb-4">
                  Escrow Revenue Payout
                </h3>
                <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                  Transfer cleared woodcraft sales directly to your designated Jodhpur/Dharwad business current bank account securely.
                </p>

                <div className="flex flex-col gap-3">
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 uppercase">Payout Amount (INR)</label>
                    <input
                      type="number"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                      className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl px-3 py-2.5 text-xs font-bold font-mono"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-mono">Linked Escrow Bank details:</span>
                    <span className="text-xs font-semibold text-timber-mahogany block mt-1">STATE BANK OF INDIA - IFSC SBIN000XXXX</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  onClick={handleWithdrawRequest}
                  className="w-full bg-timber-mahogany hover:bg-timber-teak text-white py-3 rounded-xl text-xs font-display font-bold transition-all"
                >
                  Initiate Bank Settling Trans
                </button>
                {withdrawStatusMsg && (
                  <p className="text-[10px] font-mono text-emerald-600 mt-2 text-center leading-normal">
                    {withdrawStatusMsg}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Active Inventory Manager */}
      {activeTab === "inventory" && (
        <div className="bg-white rounded-[32px] p-6 border border-timber-teak/10 premium-card-shadow">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-display font-bold text-sm tracking-wide text-timber-mahogany uppercase">Products Catalog Inventory</h3>
              <p className="text-xs text-gray-500">Edit features, variants and maintain stock of listings</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans min-w-[700px]">
              <thead>
                <tr className="border-b bg-timber-cream/50 text-timber-mahogany font-mono text-[10px] uppercase">
                  <th className="p-4">Timber Product</th>
                  <th className="p-4">Species</th>
                  <th className="p-4">Reserves</th>
                  <th className="p-4">Standard Rate</th>
                  <th className="p-4">Reviews Count</th>
                  <th className="p-4 text-right">Inventory Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y text-timber-dark">
                {sellerProducts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center p-8 text-gray-400 italic">No products launched yet. Click "Launch Timber Masterpiece" to build listings.</td>
                  </tr>
                ) : (
                  sellerProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-timber-cream/30">
                      <td className="p-4 flex items-center gap-3 font-semibold text-timber-mahogany">
                        <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded-lg border border-timber-teak/15" />
                        <span className="truncate max-w-[240px] block">{p.name}</span>
                      </td>
                      <td className="p-4 uppercase font-mono text-[10px] text-amber-800">{p.woodType}</td>
                      <td className="p-4 font-mono font-bold">{p.stock} units</td>
                      <td className="p-4 font-mono font-extrabold text-timber-mahogany">₹{p.price.toLocaleString()}</td>
                      <td className="p-4">{p.rating} ★ ({p.reviewsCount})</td>
                      <td className="p-4 text-right">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => handleOpenEdit(p)}
                            className="p-2 border border-timber-teak/10 rounded-lg hover:bg-timber-teak hover:text-white transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProductHelper(p.id)}
                            className="p-2 border border-red-200 rounded-lg text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. Coupons Engine */}
      {activeTab === "coupons" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-5 bg-white rounded-[32px] p-6 border border-timber-teak/10 premium-card-shadow">
            <h3 className="font-display font-bold text-sm tracking-wide text-timber-mahogany uppercase mb-4">
              Construct Promotional Code
            </h3>

            <form onSubmit={handleCreateCoupon} className="flex flex-col gap-4 text-xs">
              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Coupon Text Code</label>
                <input
                  type="text"
                  placeholder="E.g., CHANDAN50"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl px-3 py-2.5 font-bold font-mono"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1">Reduction Type</label>
                  <select
                    value={couponType}
                    onChange={(e) => setCouponType(e.target.value as any)}
                    className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl p-2"
                  >
                    <option value="Percentage">Percentage %</option>
                    <option value="Fixed">Flat INR (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1">Discount Value</label>
                  <input
                    type="number"
                    value={couponVal}
                    onChange={(e) => setCouponVal(Number(e.target.value))}
                    className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl p-2 font-bold font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Min Order Requirement</label>
                <input
                  type="number"
                  value={couponMinOrder}
                  onChange={(e) => setCouponMinOrder(Number(e.target.value))}
                  className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl p-2 font-bold font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Expiry Date</label>
                <input
                  type="date"
                  value={couponExp}
                  onChange={(e) => setCouponExp(e.target.value)}
                  className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl p-2 font-bold"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Public Display description</label>
                <textarea
                  rows={2}
                  placeholder="Get Flat discount on classic Sandalwood Pooja temple setups..."
                  value={couponDesc}
                  onChange={(e) => setCouponDesc(e.target.value)}
                  className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl p-2.5 leading-normal"
                />
              </div>

              <button
                type="submit"
                className="bg-timber-teak hover:bg-timber-mahogany text-white py-3 rounded-xl font-display font-bold transition-all shadow-md mt-2"
              >
                Assemble Active Promocode
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[32px] p-6 border border-timber-teak/10 premium-card-shadow">
            <h3 className="font-display font-bold text-sm tracking-wide text-timber-mahogany uppercase mb-4">
              Active Coupons across Showroom
            </h3>
            
            <div className="flex flex-col gap-4">
              {coupons.map((c, i) => (
                <div key={i} className="border border-dashed border-timber-teak/30 rounded-2xl p-4 flex justify-between items-center bg-amber-50/40 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-8 h-8 bg-timber-brass/10 rounded-full" />
                  
                  <div>
                    <span className="font-mono text-xs bg-timber-mahogany text-white font-bold px-3 py-1 rounded-lg">
                      {c.code}
                    </span>
                    <p className="text-xs text-timber-dark mt-2 font-sans font-semibold">
                      {c.description}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5 font-mono">
                      Expiry date: {c.expiry} • Minimum order criteria: ₹{c.minOrder?.toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="text-right shrink-0">
                    <span className="text-amber-800 font-display font-extrabold text-sm block">
                      {c.discountType === "Percentage" ? `${c.value}% Off` : `₹${c.value} Off`}
                    </span>
                    <span className="text-[9px] text-emerald-600 uppercase font-mono block mt-1 font-bold">● Active Store</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. KYC Estate Registry */}
      {activeTab === "kyc" && (
        <div className="bg-white rounded-[32px] p-8 border border-timber-teak/10 premium-card-shadow max-w-2xl mx-auto">
          <div className="text-center pb-6 border-b border-timber-mahogany/10 mb-6">
            <FileText className="w-12 h-12 text-timber-teak mx-auto mb-3" />
            <h3 className="font-display font-bold text-lg text-timber-mahogany">Seller Compliance Estate KYC</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              Federal law requires furniture estate sellers to specify legal identity, tax registrations, and lumber origin permits.
            </p>
          </div>

          <form onSubmit={handleUploadKycSimulate} className="flex flex-col gap-5 text-xs">
            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-1">
                Lumber estate PAN CARD COORDINATES
              </label>
              <input
                type="text"
                placeholder="E.g., AABCR8934M"
                value={panCardInp}
                onChange={(e) => setPanCardInp(e.target.value)}
                className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl px-3 py-3 font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-1">
                GSTIN registration CERTIFICATE NO
              </label>
              <input
                type="text"
                placeholder="E.g., 08AABCR8934M1ZP"
                value={gstinInp}
                onChange={(e) => setGstinInp(e.target.value)}
                className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl px-3 py-3 font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-1">
                Lumber permit estate verification PDF/IMAGE
              </label>
              
              <div className="border border-dashed border-timber-teak/30 bg-timber-cream/40 rounded-2xl p-6 text-center mt-1 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-timber-cream transition-colors">
                <Upload className="w-8 h-8 text-timber-teak stroke-1" />
                <span className="text-xs font-semibold text-timber-mahogany block">
                  {kycFileAttached ? "Permit_Lumber_Agrade_Estate.pdf attached" : "Click to attach Government compliance PDF file"}
                </span>
                <span className="text-[10px] text-gray-400 block">Maximum size allowed: 10MB</span>
                <input type="file" className="hidden" onChange={() => setKycFileAttached(true)} accept="application/pdf,image/*" />
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="submit"
                className="bg-timber-mahogany hover:bg-timber-teak text-white w-full py-3.5 rounded-xl font-display font-medium transition-all"
              >
                Re-submit Certified Estate Compliance Info
              </button>
              
              {kycSuccessMsg && (
                <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl border border-emerald-200 mt-2 flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{kycSuccessMsg}</span>
                </div>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Edit/Add Masterpiece Product dialog box overlay */}
      {showProductModal && (
        <div id="product-modal-backdrop" className="fixed inset-0 bg-timber-dark/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <form 
            onSubmit={handleSaveProduct}
            id="product-modal animate-in zoom-in-95 duration-200" 
            className="w-full max-w-2xl bg-white rounded-3xl p-6 shadow-2xl border border-timber-teak/10 flex flex-col gap-4 my-8"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h4 className="font-display font-extrabold text-base text-timber-dark">
                  {editingProduct ? "Revise Timber masterpiece Specs" : "Launch certified traditional Masterpiece"}
                </h4>
              </div>
              <button type="button" onClick={() => setShowProductModal(false)}>
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Product Display Title</label>
                <input
                  type="text"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Timber wood type</label>
                <select
                  value={prodWood}
                  onChange={(e) => setProdWood(e.target.value)}
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5"
                >
                  <option value="Teak (Sagan)">Teak (Sagan)</option>
                  <option value="Rosewood (Sheesham)">Rosewood (Sheesham)</option>
                  <option value="Sandalwood">Sandalwood</option>
                  <option value="Mahogany">Mahogany</option>
                  <option value="Pine (Deodar)">Pine (Deodar)</option>
                  <option value="Mango">Mango</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Market Category</label>
                <select
                  value={prodCategory}
                  onChange={(e) => setProdCategory(e.target.value as any)}
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5"
                >
                  <option value="Furniture">Standard Furniture</option>
                  <option value="Construction Wood">Construction wood and Doors</option>
                  <option value="Decor">Exquisite Wall & Pooja Decor</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Subcategory group</label>
                <input
                  type="text"
                  value={prodSub}
                  onChange={(e) => setProdSub(e.target.value)}
                  placeholder="E.g., Wooden Beds, Sofa Sets"
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Standard Selling price (INR)</label>
                <input
                  type="number"
                  value={prodPrice}
                  onChange={(e) => setProdPrice(Number(e.target.value))}
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5 font-bold"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Stripped Original MSRP price</label>
                <input
                  type="number"
                  value={prodOriginal}
                  onChange={(e) => setProdOriginal(Number(e.target.value))}
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Dimensions of block</label>
                <input
                  type="text"
                  value={prodDims}
                  onChange={(e) => setProdDims(e.target.value)}
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Available Reserve Stocks count</label>
                <input
                  type="number"
                  value={prodStock}
                  onChange={(e) => setProdStock(Number(e.target.value))}
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5 font-bold"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Sourcing Image Display URL</label>
                <input
                  type="text"
                  value={prodImg}
                  onChange={(e) => setProdImg(e.target.value)}
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Available Finish Variants (separated by commas)</label>
                <input
                  type="text"
                  value={prodVariantsString}
                  onChange={(e) => setProdVariantsString(e.target.value)}
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Artisan Specs/Joint features (separated by commas)</label>
                <input
                  type="text"
                  value={prodFeaturesString}
                  onChange={(e) => setProdFeaturesString(e.target.value)}
                  className="w-full bg-timber-cream border rounded-xl px-3 py-2.5"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Detailed Description Sourcing details</label>
                <textarea
                  rows={3}
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  className="w-full bg-timber-cream border rounded-xl p-3 leading-normal"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <button
                type="button"
                onClick={() => setShowProductModal(false)}
                className="bg-timber-cream hover:bg-timber-oak/20 py-3 rounded-xl hover:text-timber-mahogany transition-colors text-xs font-semibold"
              >
                Discard Specs
              </button>
              <button
                type="submit"
                className="bg-timber-mahogany hover:bg-timber-teak text-white py-3 rounded-xl text-xs font-display font-medium transition-all"
              >
                {editingProduct ? "Apply revisions specifications" : "Publish Masterpiece storefront"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
