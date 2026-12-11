// import { ArrowUpRight } from "lucide-react";

// function StatCard({ title, value, change, icon: Icon, color }) {
//   return (
//     <div
//       className="rounded-xl p-5 text-white shadow-sm"
//       style={{ background: color }}
//     >
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-sm text-white/80">{title}</p>
//           <h3 className="mt-2 text-2xl font-bold">{value}</h3>
//         </div>

//         <div className="rounded-xl bg-white/15 p-3">
//           <Icon size={23} />
//         </div>
//       </div>

//       <p className="mt-4 text-xs text-white/90">
//         <ArrowUpRight size={14} className="inline" /> {change}
//       </p>
//     </div>
//   );
// }

// export default StatCard;



import { ArrowUpRight } from "lucide-react";

function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div
        className="absolute right-0 top-0 h-24 w-24 rounded-full opacity-10 blur-2xl"
        style={{ backgroundColor: color }}
      />

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-slate-800">
            {value ?? 0}
          </h3>
        </div>

        <div
          className="rounded-2xl p-4 text-white shadow-md transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: color }}
        >
          {Icon && <Icon size={24} />}
        </div>
      </div>

      <div className="relative mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
        <span
          className="flex h-6 w-6 items-center justify-center rounded-full"
          style={{ backgroundColor: `${color}15`, color }}
        >
          <ArrowUpRight size={15} />
        </span>

        <p className="text-xs font-medium text-slate-500">
          {change}
        </p>
      </div>
    </div>
  );
}

export default StatCard;
