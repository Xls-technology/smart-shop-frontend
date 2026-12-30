





// import { useState } from "react";

// import {

//   Users,
//   Tags,
//   CreditCard,
//   Settings,
//   Package,
//   PackageSearch,
//   BarChart3,
//   X,
//   ChevronRight,
//   ChevronLeft,
//   Building2,
//   LayoutDashboard,
//   LogOut,
//   ShoppingCart,
  
  

// } from "lucide-react";


// // Super Admin Menu
// const superAdminMenu = [
//   { name: "Company Management", icon: Building2, group: "Main" },
//   { name: "User Management", icon: Users, group: "Management" },
//   { name: "Subscriptions", icon: CreditCard, group: "Management" },
//   { name: "Payment Management", icon: CreditCard, group: "Management" },
//   { name: "Feature Management", icon: Package, group: "Management" },
//   { name: "Support Management", icon: Users, group: "Management" },
//   { name: "Reports", icon: BarChart3, group: "Management" },
//   { name: "Settings", icon: Settings, group: "Other" }
// ];

// // Admin User Menu
// const adminMenu = [
//   { name: "Admin Dashboard", icon: LayoutDashboard, group: "Main" },
//   { name: "Product Management", icon: PackageSearch, group: "Management" },
//   { name: "Category", icon: Tags, group: "Management" },


//   { name: "Inventory", icon: Package, group: "Management" },
//   { name: "Reports", icon: BarChart3, group: "Management" }
// ];


// // Menu Routes
// export const menuRoutes = {
//   "Company Management": "/companies",
//   "User Management": "/users",
//   "Subscriptions": "/subscriptions",
//   "Payment Management": "/payments",
//   "Product Management": "/product-management",
//   "Feature Management": "/features",
//   "Support Management": "/supports",
//   "Admin Dashboard": "/shop-dashboard",
//   "Inventory": "/inventory",
//   "Reports": "/reports",
//   "Settings": "/settings"
// };

// function Sidebar({
//   sidebarOpen,
//   setSidebarOpen,
//   activeMenu,
//   navigate,
//   isCollapsed,
//   setIsCollapsed
// }) {
//   const [internalCollapsed, setInternalCollapsed] = useState(false);
//   const [adminMenuOpen, setAdminMenuOpen] = useState(false);

//   // User Role
//   const role =
//     sessionStorage.getItem("userRole") ||
//     localStorage.getItem("userRole") ||
//     "superadmin";

//   const isSuperAdmin = ["superadmin", "super_admin"].includes(
//     role.toLowerCase()
//   );

//   const menuItems = isSuperAdmin ? superAdminMenu : adminMenu;

//   // Sidebar Collapse
//   const collapsed =
//     typeof isCollapsed === "boolean"
//       ? isCollapsed
//       : internalCollapsed;

//   const toggleSidebar = () => {
//     if (setIsCollapsed) {
//       setIsCollapsed(!collapsed);
//     } else {
//       setInternalCollapsed(!collapsed);
//     }
//   };

//   // Navigate Menu
//   const handleNavigate = (name) => {
//     navigate(menuRoutes[name] || "/dashboard");
//     setAdminMenuOpen(false);

//     if (window.innerWidth < 768) {
//       setSidebarOpen(false);
//     }
//   };

//   // Logo Click
//   const handleLogoClick = () => {
//     navigate(isSuperAdmin ? "/dashboard" : "/shop-dashboard");

//     if (window.innerWidth < 768) {
//       setSidebarOpen(false);
//     }
//   };

//   // Logout
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("adminToken");
//     localStorage.removeItem("userRole");

//     sessionStorage.clear();

//     navigate("/login");
//   };

//   const groups = ["Main", "Management", "Other"];

//   return (
//     <>
//       {/* Mobile Background */}
//       {sidebarOpen && (
//         <button
//           onClick={() => setSidebarOpen(false)}
//           className="fixed inset-0 z-40 bg-black/40 md:hidden"
//           aria-label="Close sidebar"
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={`
//           fixed left-0 top-0 z-50 flex h-[100dvh] flex-col
//           bg-gradient-to-b from-orange-500 via-orange-600 to-orange-700
//           text-white shadow-xl
//           transition-all duration-300
//           ${collapsed ? "w-[250px] md:w-[76px]" : "w-[250px]"}
//           ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
//         `}
//       >

//         {/* Logo Section */}
//         <div className="relative flex h-[90px] shrink-0 items-center border-b border-white/20 px-4">

//           <button
//             onClick={handleLogoClick}
//             className="flex items-center gap-3"
//           >
//             <ShoppingCart size={38} strokeWidth={2.2} />

//             <div className={collapsed ? "md:hidden" : ""}>
//               <h1 className="text-2xl font-extrabold tracking-tight">
//                 SmartShop
//               </h1>

//               <p className="text-[10px] font-semibold uppercase tracking-[3px] text-orange-100">
//                 {isSuperAdmin ? "Super Admin Panel" : "Admin Panel"}
//               </p>
//             </div>
//           </button>

//           {/* Collapse Button */}
//           <button
//             onClick={toggleSidebar}
//             className="
//               absolute -right-3.5 top-1/2 z-[60]
//               hidden h-8 w-8 -translate-y-1/2
//               items-center justify-center
//               rounded-full border border-orange-200
//               bg-white text-orange-600 shadow-md
//               hover:bg-orange-50 md:flex
//             "
//           >
//             {collapsed ? (
//               <ChevronRight size={18} />
//             ) : (
//               <ChevronLeft size={18} />
//             )}
//           </button>

//           {/* Mobile Close */}
//           <button
//             onClick={() => setSidebarOpen(false)}
//             className="ml-auto rounded-lg p-2 hover:bg-white/20 md:hidden"
//           >
//             <X size={22} />
//           </button>
//         </div>

//         {/* Menu Section */}
//         <nav className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-3 py-5">

//           {groups.map((group) => {
//             const items = menuItems.filter(
//               (item) => item.group === group
//             );

//             if (!items.length) return null;

//             return (
//               <div key={group} className="mb-6">

//                 {/* Group Heading */}
//                 <p
//                   className={`
//                     mb-3 px-3 text-[10px] font-bold
//                     uppercase tracking-[2px] text-orange-100
//                     ${collapsed ? "md:hidden" : ""}
//                   `}
//                 >
//                   {group}
//                 </p>

//                 {/* Menu Items */}
//                 {items.map((item) => {
//                   const Icon = item.icon;
//                   const selected = activeMenu === item.name;

//                   return (
//                     <button
//                       key={item.name}
//                       onClick={() => handleNavigate(item.name)}
//                       title={collapsed ? item.name : ""}
//                       className={`
//                         group relative mb-2 flex w-full
//                         items-center gap-3 rounded-xl px-3 py-3.5
//                         text-sm font-medium transition-all duration-200

//                         ${collapsed ? "md:justify-center md:px-0" : ""}

//                         ${
//                           selected
//                             ? "bg-white text-orange-600 shadow-md font-bold"
//                             : "text-white hover:bg-white/15"
//                         }
//                       `}
//                     >
//                       <Icon
//                         size={21}
//                         strokeWidth={2}
//                         className="shrink-0"
//                       />

//                       <span
//                         className={`
//                           flex-1 text-left
//                           ${collapsed ? "md:hidden" : ""}
//                         `}
//                       >
//                         {item.name}
//                       </span>

//                       {selected && !collapsed && (
//                         <ChevronRight size={17} />
//                       )}

//                       {/* Collapsed Tooltip */}
//                       {collapsed && (
//                         <span
//                           className="
//                             absolute left-full top-1/2 z-[100]
//                             ml-3 hidden -translate-y-1/2
//                             whitespace-nowrap rounded-lg
//                             bg-slate-900 px-3 py-2
//                             text-xs text-white shadow-lg
//                             group-hover:block
//                           "
//                         >
//                           {item.name}
//                         </span>
//                       )}
//                     </button>
//                   );
//                 })}
//               </div>
//             );
//           })}
//         </nav>

//         {/* Bottom Admin Section */}
//         <div className="relative shrink-0 border-t border-white/20 p-3">

//           <button
//             onClick={() => setAdminMenuOpen(!adminMenuOpen)}
//             className={`
//               flex w-full items-center justify-between
//               rounded-xl bg-white/15 p-3
//               transition hover:bg-white/25
//               ${collapsed ? "md:justify-center" : ""}
//             `}
//           >
//             <div className="flex items-center gap-3">

//               <div className="
//                 flex h-11 w-11 shrink-0 items-center
//                 justify-center rounded-full
//                 border-2 border-white/50
//                 bg-orange-300 font-bold text-white
//               ">
//                 {isSuperAdmin ? "SA" : "AU"}
//               </div>

//               <div className={`text-left ${collapsed ? "md:hidden" : ""}`}>
//                 <p className="text-sm font-bold text-white">
//                   {isSuperAdmin ? "Super Admin" : "Admin User"}
//                 </p>

//                 <p className="text-xs text-orange-100">
//                   {isSuperAdmin ? "Full Access" : "Administrator"}
//                 </p>
//               </div>
//             </div>

//             {!collapsed && (
//               adminMenuOpen ? (
//                 <ChevronLeft size={19} />
//               ) : (
//                 <ChevronRight size={19} />
//               )
//             )}
//           </button>

//           {/* Logout Popup */}
//           {adminMenuOpen && (
//             <div
//               className="
//                 absolute bottom-3 left-full z-[100]
//                 ml-3 w-48 rounded-xl border
//                 border-gray-100 bg-white p-2
//                 text-slate-700 shadow-xl
//               "
//             >
//               <button
//                 onClick={handleLogout}
//                 className="
//                   flex w-full items-center gap-2
//                   rounded-lg px-3 py-3 text-sm
//                   font-semibold text-red-600
//                   hover:bg-red-50
//                 "
//               >
//                 <LogOut size={18} />
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </aside>
//     </>
//   );
// }

// export default Sidebar;








import { useState, useRef } from "react";

import {
  Users,
  Tags,
  CreditCard,
  Settings,
  Package,
  PackageSearch,
  BarChart3,
  X,
  ChevronRight,
  ChevronLeft,
  Building2,
  LayoutDashboard,
  LogOut,
<<<<<<< HEAD
  ShoppingCart,
=======
  ShoppingCart

>>>>>>> 6d1cdd23863d39477c1614e3798fd79114840a80
} from "lucide-react";

// Super Admin Menu
const superAdminMenu = [
  { name: "Company Management", icon: Building2, group: "Main" },
  { name: "User Management", icon: Users, group: "Management" },
  { name: "Subscriptions", icon: CreditCard, group: "Management" },
  { name: "Payment Management", icon: CreditCard, group: "Management" },
  { name: "Feature Management", icon: Package, group: "Management" },
  { name: "Support Management", icon: Users, group: "Management" },
  { name: "Reports", icon: BarChart3, group: "Management" },
  { name: "Settings", icon: Settings, group: "Other" },
];

// Admin User Menu
const adminMenu = [
  { name: "Admin Dashboard", icon: LayoutDashboard, group: "Main" },
  { name: "Product Management", icon: PackageSearch, group: "Management" },
  { name: "Category", icon: Tags, group: "Management" },
  { name: "Inventory", icon: Package, group: "Management" },
  { name: "Reports", icon: BarChart3, group: "Management" },
];

// Menu Routes
export const menuRoutes = {
  "Company Management": "/companies",
  "User Management": "/users",
  Subscriptions: "/subscriptions",
  "Payment Management": "/payments",
  "Product Management": "/product-management",
  Category: "/category",
  "Feature Management": "/features",
  "Support Management": "/supports",
  "Admin Dashboard": "/shop-dashboard",
  Inventory: "/inventory",
  Reports: "/reports",
  Settings: "/settings",
};

function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  activeMenu,
  navigate,
  isCollapsed,
  setIsCollapsed,
}) {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  const sidebarRef = useRef(null);

  // User Role
  const role =
    sessionStorage.getItem("userRole") ||
    localStorage.getItem("userRole") ||
    "superadmin";

  const isSuperAdmin = ["superadmin", "super_admin"].includes(
    role.toLowerCase()
  );

  const menuItems = isSuperAdmin ? superAdminMenu : adminMenu;

  // Sidebar Collapse
  const collapsed =
    typeof isCollapsed === "boolean"
      ? isCollapsed
      : internalCollapsed;

  const toggleSidebar = () => {
    setHoveredItem(null);

    if (setIsCollapsed) {
      setIsCollapsed(!collapsed);
    } else {
      setInternalCollapsed(!collapsed);
    }
  };

  // Navigate Menu
  const handleNavigate = (name) => {
    navigate(menuRoutes[name] || "/dashboard");
    setAdminMenuOpen(false);
    setHoveredItem(null);

    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  // Tooltip Position
  const handleMouseEnter = (e, name) => {
    if (!collapsed || window.innerWidth < 768) return;

    const buttonRect = e.currentTarget.getBoundingClientRect();
    const sidebarRect = sidebarRef.current?.getBoundingClientRect();

    if (!sidebarRect) return;

    setHoveredItem({
      name,
      top:
        buttonRect.top -
        sidebarRect.top +
        buttonRect.height / 2,
    });
  };

  // Logo Click
  const handleLogoClick = () => {
    navigate(isSuperAdmin ? "/dashboard" : "/shop-dashboard");

    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("adminToken");
    localStorage.removeItem("userRole");

    sessionStorage.clear();

    navigate("/login");
  };

  const groups = ["Main", "Management", "Other"];

  return (
    <>
      {/* Mobile Background */}
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        onMouseLeave={() => setHoveredItem(null)}
        className={`
          fixed left-0 top-0 z-50 flex h-[100dvh] flex-col
          bg-gradient-to-b from-orange-500 via-orange-600 to-orange-700
          text-white shadow-xl
          transition-all duration-300
          ${collapsed ? "w-[250px] md:w-[76px]" : "w-[250px]"}
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo Section */}
        <div className="relative flex h-[90px] shrink-0 items-center border-b border-white/20 px-4">

          <button
            onClick={handleLogoClick}
            className="flex items-center gap-3"
          >
            <ShoppingCart size={38} strokeWidth={2.2} />

            <div className={collapsed ? "md:hidden" : ""}>
              <h1 className="text-2xl font-extrabold tracking-tight">
                SmartShop
              </h1>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-orange-100">
                {isSuperAdmin ? "Super Admin Panel" : "Admin Panel"}
              </p>
            </div>
          </button>

          {/* Collapse Button */}
          <button
            onClick={toggleSidebar}
            className="
              absolute -right-3.5 top-1/2 z-[60]
              hidden h-8 w-8 -translate-y-1/2
              items-center justify-center
              rounded-full border border-orange-200
              bg-white text-orange-600 shadow-md
              hover:bg-orange-50 md:flex
            "
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>

          {/* Mobile Close */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto rounded-lg p-2 hover:bg-white/20 md:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* Menu Section */}
        <nav className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-5">

          {groups.map((group) => {
            const items = menuItems.filter(
              (item) => item.group === group
            );

            if (!items.length) return null;

            return (
              <div
                key={group}
                className={collapsed ? "mb-0" : "mb-6"}
              >
                {/* Group Heading */}
                <p
                  className={`
                    mb-3 px-3 text-[10px] font-bold
                    uppercase tracking-[2px] text-orange-100
                    ${collapsed ? "md:hidden" : ""}
                  `}
                >
                  {group}
                </p>

                {/* Menu Items */}
                <div className="flex flex-col gap-2">

                  {items.map((item) => {
                    const Icon = item.icon;
                    const selected = activeMenu === item.name;

                    return (
                      <button
                        key={item.name}
                        onClick={() => handleNavigate(item.name)}
                        onMouseEnter={(e) =>
                          handleMouseEnter(e, item.name)
                        }
                        className={`
                          group relative flex w-full
                          items-center gap-3 rounded-xl px-3 py-3.5
                          text-sm font-medium transition-all duration-200

                          ${collapsed ? "md:justify-center md:px-0" : ""}

                          ${
                            selected
                              ? "bg-white text-orange-600 shadow-md font-bold"
                              : "text-white hover:bg-white/15"
                          }
                        `}
                      >
                        <Icon
                          size={21}
                          strokeWidth={2}
                          className="shrink-0"
                        />

                        <span
                          className={`
                            flex-1 text-left
                            ${collapsed ? "md:hidden" : ""}
                          `}
                        >
                          {item.name}
                        </span>

                        {selected && !collapsed && (
                          <ChevronRight size={17} />
                        )}
                      </button>
                    );
                  })}

                </div>
              </div>
            );
          })}
        </nav>

        {/* Arrow Shape Tooltip */}
        {collapsed && hoveredItem && (
          <div
            className="
              pointer-events-none absolute left-[84px] z-[9999]
              hidden -translate-y-1/2 md:block
            "
            style={{ top: hoveredItem.top }}
          >
            {/* Outer Border */}
            <div
              className="p-[2px]"
              style={{
                backgroundColor: "#CBD5E1",
                clipPath:
                  "polygon(8% 0%, 92% 0%, 100% 50%, 92% 100%, 8% 100%, 0% 50%)",
              }}
            >
              {/* Inner Black Tooltip */}
              <div
                className="
                  whitespace-nowrap px-7 py-1
                  text-center text-sm font-semibold text-white
                "
                style={{
                  backgroundColor: "#000000",
                  clipPath:
                    "polygon(8% 0%, 92% 0%, 100% 50%, 92% 100%, 8% 100%, 0% 50%)",
                }}
              >
                {hoveredItem.name}
              </div>
            </div>
          </div>
        )}

        {/* Bottom Admin Section */}
        <div className="relative shrink-0 border-t border-white/20 p-3">

          <button
            onClick={() => setAdminMenuOpen(!adminMenuOpen)}
            className={`
              flex w-full items-center justify-between
              rounded-xl bg-white/15 p-3
              transition hover:bg-white/25
              ${collapsed ? "md:justify-center" : ""}
            `}
          >
            <div className="flex items-center gap-3">

              <div
                className="
                  flex h-11 w-11 shrink-0 items-center
                  justify-center rounded-full
                  border-2 border-white/50
                  bg-orange-300 font-bold text-white
                "
              >
                {isSuperAdmin ? "SA" : "AU"}
              </div>

              <div className={`text-left ${collapsed ? "md:hidden" : ""}`}>
                <p className="text-sm font-bold text-white">
                  {isSuperAdmin ? "Super Admin" : "Admin User"}
                </p>

                <p className="text-xs text-orange-100">
                  {isSuperAdmin ? "Full Access" : "Administrator"}
                </p>
              </div>
            </div>

            {!collapsed &&
              (adminMenuOpen ? (
                <ChevronLeft size={19} />
              ) : (
                <ChevronRight size={19} />
              ))}
          </button>

          {/* Logout Popup */}
          {adminMenuOpen && (
            <div
              className="
                absolute bottom-3 left-full z-[100]
                ml-3 w-48 rounded-xl border
                border-gray-100 bg-white p-2
                text-slate-700 shadow-xl
              "
            >
              <button
                onClick={handleLogout}
                className="
                  flex w-full items-center gap-2
                  rounded-lg px-3 py-3 text-sm
                  font-semibold text-red-600
                  hover:bg-red-50
                "
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
