function StatusBadge({ status }) {

  const normal = status === "Normal";

  return (

    <span
      className={`
      px-4
      py-2
      rounded-full
      text-sm
      font-semibold
      ${
        normal
          ? "bg-green-600 text-white"
          : "bg-red-600 text-white"
      }
      `}
    >
      {status}
    </span>

  );
}

export default StatusBadge;