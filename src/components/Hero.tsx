export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-teal-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 items-center gap-10">

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-950 leading-tight">
            Find the Right Doctor for Your Health Needs
          </h1>

          <p className="text-lg text-blue-900 mt-4">
            Search qualified doctors by name, specialty or condition
            and book an appointment easily.
          </p>

          {/* Search Bar */}
          <div className="mt-8 flex bg-white rounded-xl shadow-md p-2">
            <input
              type="text"
              placeholder="Search for a doctor, specialty or condition..."
              className="flex-1 min-w-0 px-3 py-3 outline-none text-gray-700"
            />

            <button className="bg-blue-900 text-white px-6 rounded-lg hover:bg-teal-600 transition">
              Search
            </button>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">

            <div className="flex items-center gap-3">
              <span className="text-3xl text-teal-500">▣</span>
              <p className="text-sm font-medium text-blue-950">
                Book Appointments in Minutes
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-3xl text-teal-500">✓</span>
              <p className="text-sm font-medium text-blue-950">
                Verified Doctors & Professionals
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-3xl text-teal-500">▣</span>
              <p className="text-sm font-medium text-blue-950">
                Online or In-person Consultations
              </p>
            </div>

          </div>
        </div>

        {/* Right Content */}
        <div className="hidden md:flex justify-center items-center">
          <div className="w-80 h-80 rounded-full bg-teal-200 flex items-center justify-center">
            <span className="text-teal-700 text-2xl font-semibold">
              Lordskid
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}