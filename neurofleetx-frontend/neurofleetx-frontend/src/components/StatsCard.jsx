const StatsCard = ({ title, value, sub, icon: Icon, color = "from-blue-500 to-blue-600" }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:scale-105 hover:border-blue-200">
      <div className="flex items-center justify-between">
        {Icon && (
          <div className={`p-3 bg-gradient-to-br ${color} rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        )}
        
        <div className="flex-1 ml-4">
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
          {sub && (
            <p className="text-xs text-gray-400 mt-1 flex items-center">
              {sub}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;