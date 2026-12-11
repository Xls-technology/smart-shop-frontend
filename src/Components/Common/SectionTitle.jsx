function SectionTitle({ title, subtitle, action }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 className="text-lg font-bold text-slate-900">
          {title}
        </h3>

        <p className="text-xs text-slate-500">
          {subtitle}
        </p>
      </div>

      {action}
    </div>
  );
}

export default SectionTitle;