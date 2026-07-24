import CSVUploader from "../components/CSVUploader";

import {
  FileSpreadsheet,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

function CSVPrediction() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      {/* ================================================== */}
      {/* PAGE HEADER */}
      {/* ================================================== */}

      <div className="text-center max-w-3xl mx-auto mb-8">

        <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
          Batch AI Analysis
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-white">
          CSV Batch Prediction
        </h1>

        <p className="text-gray-400 text-sm md:text-base mt-3 leading-relaxed">
          Upload your RF antenna dataset to automatically classify antenna
          faults using the trained AI model.
        </p>

      </div>


      {/* ================================================== */}
      {/* PROCESS STEPS */}
      {/* ================================================== */}

      <div className="
        max-w-3xl
        mx-auto
        mb-8
        grid
        grid-cols-1
        sm:grid-cols-3
        gap-3
      ">

        <div className="
          flex
          items-center
          gap-3
          bg-slate-800/60
          border
          border-slate-700
          rounded-xl
          p-3
        ">

          <div className="bg-cyan-400/10 p-2 rounded-lg">
            <FileSpreadsheet
              size={20}
              className="text-cyan-400"
            />
          </div>

          <div>
            <p className="text-white text-sm font-semibold">
              1. Upload
            </p>

            <p className="text-gray-500 text-xs">
              Select your CSV
            </p>
          </div>

        </div>


        <div className="
          flex
          items-center
          gap-3
          bg-slate-800/60
          border
          border-slate-700
          rounded-xl
          p-3
        ">

          <div className="bg-cyan-400/10 p-2 rounded-lg">
            <Sparkles
              size={20}
              className="text-cyan-400"
            />
          </div>

          <div>
            <p className="text-white text-sm font-semibold">
              2. Predict
            </p>

            <p className="text-gray-500 text-xs">
              AI analyzes data
            </p>
          </div>

        </div>


        <div className="
          flex
          items-center
          gap-3
          bg-slate-800/60
          border
          border-slate-700
          rounded-xl
          p-3
        ">

          <div className="bg-cyan-400/10 p-2 rounded-lg">
            <CheckCircle2
              size={20}
              className="text-cyan-400"
            />
          </div>

          <div>
            <p className="text-white text-sm font-semibold">
              3. Download
            </p>

            <p className="text-gray-500 text-xs">
              Get predictions
            </p>
          </div>

        </div>

      </div>


      {/* ================================================== */}
      {/* CSV UPLOADER */}
      {/* ================================================== */}

      <CSVUploader />

    </div>
  );
}

export default CSVPrediction;