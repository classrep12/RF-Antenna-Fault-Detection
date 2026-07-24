function StatCard({ title, value, icon }) {
  return (
    <div
      className="
        bg-slate-800
        border
        border-slate-700
        rounded-xl
        px-5
        py-5
        shadow-md
        hover:border-cyan-500/50
        hover:-translate-y-1
        transition-all
        duration-300
      "
    >
      <div className="flex items-center justify-between">

        {/* Stat Information */}

        <div>
          <p className="text-gray-400 text-sm font-medium">
            {title}
          </p>

          <h2 className="text-2xl font-bold text-white mt-1">
            {value}
          </h2>
        </div>

        {/* Icon */}

        <div className="text-cyan-400 bg-cyan-400/10 p-3 rounded-lg">
          {icon}
        </div>

      </div>
    </div>
  );
}

export default StatCard;