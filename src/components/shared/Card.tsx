function Card({ product}: { product: any }) {
  return (
    <div className="w-full min-w-0 min-h-[320px]
      flex flex-col
      rounded-lg shadow-md bg-white overflow-hidden
      sm:min-h-[360px]
      md:min-h-[400px]">
      {/* Image Container */}
      <div
        className=" w-full h-36
        sm:h-40
        md:h-48
        bg-slate-100/90 overflow-hidden"
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full flex flex-col flex-1 justify-between p-3 md:p-4 gap-2 md:gap-3">
        <div>
          <h3 className="text-base md:text-lg font-bold truncate">
            {product.title}
          </h3>
          <p className="text-xs md:text-sm text-gray-600 line-clamp-2 mt-1">
            {product.description}
          </p>
        </div>

        <div className="flex flex-col gap-2 mt-auto">
          <p className="font-bold text-sm md:text-base">${product.price.toFixed(2)}</p>
          <button className="w-full bg-blue-500 text-white px-3 py-2 rounded-2xl hover:bg-blue-600 transition-colors duration-300 text-xs sm:text-sm md:text-base">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;
