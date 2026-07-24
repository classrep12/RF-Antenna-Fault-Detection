import Card from "./Card";
import StatusBadge from "./StatusBadge";
import ProgressBar from "./ProgressBar";

import {
  ShieldAlert,
  ShieldCheck,
  Award,
  TriangleAlert,
  Cpu,
  Activity,
  CheckCircle2,
} from "lucide-react";

function PredictionCard({ prediction }) {
  if (!prediction) return null;

  const isFault = prediction.status === "Fault";

  return (
    <Card className="mt-10">

      {/* Header */}

      <div className="text-center">

        <h2 className="text-3xl font-bold text-cyan-400">
          AI Prediction Report
        </h2>

        <p className="text-gray-400 mt-2">
          Balanced Random Forest Inference
        </p>

        <p className="text-sm text-slate-500 mt-1">
          Generated on {new Date().toLocaleString()}
        </p>

      </div>

      {/* Main Status Icon */}

      <div className="flex justify-center my-8">

        {isFault ? (
          <ShieldAlert
            size={72}
            className="text-red-500"
          />
        ) : (
          <ShieldCheck
            size={72}
            className="text-green-500"
          />
        )}

      </div>

      {/* Summary Cards */}

      <div className="grid md:grid-cols-3 gap-5 mb-10">

        <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">

          <div className="flex items-center gap-2 text-cyan-400">
            <Cpu size={20} />
            <span className="text-sm">Model</span>
          </div>

          <h3 className="text-xl font-bold mt-3">
            Balanced RF
          </h3>

        </div>

        <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">

          <div className="flex items-center gap-2 text-green-400">
            <Activity size={20} />
            <span className="text-sm">Confidence</span>
          </div>

          <h3 className="text-xl font-bold mt-3">
            {prediction.confidence}%
          </h3>

        </div>

        <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">

          <div className="flex items-center gap-2 text-yellow-400">
            <CheckCircle2 size={20} />
            <span className="text-sm">Status</span>
          </div>

          <div className="mt-3">
            <StatusBadge status={prediction.status} />
          </div>

        </div>

      </div>

      {/* Prediction Details */}

      <div className="space-y-8">

        <div>

          <p className="text-gray-400">
            Fault Type
          </p>

          <h2 className="text-3xl font-bold text-white mt-2">
            {prediction.fault}
          </h2>

        </div>

        <div>

          <p className="text-gray-400 mb-3">
            Prediction Confidence
          </p>

          <ProgressBar
            value={prediction.confidence}
          />

        </div>

      </div>

      <hr className="my-10 border-slate-700" />

      {/* Top Predictions */}

      <h3 className="text-2xl font-bold text-white flex items-center gap-2 mb-6">

        <Award className="text-yellow-400" />

        Top 3 AI Predictions

      </h3>

      <div className="space-y-5">

        {prediction.top3_predictions.map((item, index) => (

          <div
            key={index}
            className="bg-slate-900 rounded-xl border border-slate-700 p-5 hover:border-cyan-500 transition"
          >

            <div className="flex justify-between items-center">

              <span className="font-semibold text-lg">

                {index === 0 && "🥇 "}
                {index === 1 && "🥈 "}
                {index === 2 && "🥉 "}

                {item.fault}

              </span>

              <span className="text-cyan-400 font-bold">
                {item.probability}%
              </span>

            </div>

            <div className="mt-3">

              <ProgressBar
                value={item.probability}
              />

            </div>

          </div>

        ))}

      </div>

      <hr className="my-10 border-slate-700" />

      {/* Recommendation */}

      <div className="bg-cyan-900/20 border border-cyan-500 rounded-xl p-6">

        <h3 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">

          <TriangleAlert />

          AI Recommendation

        </h3>

        <p className="text-gray-300 mt-4 leading-7">

          {prediction.status === "Normal"
            ? "No fault has been detected. The antenna appears to be operating normally. Continue periodic monitoring and preventive maintenance to ensure consistent RF performance."
            : `The AI model has detected "${prediction.fault}" with a confidence of ${prediction.confidence}%. It is recommended to inspect the antenna immediately and perform corrective maintenance before further deployment.`}

        </p>

      </div>

    </Card>
  );
}

export default PredictionCard;