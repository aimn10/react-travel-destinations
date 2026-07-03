const DestinationCard = ({ placeName, country, budget, duration, season }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
      <div className="h-44 bg-gradient-to-r from-sky-500 to-cyan-400 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">{placeName}</h2>
      </div>

      <div className="p-5">
        <h3 className="text-2xl font-bold mb-2">{placeName}</h3>

        <p className="text-gray-600 mb-1">
          <span className="font-semibold">Country:</span> {country}
        </p>

        <p className="text-gray-600 mb-1">
          <span className="font-semibold">Budget:</span> Rs. {budget}
        </p>

        <p className="text-gray-600 mb-1">
          <span className="font-semibold">Duration:</span> {duration}
        </p>

        <p className="text-gray-600 mb-4">
          <span className="font-semibold">Best Season:</span> {season}
        </p>

        <span
          className={`px-4 py-2 rounded-full text-white font-semibold ${
            budget < 50000 ? "bg-green-500" : "bg-orange-500"
          }`}
        >
          {budget < 50000 ? "Budget Friendly" : "Luxury Trip"}
        </span>
      </div>
    </div>
  );
};

export default DestinationCard;
