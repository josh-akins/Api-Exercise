function LoadingCard() {
  return (
    
    <div className="flex flex-col items-start rounded-lg border-0 bg-white">
      <div className="w-46 h-46 rounded-t-lg bg-gray-200/90 mb-4 overflow-hidden">
      </div>
      <div className="flex flex-col items-start p-2 justify-start gap-2 border-0">
        <div className="bg-gray-400/90 w-20 h-6 rounded-lg"></div>
        <p className="bg-gray-400/90 w-35 h-3.5 rounded-lg"></p>
        <p className="bg-gray-400/90 w-30 h-2.5 rounded-lg"></p>
        <button className="w-full bg-gray-400/90 h-6 px-4 py-2 rounded-lg">
        </button>
      </div>
    </div>
  );
}

export default LoadingCard;