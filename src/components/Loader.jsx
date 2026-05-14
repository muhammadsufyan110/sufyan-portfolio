function Loader() {

  return (
    <div className="fixed inset-0 bg-[#020617] flex items-center justify-center z-[999999]">

      <div className="text-center">

        {/* SPINNER */}
        <div className="w-20 h-20 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>

        {/* TEXT */}
        <h1 className="text-3xl font-bold text-white tracking-wide">
          Sufyan
          <span className="text-cyan-400">.</span>
        </h1>

        <p className="text-gray-400 mt-3">
          Loading Portfolio...
        </p>

      </div>

    </div>
  );
}

export default Loader;