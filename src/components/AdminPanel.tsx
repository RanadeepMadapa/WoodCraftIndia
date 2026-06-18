import React, { useState } from "react";
import { 
  ShieldCheck, AlertTriangle, Check, X, ShieldAlert, Users, Store, BarChart3, 
  Trash2, MessageSquare, Plus, Edit, Sparkles, Filter
} from "lucide-react";
import { Product, SellerProfile, Order, Review } from "../types";

interface AdminPanelProps {
  products: Product[];
  allSellers: SellerProfile[];
  orders: Order[];
  reviews: Review[];
  onUpdateSellerKYC: (sellerId: string, status: "Approved" | "Rejected") => void;
  onBlockSellerAccount: (sellerId: string) => void;
  onAddCategoryBanner: (ban: any) => void;
}

export default function AdminPanel({
  products,
  allSellers,
  orders,
  reviews,
  onUpdateSellerKYC,
  onBlockSellerAccount,
  onAddCategoryBanner
}: AdminPanelProps) {
  // Selected Tabs
  const [activeAdminTab, setActiveAdminTab] = useState<"kyc" | "products" | "merchants" | "category">("kyc");

  // Local simulated accounts database
  const [blockedSellers, setBlockedSellers] = useState<string[]>([]);
  
  // Custom Category Banners simulation
  const [bannersList, setBannersList] = useState([
    {
      id: "ban-1",
      title: "Monsoon Sagwan Wood Clearance Fest",
      description: "Flat ₹5000 off on Jodhpur authentic beds collection",
      category: "Furniture",
      active: true
    },
    {
      id: "ban-2",
      title: "Saharanpur Woodcarving Craft Heritage Spotlight",
      description: "Meet master carver Arjan and browse fragrant temples",
      category: "Decor",
      active: true
    }
  ]);

  // Form states for adding banners
  const [newBanTitle, setNewBanTitle] = useState("");
  const [newBanDesc, setNewBanDesc] = useState("");
  const [newBanCat, setNewBanCat] = useState("Furniture");

  // Stats
  const platformTotalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const platformGrossCommision = Math.round(platformTotalRevenue * 0.05); // 5% marketplace commission fee
  const pendingKYCcount = allSellers.filter(s => s.kycStatus === "Pending").length;

  // Toggle blocking merchant account
  const toggleBlockMerchant = (id: string, name: string) => {
    if (blockedSellers.includes(id)) {
      setBlockedSellers(prev => prev.filter(blockedId => blockedId !== id));
      alert(`Merchant "${name}" has been fully unblocked and verified.`);
    } else {
      const confirmBlock = window.confirm(`Are you sure you want to suspend and block the account of seller "${name}"? All their wooden products will be hidden from buyers.`);
      if (confirmBlock) {
        setBlockedSellers(prev => [...prev, id]);
        onBlockSellerAccount(id);
      }
    }
  };

  // Create customized categories banner
  const handleCreateBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBanTitle.trim()) return;

    const payload = {
      id: "ban-" + Date.now(),
      title: newBanTitle,
      description: newBanDesc || "Promo offer across standard woodcraft items",
      category: newBanCat,
      active: true
    };

    setBannersList(prev => [payload, ...prev]);
    onAddCategoryBanner(payload);
    setNewBanTitle("");
    setNewBanDesc("");
    alert(`Showroom Banner Published: "${payload.title}" is now active in Category lists.`);
  };

  return (
    <div id="admin-panel-root" className="max-w-7xl mx-auto px-6 sm:px-8 mt-12 mb-20 animate-in fade-in duration-300">
      
      {/* Admin Title section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-timber-mahogany/10 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-red-700 uppercase font-bold">Platform Governance Command Deck</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl text-timber-mahogany mt-1">
            WoodCraft India Moderation Panel
          </h1>
        </div>

        <p className="text-xs text-gray-500 max-w-sm font-sans">
          Audit compliance paperwork records, toggle merchant verification statuses, override custom storefront banners, and block fraudulent users.
        </p>
      </div>

      {/* Aggregate Stats bento cluster */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-timber-teak/10 premium-card-shadow flex justify-between items-center">
          <div>
            <span className="text-[9px] font-mono uppercase text-gray-400">Total Marketplace Outflow</span>
            <h4 className="text-xl font-display font-extrabold text-timber-mahogany mt-1">₹{platformTotalRevenue.toLocaleString()}</h4>
          </div>
          <div className="w-10 h-10 bg-timber-teak/10 text-timber-teak rounded-xl flex items-center justify-center font-bold">₹</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-timber-teak/10 premium-card-shadow flex justify-between items-center">
          <div>
            <span className="text-[9px] font-mono uppercase text-gray-400">5% Platform Commission</span>
            <h4 className="text-xl font-display font-extrabold text-amber-700 mt-1">₹{platformGrossCommision.toLocaleString()}</h4>
          </div>
          <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-xl flex items-center justify-center font-bold">%</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-timber-teak/10 premium-card-shadow flex justify-between items-center">
          <div>
            <span className="text-[9px] font-mono uppercase text-gray-400">Total Registered Merchants</span>
            <h4 className="text-xl font-display font-extrabold text-timber-mahogany mt-1">{allSellers.length} stores</h4>
          </div>
          <div className="w-10 h-10 bg-purple-500/10 text-purple-600 rounded-xl flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-timber-teak/10 premium-card-shadow flex justify-between items-center">
          <div>
            <span className="text-[9px] font-mono uppercase text-gray-400">Compliance Audits Pending</span>
            <h4 className={`text-xl font-display font-extrabold mt-1 ${pendingKYCcount > 0 ? "text-amber-600 font-black animate-pulse" : "text-emerald-700"}`} >
              {pendingKYCcount} dossiers
            </h4>
          </div>
          <div className="w-10 h-10 bg-red-500/10 text-red-600 rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-timber-mahogany/10 gap-6 text-xs mb-8">
        {[
          { tabId: "kyc", label: "Merchant KYC Dossiers Auditing", count: pendingKYCcount },
          { tabId: "merchants", label: "All Platform Merchants Roster", count: null },
          { tabId: "products", label: "Catalog Audit Deck", count: products.length },
          { tabId: "category", label: "Showroom Advert Banners", count: null }
        ].map((tc) => (
          <button
            key={tc.tabId}
            onClick={() => setActiveAdminTab(tc.tabId as any)}
            className={`pb-3 font-semibold uppercase tracking-wide transition-all flex items-center gap-1.5 border-b-2 ${
              activeAdminTab === tc.tabId
                ? "border-amber-600 text-timber-dark font-black"
                : "border-transparent text-gray-400 hover:text-amber-600"
            }`}
          >
            <span>{tc.label}</span>
            {tc.count !== null && (
              <span className="bg-timber-cream text-timber-mahogany text-[9px] px-2 py-0.5 rounded-full font-mono font-bold">
                {tc.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB SUB-VIEWS */}

      {/* 1. KYC Dossiers Auditing */}
      {activeAdminTab === "kyc" && (
        <div className="bg-white rounded-[32px] p-6 border border-timber-teak/10 premium-card-shadow">
          <div className="mb-6 flex justify-between items-center border-b pb-4 border-timber-mahogany/5">
            <div>
              <h3 className="font-display font-bold text-sm text-timber-mahogany uppercase tracking-wide">Merchants Compliance KYC Registry</h3>
              <p className="text-xs text-gray-500 mt-1">Approve PAN/GSTIN registration coordinates of timber contractors before releasing buyers checkout funds</p>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            {allSellers.length === 0 ? (
              <p className="text-gray-400 italic text-center text-xs py-8">No merchant profiles requested platform registries.</p>
            ) : (
              allSellers.map((s) => (
                <div key={s.id} className="border border-timber-teak/12 rounded-2xl p-5 bg-timber-cream/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">
                  <div className="flex items-start gap-4">
                    <img src={s.logo} alt={s.storeName} className="w-12 h-12 rounded-full border border-timber-teak/15 bg-white shrink-0 object-cover" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-display font-bold text-sm text-timber-dark">{s.storeName}</h4>
                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                          s.kycStatus === "Approved" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                        }`}>
                          {s.kycStatus}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1">Vendor Manager: <strong>{s.ownerName}</strong> • email: {s.email} • tel: {s.phone}</p>
                      
                      <div className="flex gap-4 mt-2 bg-white/75 px-3 py-1.5 rounded-lg border border-timber-teak/5 text-[10px] font-mono text-timber-mahogany">
                        <span>PAN ID Code: <strong>{s.kycDocs?.panCard || "Pending"}</strong></span>
                        <span>GSTIN Code: <strong>{s.kycDocs?.gstin || "Pending"}</strong></span>
                        <span>Document: <strong className="text-emerald-700">Lumber_State_Permit_A.pdf Attached</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 self-stretch sm:self-auto shrink-0 justify-end border-t sm:border-transparent pt-3 sm:pt-0">
                    {s.kycStatus !== "Approved" ? (
                      <>
                        <button
                          onClick={() => {
                            onUpdateSellerKYC(s.id, "Approved");
                            alert(`Success: Merchant compliance paperwork approved. "${s.storeName}" can now sell unlimited fine wood pieces.`);
                          }}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold font-display flex items-center gap-1 leading-none shadow-sm shadow-emerald-600/10"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Approve Dossier
                        </button>
                        <button
                          onClick={() => {
                            onUpdateSellerKYC(s.id, "Rejected");
                            alert(`Compliance Notification: Document status of "${s.storeName}" set to rejected.`);
                          }}
                          className="bg-timber-cream border border-red-200 text-red-500 hover:bg-red-500 hover:text-white px-3.5 py-2 rounded-xl text-xs font-bold font-display flex items-center gap-1 leading-none transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                          Reject Spec
                        </button>
                      </>
                    ) : (
                      <div className="text-emerald-700 font-bold text-xs flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Compliance Approved</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 2. All Platform Merchants Roster */}
      {activeAdminTab === "merchants" && (
        <div className="bg-white rounded-[32px] p-6 border border-timber-teak/10 premium-card-shadow">
          <div className="mb-6">
            <h3 className="font-display font-bold text-sm text-timber-mahogany uppercase tracking-wide">All Platform Merchants</h3>
            <p className="text-xs text-gray-500 mt-1">Roster database of wood suppliers and carpenters</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans min-w-[700px]">
              <thead>
                <tr className="border-b bg-timber-cream/50 text-timber-mahogany font-mono text-[10px] uppercase">
                  <th className="p-4">Store Outlet</th>
                  <th className="p-4">Compliance Status</th>
                  <th className="p-4">Lumber Location</th>
                  <th className="p-4">Escrow Ledger</th>
                  <th className="p-4">Lock Account Status</th>
                </tr>
              </thead>
              <tbody className="divide-y text-timber-dark">
                {allSellers.map((s) => (
                  <tr key={s.id} className={`hover:bg-timber-cream/30 ${blockedSellers.includes(s.id) ? "opacity-50" : ""}`}>
                    <td className="p-4 flex items-center gap-3 font-bold text-timber-dark">
                      <img src={s.logo} alt={s.storeName} className="w-8 h-8 rounded-full border bg-white object-cover shrink-0" />
                      <div>
                        <span>{s.storeName}</span>
                        <span className="text-[10px] text-gray-400 block font-normal">Contact: {s.phone}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                        s.kycStatus === "Approved" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                      }`}>
                        {s.kycStatus}
                      </span>
                    </td>
                    <td className="p-4 text-timber-dark/70 truncate max-w-[200px]">{s.address}</td>
                    <td className="p-4 font-mono font-extrabold text-timber-mahogany">₹{s.balance.toLocaleString()}</td>
                    <td className="p-4">
                      <button
                        onClick={() => toggleBlockMerchant(s.id, s.storeName)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors border leading-none ${
                          blockedSellers.includes(s.id)
                            ? "bg-red-500 text-white border-red-500"
                            : "bg-timber-cream border-red-100 text-red-500 hover:bg-red-500 hover:text-white"
                        }`}
                      >
                        <ShieldAlert className="w-3.5 h-3.5" />
                        <span>{blockedSellers.includes(s.id) ? "Account Locked" : "Restrict Account"}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. Catalog Audit Deck */}
      {activeAdminTab === "products" && (
        <div className="bg-white rounded-[32px] p-6 border border-timber-teak/10 premium-card-shadow">
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h3 className="font-display font-bold text-sm text-timber-mahogany uppercase tracking-wide">Catalog Audit Deck</h3>
              <p className="text-xs text-gray-500 mt-1">Audit, edit or hide suspicious listings on store registry</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans min-w-[700px]">
              <thead>
                <tr className="border-b bg-timber-cream/50 text-timber-mahogany font-mono text-[10px] uppercase">
                  <th className="p-4">Wooden Product info</th>
                  <th className="p-4">Species Category</th>
                  <th className="p-4">Merchant Outlet</th>
                  <th className="p-4">Buyer Rating</th>
                  <th className="p-4">Store price</th>
                  <th className="p-4 text-right">Moderations</th>
                </tr>
              </thead>
              <tbody className="divide-y text-timber-dark">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-timber-cream/30">
                    <td className="p-4 flex items-center gap-3 font-semibold text-timber-dark">
                      <img src={p.images[0]} alt={p.name} className="w-8 h-8 object-cover rounded-lg border shrink-0" />
                      <span className="truncate max-w-[200px] block">{p.name}</span>
                    </td>
                    <td className="p-4 font-mono text-[10px] text-amber-800">{p.woodType} • {p.category}</td>
                    <td className="p-4 text-timber-teak font-semibold">{p.sellerName}</td>
                    <td className="p-4 font-mono">★ {p.rating} ({p.reviewsCount})</td>
                    <td className="p-4 font-mono font-bold text-timber-mahogany">₹{p.price.toLocaleString()}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => alert("Audit log report cached. Sourcing metadata verified correctly against lumber compliance standards.")}
                        className="bg-timber-cream hover:bg-timber-teak hover:text-white border px-2.5 py-1.5 rounded-lg text-[10px] font-mono transition-colors"
                      >
                        Verify Materials
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. Showroom Advert Banners */}
      {activeAdminTab === "category" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-5 bg-white rounded-[32px] p-6 border border-timber-teak/10 premium-card-shadow">
            <h3 className="font-display font-bold text-sm tracking-wide text-timber-mahogany uppercase mb-4">
              Construct Showcase Banner
            </h3>

            <form onSubmit={handleCreateBanner} className="flex flex-col gap-4 text-xs">
              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Banner Highlight Title</label>
                <input
                  type="text"
                  placeholder="Monsoon Sagan Wood Sale..."
                  value={newBanTitle}
                  onChange={(e) => setNewBanTitle(e.target.value)}
                  className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl px-3 py-2.5 font-sans"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Target Category Association</label>
                <select
                  value={newBanCat}
                  onChange={(e) => setNewBanCat(e.target.value)}
                  className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl p-2.5 text-timber-mahogany"
                >
                  <option value="Furniture">Furniture Outlet</option>
                  <option value="Construction Wood">Construction wood and Doors</option>
                  <option value="Decor">Exquisite Wall & Pooja Decor</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">Display Description Details</label>
                <textarea
                  rows={3}
                  placeholder="Enter dynamic markdown content targeting buyers pooja temples..."
                  value={newBanDesc}
                  onChange={(e) => setNewBanDesc(e.target.value)}
                  className="w-full bg-timber-cream border border-timber-teak/10 rounded-xl p-2.5 leading-normal animate-in duration-100"
                />
              </div>

              <button
                type="submit"
                className="bg-timber-teak hover:bg-timber-mahogany text-white py-3 rounded-xl font-display font-bold transition-all mt-2"
              >
                Assemble Showcase Banner
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[32px] p-6 border border-timber-teak/10 premium-card-shadow">
            <h3 className="font-display font-bold text-sm tracking-wide text-timber-mahogany uppercase mb-4">
              Active Store Banners
            </h3>
            
            <div className="flex flex-col gap-4">
              {bannersList.map((b) => (
                <div key={b.id} className="border border-timber-teak/15 rounded-2xl p-5 bg-amber-50/20 relative overflow-hidden flex justify-between items-center">
                  <div className="absolute top-0 right-0 w-8 h-8 bg-timber-teak/5 rounded-full" />
                  
                  <div>
                    <span className="text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                      Category Link: {b.category}
                    </span>
                    <h5 className="font-display font-bold text-sm text-timber-dark mt-2">{b.title}</h5>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                      {b.description}
                    </p>
                  </div>

                  <div className="shrink-0 flex gap-1 items-center">
                    <span className="text-[10px] text-emerald-600 font-bold uppercase font-mono">● Active Showroom</span>
                    <button 
                      onClick={() => {
                        setBannersList(prev => prev.filter(item => item.id !== b.id));
                        alert("Banner removed from consumer catalog successfully.");
                      }} 
                      className="text-gray-400 hover:text-red-500 p-1 rounded-full hover:bg-white border"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
