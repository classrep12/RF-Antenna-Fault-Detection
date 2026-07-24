import { useState } from "react";
import api from "../services/api";

import InputField from "../components/InputField";
import Button from "../components/Button";
import PredictionCard from "../components/PredictionCard";

import {
  Ruler,
  Layers3,
  Radio,
  Settings2,
  RotateCcw,
  FlaskConical,
} from "lucide-react";

function ManualPrediction() {
  const [formData, setFormData] = useState({
    Length: "",
    Width: "",
    Height: "",
    Permittivity: "",
    Conductivity: "",
    Bend: "",
    Feed: "",
    S11: "",
    VSWR: "",
    Gain: "",
    Efficiency: "",
    Bandwidth: "",
    epsilon_r: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value === "" ? "" : Number(value),
    });
  }

  function loadSampleData() {
    setError("");
    setResult(null);

    setFormData({
        Length: 46.72,
        Width: 38.62,
        Height: 1.46,
        Permittivity: 1.51,
        Conductivity: 12210.65,
        Bend: 0.56,
        Feed: -10.27,
        S11: -7.09,
        VSWR: 3.41,
        Gain: 5.09,
        Efficiency: 62.26,
        Bandwidth: 102.74,
        epsilon_r: 3.9,
    });
  }

  function resetForm() {
    setError("");
    setResult(null);

    setFormData({
      Length: "",
      Width: "",
      Height: "",
      Permittivity: "",
      Conductivity: "",
      Bend: "",
      Feed: "",
      S11: "",
      VSWR: "",
      Gain: "",
      Efficiency: "",
      Bandwidth: "",
      epsilon_r: "",
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await api.post("/predict", formData);

      setResult(response.data);
    } catch (error) {
      console.error(error);

      setError(
        "Prediction failed. Please check the entered values and try again."
      );
    }

    setLoading(false);
  }

  const geometry = [
    "Length",
    "Width",
    "Height",
  ];

  const material = [
    "Permittivity",
    "Conductivity",
    "epsilon_r",
  ];

  const rf = [
    "Feed",
    "S11",
    "VSWR",
    "Gain",
    "Bandwidth",
  ];

  const performance = [
    "Bend",
    "Efficiency",
  ];

  function renderFields(fields) {
    return fields.map((field) => (
      <InputField
        key={field}
        label={field}
        name={field}
        value={formData[field]}
        onChange={handleChange}
      />
    ));
  }

  const isFormValid = Object.values(formData).every(
    (value) => value !== "" && !Number.isNaN(value)
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      {/* ================================================== */}
      {/* PAGE HEADER */}
      {/* ================================================== */}

      <div className="text-center max-w-3xl mx-auto mb-8">

        <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
          AI-Powered Analysis
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Manual RF Antenna Prediction
        </h1>

        <p className="text-gray-400 text-sm md:text-base mt-3 leading-relaxed">
          Enter the antenna design and performance parameters below to
          identify potential RF antenna faults using the trained AI model.
        </p>

      </div>


      {/* ================================================== */}
      {/* ACTION BUTTONS */}
      {/* ================================================== */}

      <div className="flex flex-wrap justify-center gap-3 mb-8">

        <button
          type="button"
          onClick={loadSampleData}
          className="
            inline-flex
            items-center
            gap-2
            bg-cyan-500
            hover:bg-cyan-600
            text-white
            font-semibold
            px-5
            py-2.5
            rounded-xl
            transition-all
            duration-300
            shadow-lg
            hover:shadow-cyan-500/20
          "
        >
          <FlaskConical size={18} />
          Load Sample Data
        </button>

        <button
          type="button"
          onClick={resetForm}
          className="
            inline-flex
            items-center
            gap-2
            bg-slate-700
            hover:bg-slate-600
            text-gray-200
            font-semibold
            px-5
            py-2.5
            rounded-xl
            transition-all
            duration-300
          "
        >
          <RotateCcw size={18} />
          Reset
        </button>

      </div>


      {/* ================================================== */}
      {/* ERROR MESSAGE */}
      {/* ================================================== */}

      {error && (
        <div className="max-w-5xl mx-auto mb-6">

          <div className="
            flex
            items-start
            gap-3
            rounded-xl
            border
            border-red-500/40
            bg-red-500/10
            px-5
            py-4
          ">

            <span className="text-red-400 text-lg">
              ⚠
            </span>

            <div>

              <p className="text-red-400 font-semibold">
                Prediction Failed
              </p>

              <p className="text-red-300/80 text-sm mt-1">
                {error}
              </p>

            </div>

          </div>

        </div>
      )}


      {/* ================================================== */}
      {/* PREDICTION FORM */}
      {/* ================================================== */}

      <form onSubmit={handleSubmit}>

        <div className="space-y-5">


          {/* ================================================== */}
          {/* GEOMETRY */}
          {/* ================================================== */}

          <div className="
            bg-slate-800
            border
            border-slate-700
            rounded-2xl
            p-5
            md:p-6
          ">

            <div className="flex items-start gap-3 mb-5">

              <div className="bg-cyan-400/10 p-2.5 rounded-lg shrink-0">

                <Ruler
                  className="text-cyan-400"
                  size={23}
                />

              </div>

              <div>

                <h2 className="text-xl font-bold text-white">
                  Antenna Geometry
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  Enter the physical dimensions of the RF antenna.
                </p>

              </div>

            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {renderFields(geometry)}

            </div>

          </div>


          {/* ================================================== */}
          {/* MATERIAL PROPERTIES */}
          {/* ================================================== */}

          <div className="
            bg-slate-800
            border
            border-slate-700
            rounded-2xl
            p-5
            md:p-6
          ">

            <div className="flex items-start gap-3 mb-5">

              <div className="bg-cyan-400/10 p-2.5 rounded-lg shrink-0">

                <Layers3
                  className="text-cyan-400"
                  size={23}
                />

              </div>

              <div>

                <h2 className="text-xl font-bold text-white">
                  Material Properties
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  Provide the electrical and material characteristics of the antenna.
                </p>

              </div>

            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {renderFields(material)}

            </div>

          </div>


          {/* ================================================== */}
          {/* RF PARAMETERS */}
          {/* ================================================== */}

          <div className="
            bg-slate-800
            border
            border-slate-700
            rounded-2xl
            p-5
            md:p-6
          ">

            <div className="flex items-start gap-3 mb-5">

              <div className="bg-cyan-400/10 p-2.5 rounded-lg shrink-0">

                <Radio
                  className="text-cyan-400"
                  size={23}
                />

              </div>

              <div>

                <h2 className="text-xl font-bold text-white">
                  RF Parameters
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  Enter the key RF performance parameters used by the AI model.
                </p>

              </div>

            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {renderFields(rf)}

            </div>

          </div>


          {/* ================================================== */}
          {/* PERFORMANCE & MECHANICAL */}
          {/* ================================================== */}

          <div className="
            bg-slate-800
            border
            border-slate-700
            rounded-2xl
            p-5
            md:p-6
          ">

            <div className="flex items-start gap-3 mb-5">

              <div className="bg-cyan-400/10 p-2.5 rounded-lg shrink-0">

                <Settings2
                  className="text-cyan-400"
                  size={23}
                />

              </div>

              <div>

                <h2 className="text-xl font-bold text-white">
                  Performance & Mechanical
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  Add efficiency and mechanical configuration parameters.
                </p>

              </div>

            </div>

            <div className="grid sm:grid-cols-2 gap-5 max-w-3xl">

              {renderFields(performance)}

            </div>

          </div>


          {/* ================================================== */}
          {/* SUBMIT BUTTON */}
          {/* ================================================== */}

          <div className="max-w-md mx-auto pt-2">

            <Button
              type="submit"
              loading={loading}
              disabled={!isFormValid}
            >
              Predict Fault
            </Button>

            {!isFormValid && (
              <p className="text-center text-gray-500 text-xs mt-3">
                Please fill in all antenna parameters to continue.
              </p>
            )}

          </div>

        </div>

      </form>


      {/* ================================================== */}
      {/* PREDICTION RESULT */}
      {/* ================================================== */}

      {result && (
        <div className="max-w-5xl mx-auto">

          <PredictionCard
            prediction={result.prediction}
          />

        </div>
      )}

    </div>
  );
}

export default ManualPrediction;