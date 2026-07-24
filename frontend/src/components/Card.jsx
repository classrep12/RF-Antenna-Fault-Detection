function Card({ children, className = "" }) {
  return (
    <div
      className={`
        bg-slate-800/80
        backdrop-blur-md
        border
        border-slate-700
        rounded-2xl
        p-6
        shadow-xl
        transition-all
        duration-300
        hover:border-cyan-500
        hover:shadow-cyan-500/20
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default Card;