import { CheckCircle2, XCircle } from "lucide-react";

function Alert({
  type = "success",
  title,
  message
}) {

  const success = type === "success";

  return (

    <div
      className={`
      rounded-xl
      p-5
      mt-6
      flex
      items-start
      gap-4
      ${
        success
          ? "bg-green-900/30 border border-green-500"
          : "bg-red-900/30 border border-red-500"
      }
      `}
    >

      {success ? (
        <CheckCircle2
          className="text-green-400"
          size={28}
        />
      ) : (
        <XCircle
          className="text-red-400"
          size={28}
        />
      )}

      <div>

        <h3 className="text-white font-semibold">

          {title}

        </h3>

        <p className="text-gray-300 mt-1">

          {message}

        </p>

      </div>

    </div>
  );
}

export default Alert;