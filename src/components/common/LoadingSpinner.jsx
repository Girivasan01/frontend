export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#0A1B4D] border-r-[#0A1B4D] animate-spin"></div>
      </div>
    </div>
  );
};