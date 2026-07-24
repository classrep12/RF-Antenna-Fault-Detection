function ProgressBar({ value }) {

  return (

    <div className="mt-3">

      <div className="w-full bg-slate-700 rounded-full h-4">

        <div
          className="bg-cyan-400 h-4 rounded-full transition-all duration-700"
          style={{
            width: `${value}%`
          }}
        />

      </div>

      <p className="text-right text-cyan-300 mt-2">

        {value}%

      </p>

    </div>

  );
}

export default ProgressBar;