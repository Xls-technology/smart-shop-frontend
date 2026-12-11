
// // import { useEffect, useMemo, useState } from "react";
// // import { Outlet, useNavigate } from "react-router-dom";

// // import {
// //   Store,
// //   Search,
// //   X,
// //   CalendarDays,
// //   ShoppingBag,
// //   ChevronRight,
// //   Building2
// // } from "lucide-react";

// // import { useDashboardContext } from "./DashboardContext";

// // import DashboardStats from "./Common/DashboardStats";
// // import SectionTitle from "./Common/SectionTitle";

// // // LOCAL STORAGE KEYS

// // const SHOP_KEY = "smartshop_registered_shops";
// // const PRODUCT_KEY = "smartshop_inventory_products";
// // const COMPANY_KEY = "smartshop_registered_companies";

// // // SALES DATA

// // const salesData = [
// //   { month: "Jan", sales: 13, purchase: 52 },
// //   { month: "Feb", sales: 23, purchase: 37 },
// //   { month: "Mar", sales: 9, purchase: 22 },
// //   { month: "Apr", sales: 13, purchase: 52 },
// //   { month: "May", sales: 25, purchase: 42 },
// //   { month: "Jun", sales: 13, purchase: 52 },
// //   { month: "Jul", sales: 9, purchase: 22 },
// //   { month: "Aug", sales: 17, purchase: 28 },
// //   { month: "Sep", sales: 42, purchase: 52 },
// //   { month: "Oct", sales: 5, purchase: 33 },
// //   { month: "Nov", sales: 29, purchase: 44 },
// //   { month: "Dec", sales: 13, purchase: 30 }
// // ];

// // // STORAGE FUNCTIONS

// // const readStorage = key => {
// //   try {
// //     const value = JSON.parse(localStorage.getItem(key) || "[]");
// //     return Array.isArray(value) ? value : [];
// //   } catch {
// //     return [];
// //   }
// // };

// // const saveStorage = (key, value) => {
// //   try {
// //     localStorage.setItem(key, JSON.stringify(value));
// //     return true;
// //   } catch (error) {
// //     console.error(error);
// //     alert("Data save nahi ho paya.");
// //     return false;
// //   }
// // };

// // // HELPER FUNCTIONS

// // const getShopName = shop =>
// //   shop?.name ||
// //   shop?.shopName ||
// //   shop?.shop_name ||
// //   shop?.businessName ||
// //   "";

// // const getRecordId = (record, index = 0) =>
// //   record?.id ??
// //   record?._id ??
// //   record?.shopId ??
// //   record?.productId ??
// //   `record-${index}`;

// // const getRecordDate = record =>
// //   record?.registrationDate ||
// //   record?.dateAdded ||
// //   record?.createdAt ||
// //   record?.created_at ||
// //   record?.date ||
// //   "";

// // const formatDate = value => {
// //   if (!value) return "-";

// //   const date = new Date(value);

// //   if (Number.isNaN(date.getTime())) return "-";

// //   return date.toLocaleDateString("en-IN", {
// //     day: "2-digit",
// //     month: "short",
// //     year: "numeric"
// //   });
// // };

// // // MAIN SUPER ADMIN DASHBOARD

// // export default function SuperAdminDashboard() {
// //   const navigate = useNavigate();

// //   const {
// //     setOpenAddShop,
// //     globalSearch,
// //     setLowStockProducts
// //   } = useDashboardContext();

// //   // DATA STATES

// //   const [shops, setShops] = useState(() => readStorage(SHOP_KEY));

// //   const [products, setProducts] = useState(() =>
// //     readStorage(PRODUCT_KEY)
// //   );

// //   const [companies, setCompanies] = useState(() =>
// //     readStorage(COMPANY_KEY)
// //   );

// //   // SEARCH AND FILTER STATES

// //   const [shopSearch, setShopSearch] = useState("");
// //   const [shopDate, setShopDate] = useState("");

// //   // SHOP MODAL STATES

// //   const [showShopModal, setShowShopModal] = useState(false);
// //   const [editingShopId, setEditingShopId] = useState(null);

// //   const emptyShopForm = {
// //     name: "",
// //     companyName: "",
// //     owner: "",
// //     email: "",
// //     phone: "",
// //     address: "",
// //     gst: "",
// //     status: "Active",
// //     companyId: ""
// //   };

// //   const [shopForm, setShopForm] = useState(emptyShopForm);

// //   // REFRESH LOCAL STORAGE DATA

// //   useEffect(() => {
// //     const refresh = () => {
// //       setShops(readStorage(SHOP_KEY));
// //       setProducts(readStorage(PRODUCT_KEY));
// //       setCompanies(readStorage(COMPANY_KEY));
// //     };

// //     window.addEventListener("storage", refresh);
// //     window.addEventListener("smartshop-inventory-updated", refresh);
// //     window.addEventListener("smartshop-shops-updated", refresh);
// //     window.addEventListener("smartshop-companies-updated", refresh);

// //     return () => {
// //       window.removeEventListener("storage", refresh);
// //       window.removeEventListener("smartshop-inventory-updated", refresh);
// //       window.removeEventListener("smartshop-shops-updated", refresh);
// //       window.removeEventListener("smartshop-companies-updated", refresh);
// //     };
// //   }, []);

// //   // SEARCH AND FILTER SHOPS

// //   const filteredShops = useMemo(() => {
// //     const term = (shopSearch || globalSearch).toLowerCase().trim();

// //     return shops.filter(shop => {
// //       const text = [
// //         getShopName(shop),
// //         shop.owner,
// //         shop.ownerName,
// //         shop.email,
// //         shop.phone,
// //         shop.status,
// //         shop.companyName
// //       ]
// //         .filter(Boolean)
// //         .join(" ")
// //         .toLowerCase();

// //       const dateValue = getRecordDate(shop);

// //       const dateMatches =
// //         !shopDate ||
// //         (dateValue &&
// //           !Number.isNaN(new Date(dateValue).getTime()) &&
// //           new Date(dateValue).toISOString().slice(0, 10) === shopDate);

// //       return (!term || text.includes(term)) && dateMatches;
// //     });
// //   }, [shops, shopSearch, globalSearch, shopDate]);

// //   const displayedShops =
// //     shopSearch || globalSearch || shopDate
// //       ? filteredShops
// //       : filteredShops.slice(0, 5);

// //   // DASHBOARD STATISTICS

// //   const activeShops = shops.filter(
// //     shop => (shop.status || "Active").toLowerCase() === "active"
// //   ).length;

// //   const pendingShops = shops.filter(
// //     shop => (shop.status || "").toLowerCase() === "pending"
// //   ).length;

// //   const inactiveShops = shops.filter(
// //     shop => (shop.status || "").toLowerCase() === "inactive"
// //   ).length;

// //   const lowStockProducts = useMemo(
// //     () =>
// //       products.filter(
// //         product => Number(product.stock ?? product.quantity ?? 0) <= 5
// //       ),
// //     [products]
// //   );

// //   const categories = new Set(
// //     products.map(product => product.category).filter(Boolean)
// //   ).size;

// //   // CONNECT ADD SHOP WITH NAVBAR

// //   const openAddShop = () => {
// //     setEditingShopId(null);
// //     setShopForm({ ...emptyShopForm });
// //     setShowShopModal(true);
// //   };

// //   useEffect(() => {
// //     setOpenAddShop(() => openAddShop);

// //     return () => {
// //       setOpenAddShop(null);
// //     };
// //   }, [setOpenAddShop]);

// //   // CONNECT LOW STOCK WITH NAVBAR

// //   useEffect(() => {
// //     setLowStockProducts(lowStockProducts);
// //   }, [lowStockProducts, setLowStockProducts]);

// //   // EDIT SHOP

// //   const openEditShop = shop => {
// //     setEditingShopId(getRecordId(shop));

// //     setShopForm({
// //       name: getShopName(shop),
// //       companyName: shop.companyName || "",
// //       owner: shop.owner || shop.ownerName || "",
// //       email: shop.email || "",
// //       phone: shop.phone || "",
// //       address: shop.address || "",
// //       gst: shop.gst || "",
// //       status: shop.status || "Active",
// //       companyId: shop.companyId || ""
// //     });

// //     setShowShopModal(true);
// //   };

// //   // HANDLE SHOP FORM

// //   const handleShopChange = e => {
// //     setShopForm(old => ({
// //       ...old,
// //       [e.target.name]: e.target.value
// //     }));
// //   };

// //   // SAVE OR UPDATE SHOP

// //   const saveShop = e => {
// //     e.preventDefault();

// //     const name = shopForm.name.trim();
// //     const owner = shopForm.owner.trim();

// //     if (!name || !owner) {
// //       alert("Shop Name aur Owner Name required hai.");
// //       return;
// //     }

// //     const oldShop =
// //       editingShopId !== null
// //         ? shops.find((shop, index) =>
// //             String(getRecordId(shop, index)) === String(editingShopId)
// //           )
// //         : null;

// //     const now = new Date().toISOString();

// //     const shopData = {
// //       ...(oldShop || {}),
// //       ...(oldShop ? {} : { id: `shop-${Date.now()}` }),

// //       name,
// //       shopName: name,

// //       companyName: shopForm.companyName,
// //       companyId: shopForm.companyId,

// //       owner,
// //       ownerName: owner,

// //       email: shopForm.email.trim(),
// //       phone: shopForm.phone.trim(),
// //       address: shopForm.address.trim(),
// //       gst: shopForm.gst.trim(),

// //       status: shopForm.status,
// //       registrationDate: getRecordDate(oldShop || {}) || now,
// //       updatedAt: now
// //     };

// //     const updated =
// //       editingShopId !== null
// //         ? shops.map((shop, index) =>
// //             String(getRecordId(shop, index)) === String(editingShopId)
// //               ? shopData
// //               : shop
// //           )
// //         : [shopData, ...shops];

// //     if (!saveStorage(SHOP_KEY, updated)) return;

// //     setShops(updated);
// //     window.dispatchEvent(new Event("smartshop-shops-updated"));
// //     setShowShopModal(false);
// //   };

// //   // DELETE SHOP

// //   const deleteShop = id => {
// //     if (!window.confirm("Are you sure you want to delete this shop?")) {
// //       return;
// //     }

// //     const updated = shops.filter(
// //       (shop, index) => String(getRecordId(shop, index)) !== String(id)
// //     );

// //     if (!saveStorage(SHOP_KEY, updated)) return;

// //     setShops(updated);
// //     window.dispatchEvent(new Event("smartshop-shops-updated"));
// //   };

// //   // COMPANY MANAGEMENT FUNCTIONS

// //   const handleCompanySave = companyData => {
// //     const newCompany = {
// //       ...companyData,
// //       id: `company-${Date.now()}`,
// //       createdAt: new Date().toISOString()
// //     };

// //     const updatedCompanies = [newCompany, ...companies];

// //     if (!saveStorage(COMPANY_KEY, updatedCompanies)) return;

// //     setCompanies(updatedCompanies);
// //     window.dispatchEvent(new Event("smartshop-companies-updated"));

// //     setShopForm({
// //       name: newCompany.companyName,
// //       companyName: newCompany.companyName,
// //       owner: newCompany.ownerName,
// //       email: newCompany.email,
// //       phone: newCompany.phone,
// //       address: newCompany.address,
// //       gst: newCompany.gst,
// //       status: newCompany.status,
// //       companyId: newCompany.id
// //     });

// //     setEditingShopId(null);
// //     navigate("/shops");
// //     setShowShopModal(true);
// //   };

// //   // USE EXISTING COMPANY

// //   const handleUseCompany = company => {
// //     setShopForm({
// //       name: company.companyName,
// //       companyName: company.companyName,
// //       owner: company.ownerName,
// //       email: company.email,
// //       phone: company.phone,
// //       address: company.address,
// //       gst: company.gst,
// //       status: company.status,
// //       companyId: company.id
// //     });

// //     setEditingShopId(null);
// //     navigate("/shops");
// //     setShowShopModal(true);
// //   };

// //   // TODAY DATE

// //   const today = new Date().toLocaleDateString("en-IN", {
// //     day: "2-digit",
// //     month: "short",
// //     year: "numeric"
// //   });

// //   // DASHBOARD HOME CONTENT

// //   const renderDashboardHome = () => (
// //     <>
// //       {/* WELCOME */}

// //       <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
// //         <div>
// //           <h2 className="text-2xl font-bold text-slate-900">
// //             Welcome, Admin
// //           </h2>

// //           <p className="mt-1 text-xs text-slate-500">
// //             You have{" "}
// //             <b className="text-orange-500">{shops.length} shops</b>{" "}
// //             registered on SmartShop.
// //           </p>
// //         </div>

// //         <div className="flex items-center gap-2 rounded-lg border bg-white px-3 py-2 text-xs text-slate-600">
// //           <CalendarDays size={15} /> {today}
// //         </div>
// //       </div>

// //       {/* ALL DASHBOARD STATS */}

// //       <DashboardStats
// //         totalShops={shops.length}
// //         activeShops={activeShops}
// //         totalCompanies={companies.length}
// //         pendingShops={pendingShops}
// //         inactiveShops={inactiveShops}
// //         categories={categories}
// //       />

// //       {/* SALES CHART */}

// //       <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-3">
// //         <section className="rounded-xl border bg-white shadow-sm xl:col-span-2">
// //           <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
// //             <div>
// //               <h3 className="text-sm font-bold">Sales & Purchase</h3>
// //               <p className="text-xs text-slate-500">
// //                 Monthly platform overview
// //               </p>
// //             </div>

// //             <span className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-600">
// //               This Year
// //             </span>
// //           </div>

// //           <div className="p-4 sm:p-5">
// //             <div className="mb-5 flex gap-3">
// //               <div className="rounded-lg border px-4 py-3">
// //                 <p className="text-[10px] text-slate-500">
// //                   Total Purchase
// //                 </p>
// //                 <p className="mt-1 text-xl font-bold">49K</p>
// //               </div>

// //               <div className="rounded-lg border px-4 py-3">
// //                 <p className="text-[10px] text-slate-500">
// //                   Total Sales
// //                 </p>
// //                 <p className="mt-1 text-xl font-bold">38K</p>
// //               </div>
// //             </div>

// //             <div className="flex h-52 items-end justify-between gap-2 border-b border-l px-2">
// //               {salesData.map(item => (
// //                 <div
// //                   key={item.month}
// //                   className="flex h-full flex-1 items-end justify-center gap-0.5"
// //                 >
// //                   <div
// //                     title={`Purchase ${item.purchase}K`}
// //                     className="w-1/2 max-w-8 rounded-t bg-orange-100"
// //                     style={{ height: `${item.purchase}%` }}
// //                   />

// //                   <div
// //                     title={`Sales ${item.sales}K`}
// //                     className="w-1/2 max-w-8 rounded-t bg-orange-500"
// //                     style={{ height: `${item.sales}%` }}
// //                   />
// //                 </div>
// //               ))}
// //             </div>

// //             <div className="mt-2 grid grid-cols-12 text-center text-[9px] text-slate-500">
// //               {salesData.map(item => (
// //                 <span key={item.month}>{item.month}</span>
// //               ))}
// //             </div>

// //             <div className="mt-4 flex justify-center gap-5 text-[10px] text-slate-500">
// //               <span>
// //                 <i className="mr-1 inline-block h-2 w-2 rounded-full bg-orange-100" />
// //                 Purchase
// //               </span>

// //               <span>
// //                 <i className="mr-1 inline-block h-2 w-2 rounded-full bg-orange-500" />
// //                 Sales
// //               </span>
// //             </div>
// //           </div>
// //         </section>

// //         {/* OVERALL INFORMATION */}

// //         <section className="rounded-xl border bg-white shadow-sm">
// //           <div className="border-b p-5">
// //             <h3 className="text-sm font-bold">Overall Information</h3>
// //             <p className="text-xs text-slate-500">
// //               Current platform summary
// //             </p>
// //           </div>

// //           <div className="grid grid-cols-3 gap-2 p-4">
// //             {[
// //               { label: "Shops", value: shops.length, icon: Store },
// //               {
// //                 label: "Companies",
// //                 value: companies.length,
// //                 icon: Building2
// //               },
// //               {
// //                 label: "Products",
// //                 value: products.length,
// //                 icon: ShoppingBag
// //               }
// //             ].map(item => {
// //               const Icon = item.icon;

// //               return (
// //                 <div
// //                   key={item.label}
// //                   className="rounded-lg border bg-slate-50 p-3 text-center"
// //                 >
// //                   <Icon
// //                     size={20}
// //                     className="mx-auto text-orange-500"
// //                   />

// //                   <p className="mt-2 text-[10px] text-slate-500">
// //                     {item.label}
// //                   </p>

// //                   <p className="mt-1 text-lg font-bold">
// //                     {item.value}
// //                   </p>
// //                 </div>
// //               );
// //             })}
// //           </div>

// //           <div className="border-t p-4">
// //             <h4 className="mb-4 text-xs font-bold">Shops Overview</h4>

// //             <div className="flex items-center justify-around gap-3">
// //               <div
// //                 className="relative h-28 w-28 rounded-full"
// //                 style={{
// //                   background: `conic-gradient(
// //                     #119889 0 ${
// //                       shops.length ? (activeShops / shops.length) * 100 : 0
// //                     }%,
// //                     #f59e0b ${
// //                       shops.length ? (activeShops / shops.length) * 100 : 0
// //                     }% ${
// //                       shops.length
// //                         ? ((activeShops + pendingShops) / shops.length) * 100
// //                         : 0
// //                     }%,
// //                     #ef654d ${
// //                       shops.length
// //                         ? ((activeShops + pendingShops) / shops.length) * 100
// //                         : 0
// //                     }% 100%
// //                   )`
// //                 }}
// //               >
// //                 <div className="absolute inset-3 flex items-center justify-center rounded-full bg-white">
// //                   <div className="text-center">
// //                     <p className="text-xl font-bold">{shops.length}</p>
// //                     <p className="text-[9px] text-slate-400">
// //                       Total Shops
// //                     </p>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="space-y-3 text-[11px]">
// //                 <p>
// //                   <b>{activeShops}</b>
// //                   <br />
// //                   <span className="text-emerald-600">Active</span>
// //                 </p>

// //                 <p>
// //                   <b>{pendingShops}</b>
// //                   <br />
// //                   <span className="text-amber-600">Pending</span>
// //                 </p>

// //                 <p>
// //                   <b>{inactiveShops}</b>
// //                   <br />
// //                   <span className="text-rose-600">Inactive</span>
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </section>
// //       </div>

// //       {/* RECENT SHOPS */}

// //       <section className="mb-5 overflow-hidden rounded-xl border bg-white shadow-sm">
// //         <div className="border-b p-4 sm:p-5">
// //           <SectionTitle
// //             title="Recent Shop Registrations"
// //             subtitle="Latest 5 registered shops"
// //             action={
// //               <button
// //                 onClick={() => navigate("/shops")}
// //                 className="text-xs font-semibold text-orange-600"
// //               >
// //                 View All <ChevronRight size={13} className="inline" />
// //               </button>
// //             }
// //           />

// //           <div className="grid gap-2 sm:grid-cols-2">
// //             <div className="relative">
// //               <Search
// //                 size={16}
// //                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
// //               />

// //               <input
// //                 value={shopSearch}
// //                 onChange={e => setShopSearch(e.target.value)}
// //                 placeholder="Search shop name, owner..."
// //                 className="w-full rounded-lg border py-2.5 pl-9 pr-3 text-xs outline-none focus:border-orange-400"
// //               />
// //             </div>

// //             <input
// //               type="date"
// //               value={shopDate}
// //               onChange={e => setShopDate(e.target.value)}
// //               className="rounded-lg border px-3 py-2.5 text-xs outline-none focus:border-orange-400"
// //             />
// //           </div>
// //         </div>

// //         <div className="overflow-x-auto">
// //           <table className="w-full min-w-[600px] text-left text-xs">
// //             <thead className="bg-slate-50 text-[10px] uppercase text-slate-500">
// //               <tr>
// //                 <th className="px-5 py-3">Shop Name</th>
// //                 <th className="px-5 py-3">Owner</th>
// //                 <th className="px-5 py-3">Email</th>
// //                 <th className="px-5 py-3">Date</th>
// //                 <th className="px-5 py-3">Status</th>
// //               </tr>
// //             </thead>

// //             <tbody className="divide-y">
// //               {displayedShops.map((shop, index) => (
// //                 <tr
// //                   key={getRecordId(shop, index)}
// //                   className="hover:bg-slate-50"
// //                 >
// //                   <td className="px-5 py-4 font-semibold">
// //                     {getShopName(shop) || "-"}
// //                   </td>

// //                   <td className="px-5 py-4">
// //                     {shop.owner || shop.ownerName || "-"}
// //                   </td>

// //                   <td className="px-5 py-4">
// //                     {shop.email || "-"}
// //                   </td>

// //                   <td className="px-5 py-4">
// //                     {formatDate(getRecordDate(shop))}
// //                   </td>

// //                   <td className="px-5 py-4">
// //                     {shop.status || "Active"}
// //                   </td>
// //                 </tr>
// //               ))}

// //               {displayedShops.length === 0 && (
// //                 <tr>
// //                   <td
// //                     colSpan={5}
// //                     className="p-8 text-center text-slate-500"
// //                   >
// //                     No shops found.
// //                   </td>
// //                 </tr>
// //               )}
// //             </tbody>
// //           </table>
// //         </div>

// //         <p className="border-t px-5 py-3 text-[10px] text-slate-500">
// //           Showing {displayedShops.length} shop(s)
// //         </p>
// //       </section>
// //     </>
// //   );

// //   // MAIN RETURN

// //   return (
// //     <>
// //       <Outlet
// //         context={{
// //           renderDashboardHome,
// //           companies,
// //           shops,
// //           handleCompanySave,
// //           handleUseCompany,
// //           openAddShop,
// //           openEditShop,
// //           deleteShop
// //         }}
// //       />

// //       {/* ADD / EDIT SHOP MODAL */}

// //       {showShopModal && (
// //         <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-3">
// //           <div className="my-auto w-full max-w-lg rounded-2xl bg-white shadow-2xl">
// //             <div className="flex items-center justify-between border-b p-5">
// //               <div>
// //                 <h3 className="text-lg font-bold">
// //                   {editingShopId !== null
// //                     ? "Edit Shop"
// //                     : "Register New Shop"}
// //                 </h3>

// //                 <p className="text-xs text-slate-500">
// //                   Enter shop details
// //                 </p>
// //               </div>

// //               <button
// //                 type="button"
// //                 onClick={() => setShowShopModal(false)}
// //               >
// //                 <X size={20} />
// //               </button>
// //             </div>

// //             <form onSubmit={saveShop} className="space-y-4 p-5">
// //               {[
// //                 {
// //                   name: "name",
// //                   label: "Shop Name",
// //                   required: true
// //                 },
// //                 {
// //                   name: "companyName",
// //                   label: "Company Name"
// //                 },
// //                 {
// //                   name: "owner",
// //                   label: "Owner Name",
// //                   required: true
// //                 },
// //                 {
// //                   name: "email",
// //                   label: "Email",
// //                   type: "email"
// //                 },
// //                 {
// //                   name: "phone",
// //                   label: "Phone"
// //                 },
// //                 {
// //                   name: "address",
// //                   label: "Address"
// //                 },
// //                 {
// //                   name: "gst",
// //                   label: "GST Number"
// //                 }
// //               ].map(field => (
// //                 <div key={field.name}>
// //                   <label className="mb-1.5 block text-xs font-semibold">
// //                     {field.label}
// //                   </label>

// //                   <input
// //                     name={field.name}
// //                     type={field.type || "text"}
// //                     value={shopForm[field.name] || ""}
// //                     onChange={handleShopChange}
// //                     required={field.required}
// //                     placeholder={`Enter ${field.label}`}
// //                     className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-orange-400"
// //                   />
// //                 </div>
// //               ))}

// //               <div>
// //                 <label className="mb-1.5 block text-xs font-semibold">
// //                   Status
// //                 </label>

// //                 <select
// //                   name="status"
// //                   value={shopForm.status}
// //                   onChange={handleShopChange}
// //                   className="w-full rounded-lg border bg-white px-3 py-2.5 text-sm"
// //                 >
// //                   <option value="Active">Active</option>
// //                   <option value="Pending">Pending</option>
// //                   <option value="Inactive">Inactive</option>
// //                 </select>
// //               </div>

// //               <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
// //                 <button
// //                   type="button"
// //                   onClick={() => setShowShopModal(false)}
// //                   className="rounded-lg border px-5 py-2.5 text-xs font-semibold"
// //                 >
// //                   Cancel
// //                 </button>

// //                 <button
// //                   type="submit"
// //                   className="rounded-lg bg-orange-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-orange-600"
// //                 >
// //                   {editingShopId !== null
// //                     ? "Update Shop"
// //                     : "Save Shop"}
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </>
// //   );
// // }





import { useEffect, useMemo, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import {
  Store,
  Search,
  X,
  CalendarDays,
  ShoppingBag,
  ChevronRight,
  Building2,
  Plus,
  Pencil,
  Trash2,
  MapPin,
  Mail,
  Phone,
  Users,
  Activity,
  TrendingUp
} from "lucide-react";

import { useDashboardContext } from "./DashboardContext";
import DashboardStats from "./Common/DashboardStats";
import SectionTitle from "./Common/SectionTitle";


// LOCAL STORAGE KEYS
const SHOP_KEY = "smartshop_registered_shops";
const PRODUCT_KEY = "smartshop_inventory_products";
const COMPANY_KEY = "smartshop_registered_companies";

// DEMO SALES DATA
const salesData = [
  { month: "Jan", sales: 13, purchase: 52 },
  { month: "Feb", sales: 23, purchase: 37 },
  { month: "Mar", sales: 9, purchase: 22 },
  { month: "Apr", sales: 13, purchase: 52 },
  { month: "May", sales: 25, purchase: 42 },
  { month: "Jun", sales: 13, purchase: 52 },
  { month: "Jul", sales: 9, purchase: 22 },
  { month: "Aug", sales: 17, purchase: 28 },
  { month: "Sep", sales: 42, purchase: 52 },
  { month: "Oct", sales: 5, purchase: 33 },
  { month: "Nov", sales: 29, purchase: 44 },
  { month: "Dec", sales: 13, purchase: 30 }
];

// STORAGE FUNCTIONS
const readStorage = key => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const saveStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(error);
    alert("Data save nahi ho paya.");
    return false;
  }
};

// HELPER FUNCTIONS
const getShopName = shop =>
  shop?.name ||
  shop?.shopName ||
  shop?.shop_name ||
  shop?.businessName ||
  "";

const getRecordId = (record, index = 0) =>
  record?.id ??
  record?._id ??
  record?.shopId ??
  record?.productId ??
  `record-${index}`;

const getRecordDate = record =>
  record?.registrationDate ||
  record?.dateAdded ||
  record?.createdAt ||
  record?.created_at ||
  record?.date ||
  "";

const formatDate = value => {
  if (!value) return "-";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

const getStatusStyle = status => {
  const value = (status || "Active").toLowerCase();

  if (value === "active") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }

  if (value === "pending") {
    return "bg-amber-50 text-amber-700 ring-amber-200";
  }

  return "bg-rose-50 text-rose-700 ring-rose-200";
};

// MAIN DASHBOARD
export default function SuperAdminDashboard() {
  const navigate = useNavigate();

  const {
    setOpenAddShop,
    globalSearch,
    setLowStockProducts
  } = useDashboardContext();

  // DATA STATES
  const [shops, setShops] = useState(() => readStorage(SHOP_KEY));
  const [products, setProducts] = useState(() => readStorage(PRODUCT_KEY));
  const [companies, setCompanies] = useState(() => readStorage(COMPANY_KEY));

  // SEARCH AND FILTER
  const [shopSearch, setShopSearch] = useState("");
  const [shopDate, setShopDate] = useState("");

  // MODAL STATES
  const [showShopModal, setShowShopModal] = useState(false);
  const [editingShopId, setEditingShopId] = useState(null);

  const emptyShopForm = {
    name: "",
    companyName: "",
    owner: "",
    email: "",
    phone: "",
    address: "",
    gst: "",
    status: "Active",
    companyId: ""
  };

  const [shopForm, setShopForm] = useState(emptyShopForm);

  // REFRESH STORAGE DATA
  useEffect(() => {
    const refresh = () => {
      setShops(readStorage(SHOP_KEY));
      setProducts(readStorage(PRODUCT_KEY));
      setCompanies(readStorage(COMPANY_KEY));
    };

    window.addEventListener("storage", refresh);
    window.addEventListener("smartshop-inventory-updated", refresh);
    window.addEventListener("smartshop-shops-updated", refresh);
    window.addEventListener("smartshop-companies-updated", refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("smartshop-inventory-updated", refresh);
      window.removeEventListener("smartshop-shops-updated", refresh);
      window.removeEventListener("smartshop-companies-updated", refresh);
    };
  }, []);

  // FILTER SHOPS
  const filteredShops = useMemo(() => {
    const term = (shopSearch || globalSearch || "").toLowerCase().trim();

    return shops.filter(shop => {
      const text = [
        getShopName(shop),
        shop.owner,
        shop.ownerName,
        shop.email,
        shop.phone,
        shop.status,
        shop.companyName
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const dateValue = getRecordDate(shop);

      const dateMatches =
        !shopDate ||
        (dateValue &&
          !Number.isNaN(new Date(dateValue).getTime()) &&
          new Date(dateValue).toISOString().slice(0, 10) === shopDate);

      return (!term || text.includes(term)) && dateMatches;
    });
  }, [shops, shopSearch, globalSearch, shopDate]);

  const displayedShops =
    shopSearch || globalSearch || shopDate
      ? filteredShops
      : filteredShops.slice(0, 5);

  // DASHBOARD STATISTICS
  const activeShops = shops.filter(
    shop => (shop.status || "Active").toLowerCase() === "active"
  ).length;

  const pendingShops = shops.filter(
    shop => (shop.status || "").toLowerCase() === "pending"
  ).length;

  const inactiveShops = shops.filter(
    shop => (shop.status || "").toLowerCase() === "inactive"
  ).length;

  const lowStockProducts = useMemo(
    () =>
      products.filter(
        product => Number(product.stock ?? product.quantity ?? 0) <= 5
      ),
    [products]
  );

  const categories = new Set(
    products.map(product => product.category).filter(Boolean)
  ).size;

  // CONNECT NAVBAR ADD SHOP
  const openAddShop = () => {
    setEditingShopId(null);
    setShopForm({ ...emptyShopForm });
    setShowShopModal(true);
  };

  useEffect(() => {
    setOpenAddShop(() => openAddShop);

    return () => {
      setOpenAddShop(null);
    };
  }, [setOpenAddShop]);

  // CONNECT LOW STOCK NOTIFICATIONS
  useEffect(() => {
    setLowStockProducts(lowStockProducts);
  }, [lowStockProducts, setLowStockProducts]);

  // EDIT SHOP
  const openEditShop = shop => {
    setEditingShopId(getRecordId(shop));

    setShopForm({
      name: getShopName(shop),
      companyName: shop.companyName || "",
      owner: shop.owner || shop.ownerName || "",
      email: shop.email || "",
      phone: shop.phone || "",
      address: shop.address || "",
      gst: shop.gst || "",
      status: shop.status || "Active",
      companyId: shop.companyId || ""
    });

    setShowShopModal(true);
  };

  // FORM CHANGE
  const handleShopChange = e => {
    setShopForm(old => ({
      ...old,
      [e.target.name]: e.target.value
    }));
  };

  // SAVE OR UPDATE SHOP
  const saveShop = e => {
    e.preventDefault();

    const name = shopForm.name.trim();
    const owner = shopForm.owner.trim();

    if (!name || !owner) {
      alert("Shop Name aur Owner Name required hai.");
      return;
    }

    const oldShop =
      editingShopId !== null
        ? shops.find((shop, index) =>
            String(getRecordId(shop, index)) === String(editingShopId)
          )
        : null;

    const now = new Date().toISOString();

    const shopData = {
      ...(oldShop || {}),
      ...(oldShop ? {} : { id: `shop-${Date.now()}` }),

      name,
      shopName: name,
      companyName: shopForm.companyName,
      companyId: shopForm.companyId,
      owner,
      ownerName: owner,
      email: shopForm.email.trim(),
      phone: shopForm.phone.trim(),
      address: shopForm.address.trim(),
      gst: shopForm.gst.trim(),
      status: shopForm.status,
      registrationDate: getRecordDate(oldShop || {}) || now,
      updatedAt: now
    };

    const updated =
      editingShopId !== null
        ? shops.map((shop, index) =>
            String(getRecordId(shop, index)) === String(editingShopId)
              ? shopData
              : shop
          )
        : [shopData, ...shops];

    if (!saveStorage(SHOP_KEY, updated)) return;

    setShops(updated);
    window.dispatchEvent(new Event("smartshop-shops-updated"));
    setShowShopModal(false);
  };

  // DELETE SHOP
  const deleteShop = id => {
    if (!window.confirm("Are you sure you want to delete this shop?")) {
      return;
    }

    const updated = shops.filter(
      (shop, index) => String(getRecordId(shop, index)) !== String(id)
    );

    if (!saveStorage(SHOP_KEY, updated)) return;

    setShops(updated);
    window.dispatchEvent(new Event("smartshop-shops-updated"));
  };

  // SAVE COMPANY
  const handleCompanySave = companyData => {
    const newCompany = {
      ...companyData,
      id: `company-${Date.now()}`,
      createdAt: new Date().toISOString()
    };

    const updatedCompanies = [newCompany, ...companies];

    if (!saveStorage(COMPANY_KEY, updatedCompanies)) return;

    setCompanies(updatedCompanies);
    window.dispatchEvent(new Event("smartshop-companies-updated"));

    setShopForm({
      name: newCompany.companyName,
      companyName: newCompany.companyName,
      owner: newCompany.ownerName,
      email: newCompany.email,
      phone: newCompany.phone,
      address: newCompany.address,
      gst: newCompany.gst,
      status: newCompany.status,
      companyId: newCompany.id
    });

    setEditingShopId(null);
    navigate("/shops");
    setShowShopModal(true);
  };

  // USE EXISTING COMPANY
  const handleUseCompany = company => {
    setShopForm({
      name: company.companyName,
      companyName: company.companyName,
      owner: company.ownerName,
      email: company.email,
      phone: company.phone,
      address: company.address,
      gst: company.gst,
      status: company.status,
      companyId: company.id
    });

    setEditingShopId(null);
    navigate("/shops");
    setShowShopModal(true);
  };

  // DATE
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  // DASHBOARD HOME
  const renderDashboardHome = () => (
    <div className="space-y-6">

      {/* WELCOME HEADER */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-400 p-6 text-white shadow-lg shadow-orange-100">
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-orange-100">
              SmartShop Super Admin
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Welcome, Admin!
            </h2>

            <p className="mt-2 text-sm text-orange-50">
              Manage your companies, shops and platform activity.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/20 px-3 py-2 text-xs">
              <Store size={15} />
              {shops.length} registered shops
            </div>
          </div>

          <div className="rounded-xl border border-white/30 bg-white/15 px-4 py-3 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-sm">
              <CalendarDays size={16} />
              {today}
            </div>
          </div>
        </div>

        <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="absolute -bottom-28 right-32 h-56 w-56 rounded-full bg-white/10" />
      </div>

      {/* DASHBOARD STATS */}
      <DashboardStats
        totalShops={shops.length}
        activeShops={activeShops}
        totalCompanies={companies.length}
        pendingShops={pendingShops}
        inactiveShops={inactiveShops}
        categories={categories}
      />

      {/* CHART AND INFORMATION */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* SALES CHART */}
        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h3 className="font-bold text-slate-800">Sales & Purchase</h3>
              <p className="mt-1 text-xs text-slate-400">
                Monthly platform overview (Demo Data)
              </p>
            </div>

            <span className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-600">
              This Year
            </span>
          </div>

          <div className="p-5">
            <div className="mb-6 flex flex-wrap gap-3">
              <div className="min-w-32 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-[11px] text-slate-500">Total Purchase</p>
                <p className="mt-2 text-2xl font-bold text-slate-800">49K</p>
                <p className="mt-1 text-[10px] text-slate-400">Demo figure</p>
              </div>

              <div className="min-w-32 rounded-xl border border-orange-100 bg-orange-50/60 p-4">
                <p className="text-[11px] text-slate-500">Total Sales</p>
                <p className="mt-2 text-2xl font-bold text-orange-600">38K</p>
                <p className="mt-1 text-[10px] text-slate-400">Demo figure</p>
              </div>
            </div>

            <div className="flex h-52 items-end justify-between gap-2 border-b border-l border-slate-100 px-2">
              {salesData.map(item => (
                <div
                  key={item.month}
                  className="flex h-full flex-1 items-end justify-center gap-0.5"
                >
                  <div
                    title={`Purchase ${item.purchase}K`}
                    className="w-1/2 max-w-8 rounded-t-md bg-orange-100 transition-all hover:bg-orange-200"
                    style={{ height: `${item.purchase}%` }}
                  />

                  <div
                    title={`Sales ${item.sales}K`}
                    className="w-1/2 max-w-8 rounded-t-md bg-orange-500 transition-all hover:bg-orange-600"
                    style={{ height: `${item.sales}%` }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-12 text-center text-[10px] text-slate-400">
              {salesData.map(item => (
                <span key={item.month}>{item.month}</span>
              ))}
            </div>

            <div className="mt-5 flex justify-center gap-6 text-xs text-slate-500">
              <span>
                <i className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-orange-100" />
                Purchase
              </span>

              <span>
                <i className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-orange-500" />
                Sales
              </span>
            </div>
          </div>
        </section>

        {/* OVERALL INFORMATION */}
        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5">
            <h3 className="font-bold text-slate-800">Overall Information</h3>
            <p className="mt-1 text-xs text-slate-400">
              Current platform summary
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 p-4">
            {[
              { label: "Shops", value: shops.length, icon: Store },
              { label: "Companies", value: companies.length, icon: Building2 },
              { label: "Products", value: products.length, icon: ShoppingBag }
            ].map(item => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-center"
                >
                  <Icon size={20} className="mx-auto text-orange-500" />

                  <p className="mt-2 text-[10px] text-slate-500">
                    {item.label}
                  </p>

                  <p className="mt-1 text-lg font-bold text-slate-800">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="border-t border-slate-100 p-5">
            <h4 className="mb-5 text-sm font-bold text-slate-800">
              Shops Overview
            </h4>

            <div className="flex items-center justify-around gap-3">
              <div
                className="relative h-28 w-28 shrink-0 rounded-full"
                style={{
                  background: `conic-gradient(
                    #10b981 0 ${
                      shops.length ? (activeShops / shops.length) * 100 : 0
                    }%,
                    #f59e0b ${
                      shops.length ? (activeShops / shops.length) * 100 : 0
                    }% ${
                      shops.length
                        ? ((activeShops + pendingShops) / shops.length) * 100
                        : 0
                    }%,
                    #f43f5e ${
                      shops.length
                        ? ((activeShops + pendingShops) / shops.length) * 100
                        : 0
                    }% 100%
                  )`
                }}
              >
                <div className="absolute inset-3 flex items-center justify-center rounded-full bg-white">
                  <div className="text-center">
                    <p className="text-xl font-bold text-slate-800">
                      {shops.length}
                    </p>
                    <p className="text-[9px] text-slate-400">Total Shops</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <p>
                  <b className="text-slate-800">{activeShops}</b>
                  <br />
                  <span className="text-emerald-600">Active</span>
                </p>

                <p>
                  <b className="text-slate-800">{pendingShops}</b>
                  <br />
                  <span className="text-amber-600">Pending</span>
                </p>

                <p>
                  <b className="text-slate-800">{inactiveShops}</b>
                  <br />
                  <span className="text-rose-600">Inactive</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* RECENT SHOP REGISTRATIONS */}
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <SectionTitle
            title="Recent Shop Registrations"
            subtitle="Latest 5 registered shops"
            action={
              <button
                onClick={() => navigate("/shops")}
                className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-600 transition hover:bg-orange-100"
              >
                View All <ChevronRight size={14} />
              </button>
            }
          />

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={shopSearch}
                onChange={e => setShopSearch(e.target.value)}
                placeholder="Search shop name, owner..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-xs outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <input
              type="date"
              value={shopDate}
              onChange={e => setShopDate(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-3 text-xs outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-4">Shop Name</th>
                <th className="px-5 py-4">Owner</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {displayedShops.map((shop, index) => (
                <tr
                  key={getRecordId(shop, index)}
                  className="transition hover:bg-orange-50/40"
                >
                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {getShopName(shop) || "-"}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {shop.owner || shop.ownerName || "-"}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {shop.email || "-"}
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {formatDate(getRecordDate(shop))}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold ring-1 ring-inset ${getStatusStyle(shop.status)}`}
                    >
                      {shop.status || "Active"}
                    </span>
                  </td>
                </tr>
              ))}

              {displayedShops.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-10 text-center text-slate-400"
                  >
                    <Store size={28} className="mx-auto mb-2 opacity-40" />
                    No shops found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="border-t border-slate-100 px-5 py-3 text-[10px] text-slate-400">
          Showing {displayedShops.length} shop(s)
        </p>
      </section>
    </div>
  );

  // MAIN RETURN
  return (
    <>
      <Outlet
        context={{
          renderDashboardHome,
          companies,
          shops,
          handleCompanySave,
          handleUseCompany,
          openAddShop,
          openEditShop,
          deleteShop
        }}
      />

      {/* ADD / EDIT SHOP MODAL */}
      {showShopModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 bg-orange-50/60 p-5">
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  {editingShopId !== null ? "Edit Shop" : "Register New Shop"}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Enter your shop details below
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowShopModal(false)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-white hover:text-rose-500"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveShop} className="space-y-4 p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { name: "name", label: "Shop Name", required: true },
                  { name: "companyName", label: "Company Name" },
                  { name: "owner", label: "Owner Name", required: true },
                  { name: "email", label: "Email", type: "email" },
                  { name: "phone", label: "Phone" },
                  { name: "gst", label: "GST Number" }
                ].map(field => (
                  <div key={field.name}>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      {field.label}
                      {field.required && <span className="text-rose-500"> *</span>}
                    </label>

                    <input
                      name={field.name}
                      type={field.type || "text"}
                      value={shopForm[field.name] || ""}
                      onChange={handleShopChange}
                      required={field.required}
                      placeholder={`Enter ${field.label}`}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    />
                  </div>
                ))}

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Address
                  </label>

                  <textarea
                    name="address"
                    value={shopForm.address}
                    onChange={handleShopChange}
                    rows={2}
                    placeholder="Enter shop address"
                    className="w-full resize-none rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Shop Status
                  </label>

                  <select
                    name="status"
                    value={shopForm.status}
                    onChange={handleShopChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400"
                  >
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowShopModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-orange-500 px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-orange-600"
                >
                  {editingShopId !== null ? "Update Shop" : "Save Shop"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}




// import { useEffect, useMemo, useState } from "react";
// import { Outlet, useNavigate } from "react-router-dom";

// import {
//   Store,
//   Search,
//   X,
//   CalendarDays,
//   ShoppingBag,
//   ChevronRight,
//   Building2
// } from "lucide-react";

// import { useDashboardContext } from "./DashboardContext";

// import DashboardStats from "./Common/DashboardStats";
// import SectionTitle from "./Common/SectionTitle";

// import QuickActions from "./DashboardFeatures/QuickActions";
// import ShopApproval from "./DashboardFeatures/ShopApproval";
// import RecentActivity, {
//   logActivity
// } from "./DashboardFeatures/RecentActivity";

// // LOCAL STORAGE KEYS

// const SHOP_KEY = "smartshop_registered_shops";
// const PRODUCT_KEY = "smartshop_inventory_products";
// const COMPANY_KEY = "smartshop_registered_companies";

// // SALES DATA

// const salesData = [
//   { month: "Jan", sales: 13, purchase: 52 },
//   { month: "Feb", sales: 23, purchase: 37 },
//   { month: "Mar", sales: 9, purchase: 22 },
//   { month: "Apr", sales: 13, purchase: 52 },
//   { month: "May", sales: 25, purchase: 42 },
//   { month: "Jun", sales: 13, purchase: 52 },
//   { month: "Jul", sales: 9, purchase: 22 },
//   { month: "Aug", sales: 17, purchase: 28 },
//   { month: "Sep", sales: 42, purchase: 52 },
//   { month: "Oct", sales: 5, purchase: 33 },
//   { month: "Nov", sales: 29, purchase: 44 },
//   { month: "Dec", sales: 13, purchase: 30 }
// ];

// // STORAGE FUNCTIONS

// const readStorage = (key) => {
//   try {
//     const value = JSON.parse(localStorage.getItem(key) || "[]");
//     return Array.isArray(value) ? value : [];
//   } catch {
//     return [];
//   }
// };

// const saveStorage = (key, value) => {
//   try {
//     localStorage.setItem(key, JSON.stringify(value));
//     return true;
//   } catch (error) {
//     console.error(error);
//     alert("Data save nahi ho paya.");
//     return false;
//   }
// };

// // HELPER FUNCTIONS

// const getShopName = (shop) =>
//   shop?.name ||
//   shop?.shopName ||
//   shop?.shop_name ||
//   shop?.businessName ||
//   "";

// const getRecordId = (record, index = 0) =>
//   record?.id ??
//   record?._id ??
//   record?.shopId ??
//   record?.productId ??
//   `record-${index}`;

// const getRecordDate = (record) =>
//   record?.registrationDate ||
//   record?.dateAdded ||
//   record?.createdAt ||
//   record?.created_at ||
//   record?.date ||
//   "";

// const formatDate = (value) => {
//   if (!value) return "-";

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) return "-";

//   return date.toLocaleDateString("en-IN", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric"
//   });
// };

// // MAIN SUPER ADMIN DASHBOARD

// export default function SuperAdminDashboard() {
//   const navigate = useNavigate();

//   const {
//     setOpenAddShop,
//     globalSearch,
//     setLowStockProducts
//   } = useDashboardContext();

//   // DATA STATES

//   const [shops, setShops] = useState(() => readStorage(SHOP_KEY));

//   const [products, setProducts] = useState(() =>
//     readStorage(PRODUCT_KEY)
//   );

//   const [companies, setCompanies] = useState(() =>
//     readStorage(COMPANY_KEY)
//   );

//   // SEARCH AND FILTER STATES

//   const [shopSearch, setShopSearch] = useState("");
//   const [shopDate, setShopDate] = useState("");

//   // SHOP MODAL STATES

//   const [showShopModal, setShowShopModal] = useState(false);
//   const [editingShopId, setEditingShopId] = useState(null);

//   const emptyShopForm = {
//     name: "",
//     companyName: "",
//     owner: "",
//     email: "",
//     phone: "",
//     address: "",
//     gst: "",
//     status: "Active",
//     companyId: ""
//   };

//   const [shopForm, setShopForm] = useState(emptyShopForm);

//   // REFRESH LOCAL STORAGE DATA

//   useEffect(() => {
//     const refresh = () => {
//       setShops(readStorage(SHOP_KEY));
//       setProducts(readStorage(PRODUCT_KEY));
//       setCompanies(readStorage(COMPANY_KEY));
//     };

//     window.addEventListener("storage", refresh);
//     window.addEventListener("smartshop-inventory-updated", refresh);
//     window.addEventListener("smartshop-shops-updated", refresh);
//     window.addEventListener("smartshop-companies-updated", refresh);

//     return () => {
//       window.removeEventListener("storage", refresh);
//       window.removeEventListener("smartshop-inventory-updated", refresh);
//       window.removeEventListener("smartshop-shops-updated", refresh);
//       window.removeEventListener("smartshop-companies-updated", refresh);
//     };
//   }, []);

//   // SEARCH AND FILTER SHOPS

//   const filteredShops = useMemo(() => {
//     const term = (shopSearch || globalSearch || "").toLowerCase().trim();

//     return shops.filter((shop) => {
//       const text = [
//         getShopName(shop),
//         shop.owner,
//         shop.ownerName,
//         shop.email,
//         shop.phone,
//         shop.status,
//         shop.companyName
//       ]
//         .filter(Boolean)
//         .join(" ")
//         .toLowerCase();

//       const dateValue = getRecordDate(shop);

//       const dateMatches =
//         !shopDate ||
//         (dateValue &&
//           !Number.isNaN(new Date(dateValue).getTime()) &&
//           new Date(dateValue).toISOString().slice(0, 10) === shopDate);

//       return (!term || text.includes(term)) && dateMatches;
//     });
//   }, [shops, shopSearch, globalSearch, shopDate]);

//   const displayedShops =
//     shopSearch || globalSearch || shopDate
//       ? filteredShops
//       : filteredShops.slice(0, 5);

//   // DASHBOARD STATISTICS

//   const activeShops = shops.filter(
//     (shop) => (shop.status || "Active").toLowerCase() === "active"
//   ).length;

//   const pendingShops = shops.filter(
//     (shop) => (shop.status || "").toLowerCase() === "pending"
//   ).length;

//   const inactiveShops = shops.filter(
//     (shop) => (shop.status || "").toLowerCase() === "inactive"
//   ).length;

//   const lowStockProducts = useMemo(
//     () =>
//       products.filter(
//         (product) => Number(product.stock ?? product.quantity ?? 0) <= 5
//       ),
//     [products]
//   );

//   const categories = new Set(
//     products.map((product) => product.category).filter(Boolean)
//   ).size;

//   // CONNECT ADD SHOP WITH NAVBAR

//   const openAddShop = () => {
//     setEditingShopId(null);
//     setShopForm({ ...emptyShopForm });
//     setShowShopModal(true);
//   };

//   useEffect(() => {
//     setOpenAddShop(() => openAddShop);

//     return () => {
//       setOpenAddShop(null);
//     };
//   }, [setOpenAddShop]);

//   // CONNECT LOW STOCK WITH NAVBAR

//   useEffect(() => {
//     setLowStockProducts(lowStockProducts);
//   }, [lowStockProducts, setLowStockProducts]);

//   // EDIT SHOP

//   const openEditShop = (shop) => {
//     setEditingShopId(getRecordId(shop));

//     setShopForm({
//       name: getShopName(shop),
//       companyName: shop.companyName || "",
//       owner: shop.owner || shop.ownerName || "",
//       email: shop.email || "",
//       phone: shop.phone || "",
//       address: shop.address || "",
//       gst: shop.gst || "",
//       status: shop.status || "Active",
//       companyId: shop.companyId || ""
//     });

//     setShowShopModal(true);
//   };

//   // HANDLE SHOP FORM

//   const handleShopChange = (e) => {
//     setShopForm((old) => ({
//       ...old,
//       [e.target.name]: e.target.value
//     }));
//   };

//   // SAVE OR UPDATE SHOP

//   const saveShop = (e) => {
//     e.preventDefault();

//     const name = shopForm.name.trim();
//     const owner = shopForm.owner.trim();

//     if (!name || !owner) {
//       alert("Shop Name aur Owner Name required hai.");
//       return;
//     }

//     const oldShop =
//       editingShopId !== null
//         ? shops.find((shop, index) =>
//             String(getRecordId(shop, index)) === String(editingShopId)
//           )
//         : null;

//     const now = new Date().toISOString();

//     const shopData = {
//       ...(oldShop || {}),
//       ...(oldShop ? {} : { id: `shop-${Date.now()}` }),

//       name,
//       shopName: name,

//       companyName: shopForm.companyName,
//       companyId: shopForm.companyId,

//       owner,
//       ownerName: owner,

//       email: shopForm.email.trim(),
//       phone: shopForm.phone.trim(),
//       address: shopForm.address.trim(),
//       gst: shopForm.gst.trim(),

//       status: shopForm.status,
//       registrationDate: getRecordDate(oldShop || {}) || now,
//       updatedAt: now
//     };

//     const updated =
//       editingShopId !== null
//         ? shops.map((shop, index) =>
//             String(getRecordId(shop, index)) === String(editingShopId)
//               ? shopData
//               : shop
//           )
//         : [shopData, ...shops];

//     if (!saveStorage(SHOP_KEY, updated)) return;

//     setShops(updated);

//     logActivity(
//       editingShopId !== null ? "Shop Updated" : "Shop Added",
//       `${name} ${
//         editingShopId !== null ? "details updated" : "registered"
//       } successfully`
//     );

//     window.dispatchEvent(new Event("smartshop-shops-updated"));
//     setShowShopModal(false);
//   };

//   // DELETE SHOP

//   const deleteShop = (id) => {
//     if (!window.confirm("Are you sure you want to delete this shop?")) {
//       return;
//     }

//     const deletedShop = shops.find(
//       (shop, index) =>
//         String(getRecordId(shop, index)) === String(id)
//     );

//     const updated = shops.filter(
//       (shop, index) => String(getRecordId(shop, index)) !== String(id)
//     );

//     if (!saveStorage(SHOP_KEY, updated)) return;

//     setShops(updated);

//     logActivity(
//       "Shop Deleted",
//       `${getShopName(deletedShop) || "Shop"} deleted successfully`
//     );

//     window.dispatchEvent(new Event("smartshop-shops-updated"));
//   };

//   // COMPANY MANAGEMENT FUNCTIONS

//   const handleCompanySave = (companyData) => {
//     const newCompany = {
//       ...companyData,
//       id: `company-${Date.now()}`,
//       createdAt: new Date().toISOString()
//     };

//     const updatedCompanies = [newCompany, ...companies];

//     if (!saveStorage(COMPANY_KEY, updatedCompanies)) return;

//     setCompanies(updatedCompanies);

//     logActivity(
//       "Company Added",
//       `${newCompany.companyName || "Company"} registered successfully`
//     );

//     window.dispatchEvent(new Event("smartshop-companies-updated"));

//     setShopForm({
//       name: newCompany.companyName,
//       companyName: newCompany.companyName,
//       owner: newCompany.ownerName,
//       email: newCompany.email,
//       phone: newCompany.phone,
//       address: newCompany.address,
//       gst: newCompany.gst,
//       status: newCompany.status,
//       companyId: newCompany.id
//     });

//     setEditingShopId(null);
//     navigate("/shops");
//     setShowShopModal(true);
//   };

//   // USE EXISTING COMPANY

//   const handleUseCompany = (company) => {
//     setShopForm({
//       name: company.companyName,
//       companyName: company.companyName,
//       owner: company.ownerName,
//       email: company.email,
//       phone: company.phone,
//       address: company.address,
//       gst: company.gst,
//       status: company.status,
//       companyId: company.id
//     });

//     setEditingShopId(null);
//     navigate("/shops");
//     setShowShopModal(true);
//   };

//   // TODAY DATE

//   const today = new Date().toLocaleDateString("en-IN", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric"
//   });

//   // DASHBOARD HOME CONTENT

//   const renderDashboardHome = () => (
//     <>
//       {/* WELCOME */}

//       <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h2 className="text-2xl font-bold text-slate-900">
//             Welcome, Admin
//           </h2>

//           <p className="mt-1 text-xs text-slate-500">
//             You have{" "}
//             <b className="text-orange-500">{shops.length} shops</b>{" "}
//             registered on SmartShop.
//           </p>
//         </div>

//         <div className="flex items-center gap-2 rounded-lg border bg-white px-3 py-2 text-xs text-slate-600">
//           <CalendarDays size={15} /> {today}
//         </div>
//       </div>

//       {/* ALL DASHBOARD STATS */}

//       <DashboardStats
//         totalShops={shops.length}
//         activeShops={activeShops}
//         totalCompanies={companies.length}
//         pendingShops={pendingShops}
//         inactiveShops={inactiveShops}
//         categories={categories}
//       />

//       {/* NEW DASHBOARD FEATURES */}

//       <div className="mb-5 space-y-5">
//         <QuickActions />
//         <ShopApproval />
//         <RecentActivity />
//       </div>

//       {/* SALES CHART */}

//       <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-3">
//         <section className="rounded-xl border bg-white shadow-sm xl:col-span-2">
//           <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
//             <div>
//               <h3 className="text-sm font-bold">Sales & Purchase</h3>
//               <p className="text-xs text-slate-500">
//                 Monthly platform overview
//               </p>
//             </div>

//             <span className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-600">
//               This Year
//             </span>
//           </div>

//           <div className="p-4 sm:p-5">
//             <div className="mb-5 flex gap-3">
//               <div className="rounded-lg border px-4 py-3">
//                 <p className="text-[10px] text-slate-500">
//                   Total Purchase
//                 </p>
//                 <p className="mt-1 text-xl font-bold">49K</p>
//               </div>

//               <div className="rounded-lg border px-4 py-3">
//                 <p className="text-[10px] text-slate-500">
//                   Total Sales
//                 </p>
//                 <p className="mt-1 text-xl font-bold">38K</p>
//               </div>
//             </div>

//             <div className="flex h-52 items-end justify-between gap-2 border-b border-l px-2">
//               {salesData.map((item) => (
//                 <div
//                   key={item.month}
//                   className="flex h-full flex-1 items-end justify-center gap-0.5"
//                 >
//                   <div
//                     title={`Purchase ${item.purchase}K`}
//                     className="w-1/2 max-w-8 rounded-t bg-orange-100"
//                     style={{ height: `${item.purchase}%` }}
//                   />

//                   <div
//                     title={`Sales ${item.sales}K`}
//                     className="w-1/2 max-w-8 rounded-t bg-orange-500"
//                     style={{ height: `${item.sales}%` }}
//                   />
//                 </div>
//               ))}
//             </div>

//             <div className="mt-2 grid grid-cols-12 text-center text-[9px] text-slate-500">
//               {salesData.map((item) => (
//                 <span key={item.month}>{item.month}</span>
//               ))}
//             </div>

//             <div className="mt-4 flex justify-center gap-5 text-[10px] text-slate-500">
//               <span>
//                 <i className="mr-1 inline-block h-2 w-2 rounded-full bg-orange-100" />
//                 Purchase
//               </span>

//               <span>
//                 <i className="mr-1 inline-block h-2 w-2 rounded-full bg-orange-500" />
//                 Sales
//               </span>
//             </div>
//           </div>
//         </section>

//         {/* OVERALL INFORMATION */}

//         <section className="rounded-xl border bg-white shadow-sm">
//           <div className="border-b p-5">
//             <h3 className="text-sm font-bold">Overall Information</h3>
//             <p className="text-xs text-slate-500">
//               Current platform summary
//             </p>
//           </div>

//           <div className="grid grid-cols-3 gap-2 p-4">
//             {[
//               { label: "Shops", value: shops.length, icon: Store },
//               {
//                 label: "Companies",
//                 value: companies.length,
//                 icon: Building2
//               },
//               {
//                 label: "Products",
//                 value: products.length,
//                 icon: ShoppingBag
//               }
//             ].map((item) => {
//               const Icon = item.icon;

//               return (
//                 <div
//                   key={item.label}
//                   className="rounded-lg border bg-slate-50 p-3 text-center"
//                 >
//                   <Icon
//                     size={20}
//                     className="mx-auto text-orange-500"
//                   />

//                   <p className="mt-2 text-[10px] text-slate-500">
//                     {item.label}
//                   </p>

//                   <p className="mt-1 text-lg font-bold">
//                     {item.value}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>

//           <div className="border-t p-4">
//             <h4 className="mb-4 text-xs font-bold">Shops Overview</h4>

//             <div className="flex items-center justify-around gap-3">
//               <div
//                 className="relative h-28 w-28 rounded-full"
//                 style={{
//                   background: `conic-gradient(
//                     #119889 0 ${
//                       shops.length ? (activeShops / shops.length) * 100 : 0
//                     }%,
//                     #f59e0b ${
//                       shops.length ? (activeShops / shops.length) * 100 : 0
//                     }% ${
//                       shops.length
//                         ? ((activeShops + pendingShops) / shops.length) * 100
//                         : 0
//                     }%,
//                     #ef654d ${
//                       shops.length
//                         ? ((activeShops + pendingShops) / shops.length) * 100
//                         : 0
//                     }% 100%
//                   )`
//                 }}
//               >
//                 <div className="absolute inset-3 flex items-center justify-center rounded-full bg-white">
//                   <div className="text-center">
//                     <p className="text-xl font-bold">{shops.length}</p>
//                     <p className="text-[9px] text-slate-400">
//                       Total Shops
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-3 text-[11px]">
//                 <p>
//                   <b>{activeShops}</b>
//                   <br />
//                   <span className="text-emerald-600">Active</span>
//                 </p>

//                 <p>
//                   <b>{pendingShops}</b>
//                   <br />
//                   <span className="text-amber-600">Pending</span>
//                 </p>

//                 <p>
//                   <b>{inactiveShops}</b>
//                   <br />
//                   <span className="text-rose-600">Inactive</span>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>

//       {/* RECENT SHOPS */}

//       <section className="mb-5 overflow-hidden rounded-xl border bg-white shadow-sm">
//         <div className="border-b p-4 sm:p-5">
//           <SectionTitle
//             title="Recent Shop Registrations"
//             subtitle="Latest 5 registered shops"
//             action={
//               <button
//                 onClick={() => navigate("/shops")}
//                 className="text-xs font-semibold text-orange-600"
//               >
//                 View All <ChevronRight size={13} className="inline" />
//               </button>
//             }
//           />

//           <div className="grid gap-2 sm:grid-cols-2">
//             <div className="relative">
//               <Search
//                 size={16}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />

//               <input
//                 value={shopSearch}
//                 onChange={(e) => setShopSearch(e.target.value)}
//                 placeholder="Search shop name, owner..."
//                 className="w-full rounded-lg border py-2.5 pl-9 pr-3 text-xs outline-none focus:border-orange-400"
//               />
//             </div>

//             <input
//               type="date"
//               value={shopDate}
//               onChange={(e) => setShopDate(e.target.value)}
//               className="rounded-lg border px-3 py-2.5 text-xs outline-none focus:border-orange-400"
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[600px] text-left text-xs">
//             <thead className="bg-slate-50 text-[10px] uppercase text-slate-500">
//               <tr>
//                 <th className="px-5 py-3">Shop Name</th>
//                 <th className="px-5 py-3">Owner</th>
//                 <th className="px-5 py-3">Email</th>
//                 <th className="px-5 py-3">Date</th>
//                 <th className="px-5 py-3">Status</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y">
//               {displayedShops.map((shop, index) => (
//                 <tr
//                   key={getRecordId(shop, index)}
//                   className="hover:bg-slate-50"
//                 >
//                   <td className="px-5 py-4 font-semibold">
//                     {getShopName(shop) || "-"}
//                   </td>

//                   <td className="px-5 py-4">
//                     {shop.owner || shop.ownerName || "-"}
//                   </td>

//                   <td className="px-5 py-4">
//                     {shop.email || "-"}
//                   </td>

//                   <td className="px-5 py-4">
//                     {formatDate(getRecordDate(shop))}
//                   </td>

//                   <td className="px-5 py-4">
//                     {shop.status || "Active"}
//                   </td>
//                 </tr>
//               ))}

//               {displayedShops.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan={5}
//                     className="p-8 text-center text-slate-500"
//                   >
//                     No shops found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         <p className="border-t px-5 py-3 text-[10px] text-slate-500">
//           Showing {displayedShops.length} shop(s)
//         </p>
//       </section>
//     </>
//   );

//   // MAIN RETURN

//   return (
//     <>
//       <Outlet
//         context={{
//           renderDashboardHome,
//           companies,
//           shops,
//           handleCompanySave,
//           handleUseCompany,
//           openAddShop,
//           openEditShop,
//           deleteShop
//         }}
//       />

//       {/* ADD / EDIT SHOP MODAL */}

//       {showShopModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-3">
//           <div className="my-auto w-full max-w-lg rounded-2xl bg-white shadow-2xl">
//             <div className="flex items-center justify-between border-b p-5">
//               <div>
//                 <h3 className="text-lg font-bold">
//                   {editingShopId !== null
//                     ? "Edit Shop"
//                     : "Register New Shop"}
//                 </h3>

//                 <p className="text-xs text-slate-500">
//                   Enter shop details
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setShowShopModal(false)}
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={saveShop} className="space-y-4 p-5">
//               {[
//                 {
//                   name: "name",
//                   label: "Shop Name",
//                   required: true
//                 },
//                 {
//                   name: "companyName",
//                   label: "Company Name"
//                 },
//                 {
//                   name: "owner",
//                   label: "Owner Name",
//                   required: true
//                 },
//                 {
//                   name: "email",
//                   label: "Email",
//                   type: "email"
//                 },
//                 {
//                   name: "phone",
//                   label: "Phone"
//                 },
//                 {
//                   name: "address",
//                   label: "Address"
//                 },
//                 {
//                   name: "gst",
//                   label: "GST Number"
//                 }
//               ].map((field) => (
//                 <div key={field.name}>
//                   <label className="mb-1.5 block text-xs font-semibold">
//                     {field.label}
//                   </label>

//                   <input
//                     name={field.name}
//                     type={field.type || "text"}
//                     value={shopForm[field.name] || ""}
//                     onChange={handleShopChange}
//                     required={field.required}
//                     placeholder={`Enter ${field.label}`}
//                     className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-orange-400"
//                   />
//                 </div>
//               ))}

//               <div>
//                 <label className="mb-1.5 block text-xs font-semibold">
//                   Status
//                 </label>

//                 <select
//                   name="status"
//                   value={shopForm.status}
//                   onChange={handleShopChange}
//                   className="w-full rounded-lg border bg-white px-3 py-2.5 text-sm"
//                 >
//                   <option value="Active">Active</option>
//                   <option value="Pending">Pending</option>
//                   <option value="Inactive">Inactive</option>
//                 </select>
//               </div>

//               <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
//                 <button
//                   type="button"
//                   onClick={() => setShowShopModal(false)}
//                   className="rounded-lg border px-5 py-2.5 text-xs font-semibold"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   className="rounded-lg bg-orange-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-orange-600"
//                 >
//                   {editingShopId !== null
//                     ? "Update Shop"
//                     : "Save Shop"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }
