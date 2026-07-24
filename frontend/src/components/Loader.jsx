import { LoaderCircle } from "lucide-react";

function Loader({
  title = "Processing...",
  subtitle = "Please wait while AI analyzes your data."
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12">

      <LoaderCircle
        size={60}
        className="text-cyan-400 animate-spin"
      />

      <h2 className="text-2xl font-semibold text-white mt-6">
        {title}
      </h2>

      <p className="text-gray-400 mt-2">
        {subtitle}
      </p>

    </div>
  );
}

export default Loader;