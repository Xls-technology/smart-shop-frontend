
import { useState } from "react";
import {
  ShoppingCart,
  Package,
  Users,
  Truck,
  ShoppingBag,
  Receipt,
  CreditCard,
  BarChart3,
  Bell,
  Settings,
  Search,
  Plus,
  ArrowUpRight,
  Store,
  Crown,
  Menu,
  X,
  CalendarDays,
  LayoutDashboard,
} from "lucide-react";

import Inventory from "../Inventory";

const stats = [
  {
    title: "Today's Sales",
    value: "₹24,850",
    change: "+12.5%",
    icon: CreditCard,
    color: "blue",
  },
  {
    title: "Total Orders",
    value: "142",
    change: "+8.2%",
    icon: ShoppingCart,
    color: "green",
  },
  {
    title: "Estimated Profit",
    value: "₹12,420",
    change: "+15.3%",
    icon: BarChart3,
    color: "purple",
  },
  {
    title: "Low Stock Items",
    value: "08",
    change: "Needs attention",
    icon: Package,
    color: "orange",
  },
];

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "POS / Billing", icon: Receipt },
  { name: "Inventory", icon: Package },
  { name: "Customers", icon: Users },
  { name: "Suppliers", icon: Truck },
  { name: "Purchases", icon: ShoppingBag },
  { name: "Sales", icon: ShoppingCart },
  { name: "Credit Accounts", icon: CreditCard },
  { name: "Reports", icon: BarChart3 },
  { name: "Notifications", icon: Bell },
  { name: "Settings", icon: Settings },
];

const transactions = [
  {
    id: "#SS1024",
    customer: "Rahul Kumar",
    date: "Today, 10:30 AM",
    amount: "₹850",
    status: "Paid",
  },
  {
    id: "#SS1023",
    customer: "Amit Sharma",
    date: "Today, 09:45 AM",
    amount: "₹1,200",
    status: "Credit",
  },
  {
    id: "#SS1022",
    customer: "Priya Singh",
    date: "Today, 09:15 AM",
    amount: "₹2,500",
    status: "Paid",
  },
  {
    id: "#SS1021",
    customer: "Rohit Verma",
    date: "Yesterday",
    amount: "₹500",
    status: "Partial",
  },
];

function ShopOverview() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleMenuClick = (name) => {
    if (name === "Dashboard" || name === "Inventory") {
      setActivePage(name);
    } else {
      alert(`${name} module coming soon!`);
    }

    closeMobileMenu();
  };

  const openInventory = () => {
    setActivePage("Inventory");
    closeMobileMenu();
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-100 text-slate-800 md:flex">

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={closeMobileMenu}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen w-[min(280px,85vw)] shrink-0 flex-col overflow-y-auto bg-[#101d3a] text-white transition-transform duration-300 ease-in-out md:sticky md:top-0 md:h-screen md:w-64 md:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2">
              <Store size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold">SmartShop</h1>
              <p className="text-xs text-slate-400">
                Smart Business. Smarter Tools.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
          >
            <X size={24} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 space-y-1 px-3 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Main Menu
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.name;

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => handleMenuClick(item.name)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                  isActive
                    ? "bg-blue-600 font-semibold text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Admin Card */}
        <div className="m-3 shrink-0 rounded-xl border border-white/10 bg-white/5 p-4">
          <Crown className="mb-2 text-yellow-400" size={25} />

          <h3 className="font-semibold">Super Admin</h3>

          <p className="mt-1 text-xs text-slate-400">
            Manage all registered shops
          </p>

          <button
            type="button"
            onClick={() => alert("Super Admin Panel coming soon!")}
            className="mt-3 w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold hover:bg-blue-500"
          >
            Admin Panel
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">

        {/* Header */}
        <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-3 sm:px-5 md:min-h-20 md:px-8">

          <div className="flex min-w-0 items-center gap-2 sm:gap-3">

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              className="shrink-0 rounded-lg p-2 hover:bg-slate-100 md:hidden"
            >
              <Menu size={25} />
            </button>

            {/* Search */}
            <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 sm:flex">
              <Search size={19} className="text-slate-400" />

              <input
                placeholder="Search products, customers..."
                className="w-40 bg-transparent text-sm outline-none md:w-72"
              />
            </div>

            <h2 className="text-lg font-bold sm:hidden">SmartShop</h2>
          </div>

          {/* Profile */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              className="relative rounded-full p-2 hover:bg-slate-100"
              aria-label="Notifications"
            >
              <Bell size={21} />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 sm:h-10 sm:w-10">
                RS
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-bold">Rahul Sharma</p>
                <p className="text-xs text-slate-500">Shop Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="space-y-5 p-3 sm:space-y-6 sm:p-5 lg:p-8">

          {activePage === "Inventory" ? (
            <Inventory />
          ) : (
            <>
              {/* Dashboard Heading */}
              <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
                      Dashboard
                    </h2>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      Active
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-500">
                    Welcome back! Here's what's happening in your shop today.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => alert("POS / Billing module coming soon!")}
                  className="flex w-fit items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
                >
                  <Plus size={19} />
                  New Sale
                </button>
              </section>

              {/* Shop Details */}
              <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:p-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Store size={27} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900">
                      Sharma General Store
                    </h3>

                    <p className="break-words text-xs text-slate-500">
                      GST: 07ABCDE1234F1Z5 · Professional Plan
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={18} />
                  Today
                </div>
              </section>

              {/* Statistics */}
              <section className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4 sm:gap-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  const colors = {
                    blue: "bg-blue-100 text-blue-600",
                    green: "bg-green-100 text-green-600",
                    purple: "bg-purple-100 text-purple-600",
                    orange: "bg-orange-100 text-orange-600",
                  };

                  return (
                    <div
                      key={stat.title}
                      className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className={`rounded-xl p-3 ${colors[stat.color]}`}>
                          <Icon size={23} />
                        </div>

                        <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                          {stat.color !== "orange" && (
                            <ArrowUpRight size={15} />
                          )}
                          {stat.change}
                        </span>
                      </div>

                      <p className="mt-5 text-sm text-slate-500">
                        {stat.title}
                      </p>

                      <h3 className="mt-1 break-words text-2xl font-bold text-slate-900">
                        {stat.value}
                      </h3>
                    </div>
                  );
                })}
              </section>

              {/* Sales and Quick Actions */}
              <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-3">

                {/* Sales Overview */}
                <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 xl:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold">
                        Sales Overview
                      </h3>

                      <p className="text-sm text-slate-500">
                        Your business performance
                      </p>
                    </div>

                    <select
                      aria-label="Sales period"
                      className="max-w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none"
                    >
                      <option>Last 7 Days</option>
                      <option>Last 30 Days</option>
                      <option>Last 90 Days</option>
                    </select>
                  </div>

                  <div className="mt-8 flex h-40 items-end justify-around gap-1 border-b border-l border-slate-200 px-2 sm:h-48 sm:gap-3 sm:px-3">
                    {[35, 55, 42, 75, 52, 65, 45, 85, 62, 95, 70, 82].map(
                      (height, index) => (
                        <div
                          key={index}
                          className="flex h-full min-w-0 flex-1 items-end"
                        >
                          <div
                            style={{ height: `${height}%` }}
                            className="w-full rounded-t-md bg-blue-500 transition hover:bg-blue-700"
                          />
                        </div>
                      )
                    )}
                  </div>

                  <div className="mt-3 flex justify-between text-xs text-slate-400">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                  <h3 className="text-lg font-bold">Quick Actions</h3>

                  <p className="text-sm text-slate-500">
                    Manage your daily work
                  </p>

                  <div className="mt-5 space-y-3">
                    <button
                      type="button"
                      onClick={() => alert("POS / Billing module coming soon!")}
                      className="flex w-full items-center gap-3 rounded-xl bg-blue-600 p-4 text-left text-white hover:bg-blue-700"
                    >
                      <ShoppingCart size={23} />
                      <span>
                        <b className="block">New Sale</b>
                        <small>Start billing</small>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={openInventory}
                      className="flex w-full items-center gap-3 rounded-xl bg-green-50 p-4 text-left text-green-700 hover:bg-green-100"
                    >
                      <Package size={23} />
                      <span>
                        <b className="block">Add Product</b>
                        <small>Update inventory</small>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => alert("Customers module coming soon!")}
                      className="flex w-full items-center gap-3 rounded-xl bg-purple-50 p-4 text-left text-purple-700 hover:bg-purple-100"
                    >
                      <Users size={23} />
                      <span>
                        <b className="block">Add Customer</b>
                        <small>Manage customers</small>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => alert("Purchases module coming soon!")}
                      className="flex w-full items-center gap-3 rounded-xl bg-orange-50 p-4 text-left text-orange-700 hover:bg-orange-100"
                    >
                      <Truck size={23} />
                      <span>
                        <b className="block">Record Purchase</b>
                        <small>From supplier</small>
                      </span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Recent Transactions */}
              <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold">
                      Recent Transactions
                    </h3>

                    <p className="text-sm text-slate-500">
                      Latest shop activity
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => alert("All transactions module coming soon!")}
                    className="shrink-0 text-sm font-semibold text-blue-600"
                  >
                    View All
                  </button>
                </div>

                <div className="w-full overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="pb-3">Invoice</th>
                        <th className="pb-3">Customer</th>
                        <th className="pb-3">Date</th>
                        <th className="pb-3">Amount</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {transactions.map((item) => (
                        <tr
                          key={item.id}
                          className="border-b border-slate-100"
                        >
                          <td className="py-4 font-semibold">{item.id}</td>
                          <td className="py-4">{item.customer}</td>
                          <td className="whitespace-nowrap py-4 text-slate-500">
                            {item.date}
                          </td>
                          <td className="py-4 font-bold">{item.amount}</td>

                          <td className="py-4">
                            <span
                              className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                                item.status === "Paid"
                                  ? "bg-green-100 text-green-700"
                                  : item.status === "Credit"
                                  ? "bg-purple-100 text-purple-700"
                                  : "bg-orange-100 text-orange-700"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Footer */}
              <footer className="pb-3 text-center text-xs text-slate-400">
                © 2026 SmartShop. Smart Business. Smarter Tools.
              </footer>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default ShopOverview;
