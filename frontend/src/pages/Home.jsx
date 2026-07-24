import { Link } from "react-router-dom";
import {
  Cpu,
  Activity,
  Database,
  ShieldAlert,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import Button from "../components/Button";
import Card from "../components/Card";
import StatCard from "../components/StatCard";

function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      {/* ==================== HERO SECTION ==================== */}

      <Card className="px-6 py-10 md:px-10 md:py-12">

        <div className="max-w-4xl mx-auto text-center">

          <p className="text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3">
            AI-Powered Antenna Diagnostics
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 leading-tight">
            RF Antenna Fault Detection
          </h1>

          <p className="text-gray-300 text-base md:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
            Detect and classify RF antenna faults using a
            Balanced Random Forest machine learning model.
          </p>

          <div className="flex justify-center gap-4 mt-7 flex-wrap">

            <Link to="/manual">
              <Button className="w-auto px-6 py-3">
                <span className="flex items-center gap-2">
                  Manual Prediction
                  <ArrowRight size={18} />
                </span>
              </Button>
            </Link>

            <Link to="/csv">
              <Button className="w-auto px-6 py-3">
                <span className="flex items-center gap-2">
                  CSV Prediction
                  <ArrowRight size={18} />
                </span>
              </Button>
            </Link>

          </div>

        </div>

      </Card>


      {/* ==================== STATISTICS ==================== */}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

        <StatCard
          title="Accuracy"
          value="83.09%"
          icon={<Activity size={30} />}
        />

        <StatCard
          title="AI Model"
          value="Balanced RF"
          icon={<Cpu size={30} />}
        />

        <StatCard
          title="Features"
          value="13"
          icon={<Database size={30} />}
        />

        <StatCard
          title="Fault Classes"
          value="8"
          icon={<ShieldAlert size={30} />}
        />

      </div>


      {/* ==================== KEY FEATURES ==================== */}

      <Card className="mt-8 px-6 py-7 md:px-8">

        <div className="mb-6">

          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
            What You Can Do
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
            Key Features
          </h2>

          <p className="text-gray-400 text-sm md:text-base mt-2">
            Explore the tools available for intelligent RF antenna
            fault analysis and prediction.
          </p>

        </div>


        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

          {/* Feature 1 */}

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5 hover:border-cyan-500/50 transition-all duration-300">

            <CheckCircle
              size={24}
              className="text-green-400 mb-3"
            />

            <h3 className="text-base font-semibold text-white">
              Manual Prediction
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Enter antenna parameters manually and receive an
              AI-powered fault prediction.
            </p>

          </div>


          {/* Feature 2 */}

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5 hover:border-cyan-500/50 transition-all duration-300">

            <CheckCircle
              size={24}
              className="text-green-400 mb-3"
            />

            <h3 className="text-base font-semibold text-white">
              CSV Batch Prediction
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Upload a complete dataset and generate predictions
              for multiple antenna samples at once.
            </p>

          </div>


          {/* Feature 3 */}

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5 hover:border-cyan-500/50 transition-all duration-300">

            <CheckCircle
              size={24}
              className="text-green-400 mb-3"
            />

            <h3 className="text-base font-semibold text-white">
              Confidence Score
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              View the model's confidence level for every predicted
              antenna fault.
            </p>

          </div>


          {/* Feature 4 */}

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5 hover:border-cyan-500/50 transition-all duration-300">

            <CheckCircle
              size={24}
              className="text-green-400 mb-3"
            />

            <h3 className="text-base font-semibold text-white">
              Top 3 Predictions
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Compare the three most likely fault classes predicted
              by the machine learning model.
            </p>

          </div>


          {/* Feature 5 */}

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5 hover:border-cyan-500/50 transition-all duration-300">

            <CheckCircle
              size={24}
              className="text-green-400 mb-3"
            />

            <h3 className="text-base font-semibold text-white">
              AI Recommendation
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Get a clear recommendation based on the detected
              condition of the RF antenna.
            </p>

          </div>


          {/* Feature 6 */}

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5 hover:border-cyan-500/50 transition-all duration-300">

            <CheckCircle
              size={24}
              className="text-green-400 mb-3"
            />

            <h3 className="text-base font-semibold text-white">
              Responsive Interface
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Use the application comfortably across desktop,
              tablet, and mobile screen sizes.
            </p>

          </div>

        </div>

      </Card>

    </div>
  );
}

export default Home;