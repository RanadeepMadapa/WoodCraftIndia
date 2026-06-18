import { Shield, User, Store } from "lucide-react";

interface RoleSwitcherProps {
  currentRole: "customer" | "seller" | "admin";
  onRoleChange: (role: "customer" | "seller" | "admin") => void;
}

export default function RoleSwitcher({ currentRole, onRoleChange }: RoleSwitcherProps) {
  return (
    <div 
      id="role-switcher-container" 
      className="fixed bottom-6 left-6 z-50 glassmorphism premium-card-shadow px-4 py-3 rounded-2xl border-timber-teak/20 flex flex-col gap-2 max-w-sm transition-all duration-300 hover:scale-102"
    >
      <div className="flex items-center gap-2 border-b border-timber-mahogany/10 pb-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-timber-brass animate-pulse" />
        <span className="text-xs font-mono font-medium tracking-wide uppercase text-timber-mahogany">
          Active Role Preview Engine
        </span>
      </div>
      
      <p className="text-[10px] text-timber-dark/70 leading-normal max-w-[200px]">
        Switch roles instantly to test custom buyers, sellers, and admin moderation features.
      </p>

      <div className="grid grid-cols-3 gap-1.5 mt-1">
        <button
          id="btn-switch-customer"
          onClick={() => onRoleChange("customer")}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
            currentRole === "customer"
              ? "bg-timber-mahogany text-white shadow-md shadow-timber-mahogany/10"
              : "bg-timber-cream/80 text-timber-mahogany hover:bg-timber-oak/20"
          }`}
        >
          <User className="w-4 h-4 mb-1" />
          <span className="text-[9px] font-semibold tracking-wider uppercase">Buyer</span>
        </button>

        <button
          id="btn-switch-seller"
          onClick={() => onRoleChange("seller")}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
            currentRole === "seller"
              ? "bg-timber-mahogany text-white shadow-md shadow-timber-mahogany/10"
              : "bg-timber-cream/80 text-timber-mahogany hover:bg-timber-oak/20"
          }`}
        >
          <Store className="w-4 h-4 mb-1" />
          <span className="text-[9px] font-semibold tracking-wider uppercase">Seller</span>
        </button>

        <button
          id="btn-switch-admin"
          onClick={() => onRoleChange("admin")}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
            currentRole === "admin"
              ? "bg-timber-mahogany text-white shadow-md shadow-timber-mahogany/10"
              : "bg-timber-cream/80 text-timber-mahogany hover:bg-timber-oak/20"
          }`}
        >
          <Shield className="w-4 h-4 mb-1" />
          <span className="text-[9px] font-semibold tracking-wider uppercase">Admin</span>
        </button>
      </div>
    </div>
  );
}
