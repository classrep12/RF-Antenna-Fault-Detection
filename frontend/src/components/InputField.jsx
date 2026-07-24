function InputField({
  label,
  name,
  value,
  onChange,
  type = "number",
  placeholder,
}) {
  return (
    <div className="flex flex-col">

      <label className="mb-2 text-sm font-semibold text-slate-300">
        {label}
        <span className="text-red-400 ml-1">*</span>
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder || `Enter ${label}`}
        className="
          w-full
          rounded-xl
          border
          border-slate-600
          bg-slate-800
          px-4
          py-3
          text-white
          transition-all
          duration-200
          outline-none
          placeholder:text-slate-500
          focus:border-cyan-400
          focus:ring-2
          focus:ring-cyan-500/30
          hover:border-cyan-500
        "
      />

    </div>
  );
}

export default InputField;