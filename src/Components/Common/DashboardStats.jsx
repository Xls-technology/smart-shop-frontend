// import {
//   Store,
//   TrendingUp,
//   Building2,
//   Receipt,
//   Layers
// } from "lucide-react";

// import StatCard from "./StatCard";

// function DashboardStats({
//   totalShops,
//   activeShops,
//   totalCompanies,
//   pendingShops,
//   inactiveShops,
//   categories
// }) {
//   const secondaryStats = [
//     {
//       title: "Pending Shops",
//       value: pendingShops,
//       note: "Awaiting approval",
//       icon: Receipt,
//       color: "text-amber-600 bg-amber-50"
//     },
//     {
//       title: "Inactive Shops",
//       value: inactiveShops,
//       note: "Currently inactive",
//       icon: Store,
//       color: "text-rose-600 bg-rose-50"
//     },
//     {
//       title: "Product Categories",
//       value: categories,
//       note: "Available categories",
//       icon: Layers,
//       color: "text-violet-600 bg-violet-50"
//     }
//   ];

//   return (
//     <>
//       {/* MAIN STATS */}

//       <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
//         <StatCard
//           title="Total Shops"
//           value={totalShops}
//           change="Registered shops"
//           icon={Store}
//           color="#f59e0b"
//         />

//         <StatCard
//           title="Active Shops"
//           value={activeShops}
//           change="Currently active"
//           icon={TrendingUp}
//           color="#102b49"
//         />

//         <StatCard
//           title="Total Companies"
//           value={totalCompanies}
//           change="Registered companies"
//           icon={Building2}
//           color="#2563eb"
//         />
//       </div>

//       {/* SECONDARY STATS */}

//       <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
//         {secondaryStats.map(item => {
//           const Icon = item.icon;

//           return (
//             <div
//               key={item.title}
//               className="rounded-xl border bg-white p-4 shadow-sm"
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-xs text-slate-500">
//                     {item.title}
//                   </p>

//                   <p className="mt-2 text-2xl font-bold">
//                     {item.value}
//                   </p>
//                 </div>

//                 <div className={`rounded-xl p-3 ${item.color}`}>
//                   <Icon size={21} />
//                 </div>
//               </div>

//               <p className="mt-3 border-t pt-3 text-[11px] text-slate-500">
//                 {item.note}
//               </p>
//             </div>
//           );
//         })}
//       </div>
//     </>
//   );
// }

// export default DashboardStats;


import {
  Store,
  TrendingUp,
  Building2,
  Receipt,
  Layers
} from "lucide-react";

import StatCard from "./StatCard";

function DashboardStats({
  totalShops = 0,
  activeShops = 0,
  totalCompanies = 0,
  pendingShops = 0,
  inactiveShops = 0,
  categories = 0
}) {
  const secondaryStats = [
    {
      title: "Pending Shops",
      value: pendingShops,
      note: "Awaiting approval",
      icon: Receipt,
      color: "bg-amber-50 text-amber-600"
    },
    {
      title: "Inactive Shops",
      value: inactiveShops,
      note: "Currently inactive",
      icon: Store,
      color: "bg-rose-50 text-rose-600"
    },
    {
      title: "Product Categories",
      value: categories,
      note: "Available categories",
      icon: Layers,
      color: "bg-violet-50 text-violet-600"
    }
  ];

  return (
    <section className="mb-8">

      {/* MAIN STAT CARDS */}

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <StatCard
          title="Total Shops"
          value={totalShops}
          change="Registered shops"
          icon={Store}
          color="#f97316"
        />

        <StatCard
          title="Active Shops"
          value={activeShops}
          change="Currently active"
          icon={TrendingUp}
          color="#16a34a"
        />

        <StatCard
          title="Total Companies"
          value={totalCompanies}
          change="Registered companies"
          icon={Building2}
          color="#2563eb"
        />

      </div>

      {/* SECONDARY STAT CARDS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {secondaryStats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold text-slate-800">
                    {item.value}
                  </h3>
                </div>

                <div className={`rounded-2xl p-4 ${item.color}`}>
                  <Icon size={24} />
                </div>

              </div>

              <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                {item.note}
              </p>
            </div>
          );
        })}

      </div>

    </section>
  );
}

export default DashboardStats;
