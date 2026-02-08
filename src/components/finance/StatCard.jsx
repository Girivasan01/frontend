const StatCard = ({ label, value, color, icon, gradient = "from-blue-500 to-purple-600" }) => {
  return (
    <div className="group relative overflow-hidden bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 hover:scale-105">
      {/* Decorative background gradient */}
      <div className={`absolute -right-8 -top-8 w-32 h-32 bg-gradient-to-br ${gradient} opacity-10 rounded-full group-hover:scale-150 transition-transform duration-700`}></div>
      
      {/* Top gradient accent line */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient}`}></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          {/* LEFT */}
          <div className="flex-1">
            <p className="text-xs font-bold tracking-wider text-gray-500 uppercase mb-3">
              {label}
            </p>

            <div className="flex items-baseline gap-2">
              <p className={`text-4xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                {value}
              </p>
            </div>

            {/* Animated progress bar */}
            <div className="mt-4 h-1 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${gradient} rounded-full transition-all duration-1000 ease-out group-hover:w-full`}
                style={{ width: '60%' }}
              ></div>
            </div>
          </div>

          {/* RIGHT ICON */}
          {icon && (
            <div className={`relative h-14 w-14 flex items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
              <div className="text-white">
                {icon}
              </div>
              
              {/* Icon glow effect */}
              <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300 -z-10`}></div>
            </div>
          )}
        </div>
      </div>

      {/* Shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

      {/* Bottom animated border */}
      <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r ${gradient} transition-all duration-500`}></div>
    </div>
  );
};

export default StatCard;