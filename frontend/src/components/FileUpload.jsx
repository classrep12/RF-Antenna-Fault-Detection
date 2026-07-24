import { Upload, FileText } from "lucide-react";

function FileUpload({ file, onChange }) {
  return (
    <div className="w-full">

      <label
        htmlFor="csvFile"
        className="
          flex
          flex-col
          items-center
          justify-center
          w-full
          h-72
          border-2
          border-dashed
          border-cyan-500
          rounded-2xl
          cursor-pointer
          bg-slate-800
          hover:bg-slate-700
          transition-all
          duration-300
        "
      >

        <Upload
          size={60}
          className="text-cyan-400 mb-5"
        />

        <h2 className="text-2xl font-semibold text-white">
          Upload CSV Dataset
        </h2>

        <p className="text-gray-400 mt-2">
          Click anywhere to browse your CSV file
        </p>

        <p className="text-sm text-gray-500 mt-3">
          Only .csv files are supported
        </p>

      </label>

      <input
        id="csvFile"
        type="file"
        accept=".csv"
        className="hidden"
        onChange={onChange}
      />

      {file && (

        <div className="mt-6 flex items-center gap-3 bg-slate-800 p-4 rounded-xl">

          <FileText className="text-cyan-400" />

          <span className="text-white">

            {file.name}

          </span>

        </div>

      )}

    </div>
  );
}

export default FileUpload;