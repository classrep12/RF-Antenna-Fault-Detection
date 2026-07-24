function Button({
  children,
  onClick,
  type = "button",
  loading = false,
  disabled = false,
  className = "",
}) {
  const isDisabled = loading || disabled;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`
        w-full
        bg-cyan-500
        hover:bg-cyan-600
        disabled:bg-slate-600
        disabled:cursor-not-allowed
        disabled:opacity-70
        text-white
        font-semibold
        py-3
        rounded-xl
        transition-all
        duration-300
        shadow-lg
        hover:shadow-cyan-500/30
        hover:scale-[1.02]
        ${className}
      `}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}

export default Button;