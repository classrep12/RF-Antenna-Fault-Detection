import { useState, useEffect } from "react";
import api from "../services/api";

import Card from "./Card";
import Button from "./Button";
import FileUpload from "./FileUpload";

import {
  CheckCircle2,
  Download,
  RotateCcw,
  AlertCircle,
} from "lucide-react";

function CSVUploader() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function handleFileChange(e) {
    const selectedFile = e.target.files[0];

    if (!selectedFile) {
      return;
    }

    // Check CSV file
    if (!selectedFile.name.toLowerCase().endsWith(".csv")) {
      setFile(null);
      setSuccess(false);
      setDownloadUrl(null);
      setError("Please select a valid CSV file.");
      return;
    }

    setFile(selectedFile);
    setSuccess(false);
    setDownloadUrl(null);
    setError("");
  }

  async function handleUpload() {
    if (!file) {
      setError("Please select a CSV file first.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    const formData = new FormData();

    formData.append("file", file);

    try {
      const response = await api.post(
        "/predict-csv",
        formData,
        {
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(response.data);

      setDownloadUrl(url);
      setSuccess(true);

    } catch (error) {
      console.error("CSV Prediction Error:", error);

      setError(
        "CSV prediction failed. Please check your file and try again."
      );

      setSuccess(false);
    } finally {
      setLoading(false);
    }
  }

  function resetPrediction() {
    if (downloadUrl) {
      window.URL.revokeObjectURL(downloadUrl);
    }

    setFile(null);
    setSuccess(false);
    setDownloadUrl(null);
    setError("");

    const input = document.querySelector(
      'input[type="file"]'
    );

    if (input) {
      input.value = "";
    }
  }

  // Clean up object URL when component unmounts
  useEffect(() => {
    return () => {
      if (downloadUrl) {
        window.URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  return (
    <Card className="max-w-3xl mx-auto">

      {/* ============================= */}
      {/* UPLOAD SECTION */}
      {/* ============================= */}

      {!success && (
        <>

          <div className="text-center mb-6">

            <h2 className="text-2xl font-bold text-white">
              Upload Your CSV Dataset
            </h2>

            <p className="text-gray-400 mt-2">
              Upload your RF antenna dataset for batch fault prediction.
            </p>

          </div>


          {/* File Upload */}

          <FileUpload
            file={file}
            onChange={handleFileChange}
          />


          {/* Selected File */}

          {file && (
            <div className="
              mt-6
              bg-slate-800
              border
              border-cyan-500/50
              rounded-xl
              p-4
            ">

              <p className="text-gray-400 text-sm">
                Selected File
              </p>

              <p className="text-cyan-300 font-semibold mt-1 break-all">
                📄 {file.name}
              </p>

            </div>
          )}


          {/* Error */}

          {error && (
            <div className="
              mt-6
              flex
              items-center
              gap-3
              bg-red-900/20
              border
              border-red-500/50
              rounded-xl
              p-4
            ">

              <AlertCircle
                size={20}
                className="text-red-400 shrink-0"
              />

              <p className="text-red-400 font-semibold">
                {error}
              </p>

            </div>
          )}


          {/* Predict Button */}

          <div className="mt-8">

            <Button
              onClick={handleUpload}
              loading={loading}
            >
              Predict CSV
            </Button>

          </div>


          {/* Processing Message */}

          {loading && (
            <div className="
              mt-5
              text-center
              bg-slate-900
              border
              border-slate-700
              rounded-xl
              p-4
            ">

              <p className="text-cyan-400 font-medium">
                Processing your dataset...
              </p>

              <p className="text-gray-500 text-sm mt-1">
                Please wait while the AI model generates predictions.
              </p>

            </div>
          )}

        </>
      )}


      {/* ============================= */}
      {/* SUCCESS SECTION */}
      {/* ============================= */}

      {success && (
        <div className="text-center">

          <CheckCircle2
            size={60}
            className="text-green-400 mx-auto"
          />

          <h2 className="
            text-2xl
            font-bold
            text-green-400
            mt-5
          ">
            Prediction Completed Successfully
          </h2>

          <p className="text-gray-400 mt-3">
            Your CSV dataset has been processed successfully.
          </p>


          {/* File Information */}

          <div className="
            mt-6
            bg-slate-900
            border
            border-slate-700
            rounded-xl
            p-4
          ">

            <p className="text-gray-400 text-sm">
              Processed File
            </p>

            <p className="text-white font-semibold mt-1 break-all">
              {file?.name}
            </p>

          </div>


          {/* Actions */}

          <div className="
            flex
            flex-col
            sm:flex-row
            gap-4
            mt-7
          ">

            <a
              href={downloadUrl}
              download="Predicted_RF_Antenna.csv"
              className="flex-1"
            >

              <button
                type="button"
                className="
                  w-full
                  bg-cyan-500
                  hover:bg-cyan-600
                  text-white
                  font-semibold
                  py-3
                  rounded-xl
                  transition
                  flex
                  items-center
                  justify-center
                  gap-2
                "
              >

                <Download size={18} />

                Download Predicted CSV

              </button>

            </a>


            <button
              type="button"
              onClick={resetPrediction}
              className="
                flex-1
                bg-slate-700
                hover:bg-slate-600
                text-white
                font-semibold
                py-3
                rounded-xl
                transition
                flex
                items-center
                justify-center
                gap-2
              "
            >

              <RotateCcw size={18} />

              Predict Another File

            </button>

          </div>

        </div>
      )}

    </Card>
  );
}

export default CSVUploader;