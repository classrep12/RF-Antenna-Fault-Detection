import {
  Cpu,
  Radio,
  BrainCircuit,
  Target,
  Upload,
  FileInput,
  BarChart3,
  ShieldCheck,
  Database,
  Code2,
  Server,
  Layers3,
} from "lucide-react";

import Card from "../components/Card";

function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      {/* ================================================== */}
      {/* ABOUT HERO */}
      {/* ================================================== */}

      <Card className="px-6 py-10 md:px-10 md:py-12">

        <div className="max-w-4xl mx-auto text-center">

          <p className="text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3">
            About the Project
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 leading-tight">
            RF Antenna Fault Detection
          </h1>

          <p className="text-gray-300 text-base md:text-lg mt-4 max-w-3xl mx-auto leading-relaxed">
            An AI-powered machine learning system designed to detect and
            classify faults in RF antennas using antenna design and
            performance parameters.
          </p>

        </div>

      </Card>


      {/* ================================================== */}
      {/* PROJECT OVERVIEW & OBJECTIVE */}
      {/* ================================================== */}

      <div className="grid lg:grid-cols-2 gap-6 mt-8">

        {/* Project Overview */}

        <Card className="px-6 py-7">

          <div className="flex items-center gap-3 mb-5">

            <div className="bg-cyan-400/10 p-3 rounded-lg">
              <Radio
                className="text-cyan-400"
                size={26}
              />
            </div>

            <h2 className="text-2xl font-bold text-white">
              Project Overview
            </h2>

          </div>

          <div className="space-y-4 text-gray-300 text-sm md:text-base leading-relaxed">

            <p>
              RF antennas are essential components in wireless communication
              systems. Their performance can be affected by different types
              of physical and electrical faults, which may reduce signal
              quality and system reliability.
            </p>

            <p>
              This project uses machine learning to analyze RF antenna
              parameters and identify the most likely fault condition.
              The system supports both individual parameter-based prediction
              and batch prediction using CSV datasets.
            </p>

            <p>
              The goal is to provide a fast and accessible approach for
              preliminary antenna fault analysis using an AI-driven
              prediction system.
            </p>

          </div>

        </Card>


        {/* Project Objective */}

        <Card className="px-6 py-7">

          <div className="flex items-center gap-3 mb-5">

            <div className="bg-cyan-400/10 p-3 rounded-lg">
              <Target
                className="text-cyan-400"
                size={26}
              />
            </div>

            <h2 className="text-2xl font-bold text-white">
              Project Objective
            </h2>

          </div>

          <div className="space-y-4 text-gray-300 text-sm md:text-base leading-relaxed">

            <p>
              The primary objective of this system is to use machine learning
              techniques for automated RF antenna fault classification.
            </p>

            <p>
              Instead of manually analyzing multiple antenna parameters,
              users can provide the required input values and obtain an
              AI-generated prediction along with its confidence score.
            </p>

            <p>
              The system is designed to simplify the fault detection process
              and provide useful insights that can support antenna testing
              and maintenance workflows.
            </p>

          </div>

        </Card>

      </div>


      {/* ================================================== */}
      {/* AI APPROACH */}
      {/* ================================================== */}

      <Card className="mt-8 px-6 py-7 md:px-8">

        <div className="flex items-center gap-3 mb-6">

          <div className="bg-cyan-400/10 p-3 rounded-lg">
            <BrainCircuit
              className="text-cyan-400"
              size={26}
            />
          </div>

          <div>

            <p className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
              Machine Learning
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
              AI-Based Fault Classification
            </h2>

          </div>

        </div>

        <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-5xl">
          The system uses a Balanced Random Forest machine learning model
          trained to classify RF antenna conditions based on multiple input
          parameters. The model analyzes the provided antenna characteristics
          and generates a predicted fault class along with a confidence score
          and the top three most probable predictions.
        </p>

      </Card>


      {/* ================================================== */}
      {/* MODEL HIGHLIGHTS */}
      {/* ================================================== */}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">

          <Cpu
            className="text-cyan-400 mb-3"
            size={26}
          />

          <h3 className="text-lg font-semibold text-white">
            Balanced Random Forest
          </h3>

          <p className="text-gray-400 text-sm mt-2 leading-relaxed">
            A machine learning ensemble approach used for classifying
            different RF antenna fault conditions.
          </p>

        </div>


        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">

          <Radio
            className="text-cyan-400 mb-3"
            size={26}
          />

          <h3 className="text-lg font-semibold text-white">
            RF Parameters
          </h3>

          <p className="text-gray-400 text-sm mt-2 leading-relaxed">
            The prediction system analyzes multiple antenna design and
            performance parameters as model inputs.
          </p>

        </div>


        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 sm:col-span-2 lg:col-span-1">

          <Target
            className="text-cyan-400 mb-3"
            size={26}
          />

          <h3 className="text-lg font-semibold text-white">
            Fault Classification
          </h3>

          <p className="text-gray-400 text-sm mt-2 leading-relaxed">
            The model predicts the most likely antenna fault and provides
            additional prediction probabilities for comparison.
          </p>

        </div>

      </div>


      {/* ================================================== */}
      {/* HOW IT WORKS */}
      {/* ================================================== */}

      <Card className="mt-8 px-6 py-7 md:px-8">

        <div className="mb-7">

          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
            System Workflow
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
            How It Works
          </h2>

          <p className="text-gray-400 text-sm md:text-base mt-2">
            The system follows a simple workflow to transform antenna
            parameters into an AI-generated fault prediction.
          </p>

        </div>


        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {/* Step 1 */}

          <div className="relative bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <div className="flex items-center justify-between mb-4">

              <div className="bg-cyan-400/10 p-3 rounded-lg">
                <FileInput
                  className="text-cyan-400"
                  size={24}
                />
              </div>

              <span className="text-cyan-400 font-bold text-lg">
                01
              </span>

            </div>

            <h3 className="text-lg font-semibold text-white">
              Input Data
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Provide RF antenna parameters through manual entry or
              upload a CSV dataset.
            </p>

          </div>


          {/* Step 2 */}

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <div className="flex items-center justify-between mb-4">

              <div className="bg-cyan-400/10 p-3 rounded-lg">
                <Database
                  className="text-cyan-400"
                  size={24}
                />
              </div>

              <span className="text-cyan-400 font-bold text-lg">
                02
              </span>

            </div>

            <h3 className="text-lg font-semibold text-white">
              Data Processing
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              The input parameters are prepared and passed to the trained
              machine learning model for inference.
            </p>

          </div>


          {/* Step 3 */}

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <div className="flex items-center justify-between mb-4">

              <div className="bg-cyan-400/10 p-3 rounded-lg">
                <BrainCircuit
                  className="text-cyan-400"
                  size={24}
                />
              </div>

              <span className="text-cyan-400 font-bold text-lg">
                03
              </span>

            </div>

            <h3 className="text-lg font-semibold text-white">
              AI Prediction
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              The Balanced Random Forest model analyzes the input and
              predicts the most likely fault condition.
            </p>

          </div>


          {/* Step 4 */}

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <div className="flex items-center justify-between mb-4">

              <div className="bg-cyan-400/10 p-3 rounded-lg">
                <BarChart3
                  className="text-cyan-400"
                  size={24}
                />
              </div>

              <span className="text-cyan-400 font-bold text-lg">
                04
              </span>

            </div>

            <h3 className="text-lg font-semibold text-white">
              Results
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              The system displays the predicted fault, confidence score,
              top three predictions, and recommendation.
            </p>

          </div>

        </div>

      </Card>


      {/* ================================================== */}
      {/* PREDICTION MODES */}
      {/* ================================================== */}

      <div className="grid lg:grid-cols-2 gap-6 mt-8">

        {/* Manual Prediction */}

        <Card className="px-6 py-7">

          <div className="flex items-center gap-3 mb-5">

            <div className="bg-cyan-400/10 p-3 rounded-lg">
              <FileInput
                className="text-cyan-400"
                size={26}
              />
            </div>

            <h2 className="text-2xl font-bold text-white">
              Manual Prediction
            </h2>

          </div>

          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            The manual prediction mode allows users to enter individual RF
            antenna parameters directly into the application. The AI model
            processes these values and provides an immediate fault prediction
            with confidence information.
          </p>

        </Card>


        {/* CSV Prediction */}

        <Card className="px-6 py-7">

          <div className="flex items-center gap-3 mb-5">

            <div className="bg-cyan-400/10 p-3 rounded-lg">
              <Upload
                className="text-cyan-400"
                size={26}
              />
            </div>

            <h2 className="text-2xl font-bold text-white">
              CSV Batch Prediction
            </h2>

          </div>

          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            The CSV prediction mode is designed for batch processing. Users
            can upload a dataset containing multiple antenna samples and
            receive a processed CSV file containing the corresponding
            predictions.
          </p>

        </Card>

      </div>


      {/* ================================================== */}
      {/* INPUT PARAMETERS */}
      {/* ================================================== */}

      <Card className="mt-8 px-6 py-7 md:px-8">

        <div className="flex items-center gap-3 mb-6">

          <div className="bg-cyan-400/10 p-3 rounded-lg">
            <Database
              className="text-cyan-400"
              size={26}
            />
          </div>

          <div>

            <p className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
              Model Inputs
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
              RF Antenna Parameters
            </h2>

          </div>

        </div>

        <p className="text-gray-400 text-sm md:text-base mb-6">
          The machine learning model uses multiple RF antenna parameters
          as input features for fault classification.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">

          {[
            "Length",
            "Width",
            "Height",
            "Permittivity",
            "Conductivity",
            "Bend",
            "Feed",
            "S11",
            "VSWR",
            "Gain",
            "Efficiency",
            "Bandwidth",
            "Epsilon_r",
          ].map((parameter) => (

            <div
              key={parameter}
              className="bg-slate-900/70 border border-slate-700 rounded-lg px-4 py-3 text-center"
            >
              <span className="text-gray-300 text-sm">
                {parameter}
              </span>
            </div>

          ))}

        </div>

      </Card>


      {/* ================================================== */}
      {/* PREDICTION OUTPUT */}
      {/* ================================================== */}

      <Card className="mt-8 px-6 py-7 md:px-8">

        <div className="flex items-center gap-3 mb-6">

          <div className="bg-cyan-400/10 p-3 rounded-lg">
            <ShieldCheck
              className="text-cyan-400"
              size={26}
            />
          </div>

          <div>

            <p className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
              AI Results
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
              Prediction Output
            </h2>

          </div>

        </div>

        <div className="grid sm:grid-cols-3 gap-4">

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <h3 className="text-white font-semibold">
              Fault Type
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              The predicted RF antenna fault class.
            </p>

          </div>


          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <h3 className="text-white font-semibold">
              Confidence
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              The model's confidence level for the predicted class.
            </p>

          </div>


          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <h3 className="text-white font-semibold">
              Top 3 Predictions
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              The three most probable fault classes with their probabilities.
            </p>

          </div>

        </div>

      </Card>


      {/* ================================================== */}
      {/* TECHNOLOGY STACK */}
      {/* ================================================== */}

      <Card className="mt-8 px-6 py-7 md:px-8">

        <div className="mb-6">

          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
            Built With
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
            Technology Stack
          </h2>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <Code2
              className="text-cyan-400 mb-3"
              size={26}
            />

            <h3 className="text-white font-semibold">
              Frontend
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              React, React Router, Tailwind CSS
            </p>

          </div>


          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <Server
              className="text-cyan-400 mb-3"
              size={26}
            />

            <h3 className="text-white font-semibold">
              Backend
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              FastAPI and Python
            </p>

          </div>


          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <BrainCircuit
              className="text-cyan-400 mb-3"
              size={26}
            />

            <h3 className="text-white font-semibold">
              Machine Learning
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              Balanced Random Forest
            </p>

          </div>


          <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-5">

            <Layers3
              className="text-cyan-400 mb-3"
              size={26}
            />

            <h3 className="text-white font-semibold">
              Application
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              AI-powered RF fault classification
            </p>

          </div>

        </div>

      </Card>


      {/* ================================================== */}
      {/* FINAL SUMMARY */}
      {/* ================================================== */}

      <Card className="mt-8 px-6 py-8 md:px-10 text-center">

        <div className="max-w-4xl mx-auto">

          <h2 className="text-2xl md:text-3xl font-bold text-cyan-400">
            Making RF Fault Detection Smarter
          </h2>

          <p className="text-gray-300 text-sm md:text-base leading-relaxed mt-4">
            This project demonstrates how machine learning can be integrated
            with a modern web application to simplify RF antenna fault
            classification. By combining structured antenna data, a trained
            machine learning model, and an intuitive user interface, the
            system provides a practical approach to AI-assisted antenna
            analysis.
          </p>

        </div>

      </Card>

    </div>
  );
}

export default About;