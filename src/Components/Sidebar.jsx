
import {
  LayoutDashboard,
  Store,
  Users,
  CreditCard,
  Settings,
  Package,
  BarChart3,
  X,
  ChevronRight,
  Building2
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, group: "Main" },
  { name: "Company Management", icon: Building2, group: "Main" },
  { name: "Shop Management", icon: Store, group: "Main" },
  { name: "Inventory", icon: Package, group: "Management" },
  { name: "User Management", icon: Users, group: "Management" },
  { name: "Subscriptions", icon: CreditCard, group: "Management" },
  { name: "Payment Management", icon: CreditCard, group: "Management" },
  {name: "Feature Management", icon: Package,group: "Management"},
  { name: "Reports", icon: BarChart3, group: "Management" },
  { name: "Settings", icon: Settings, group: "Other" }
];

export const menuRoutes = {
  Dashboard: "/dashboard",
  "Company Management": "/companies",
  "Shop Management": "/shops",
  Inventory: "/inventory",
  "User Management": "/users",
  Subscriptions: "/subscriptions",
  "Payment Management": "/payments",
  "Feature Management": "/features",
  Reports: "/reports",
  Settings: "/settings"
};

function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  activeMenu,
  navigate
}) {
  const groups = ["Main", "Management", "Other"];

  return (
    <>
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col border-r bg-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[68px] items-center justify-between border-b px-5">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-orange-500 p-2 font-bold text-white">
              S
            </div>

            <div>
              <h1 className="text-lg font-extrabold">SmartShop</h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-400">
                Super Admin
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5">
          {groups.map(group => (
            <div key={group} className="mb-6">
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {group}
              </p>

              {menuItems
                .filter(item => item.group === group)
                .map(item => {
                  const Icon = item.icon;
                  const selected = activeMenu === item.name;

                  return (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => {
                        navigate(menuRoutes[item.name]);

                        if (window.innerWidth < 768) {
                          setSidebarOpen(false);
                        }
                      }}
                      className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm ${
                        selected
                          ? "bg-orange-50 font-semibold text-orange-600"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon size={18} />

                      <span className="flex-1 text-left">
                        {item.name}
                      </span>

                      {selected && <ChevronRight size={15} />}
                    </button>
                  );
                })}
            </div>
          ))}
        </nav>

        <div className="border-t p-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="rounded-full bg-orange-100 p-2 text-xs font-bold text-orange-700">
              AU
            </div>

            <div>
              <p className="text-xs font-bold">Admin User</p>
              <p className="text-[11px] text-slate-500">
                Super Administrator
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
