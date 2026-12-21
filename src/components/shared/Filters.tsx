import { Funnel, ChevronDown, ChevronUp } from "lucide-react";

interface FiltersProps {
  categories: string[];
  brands: string[];
  selectedCategory: string | null;
  selectedBrand: string | null;
  onCategorySelect: (category: string) => void;
  onBrandSelect: (brand: string) => void;
  allProducts: Array<{ category: string; brand: string }>;
}

function Filters({
  categories,
  brands,
  selectedCategory,
  selectedBrand,
  onCategorySelect,
  onBrandSelect,
  isCategoryOpen,
  setIsCategoryOpen,
  isBrandOpen,
  setIsBrandOpen,
  allProducts
}: FiltersProps & {
  isCategoryOpen: boolean;
  setIsCategoryOpen: (open: boolean) => void;
  isBrandOpen: boolean;
  setIsBrandOpen: (open: boolean) => void;
}) {
  return (
    <div className="w-full sticky top-4 max-h-[calc(100vh-2rem)] overflow-y-auto sm:w-64 sm:shrink-0 flex flex-col gap-2 pr-1">
      <div className="flex items-center justify-between gap-2 bg-white px-2.5 py-2 rounded-lg border border-gray-200">
        <span className="flex items-center gap-2 text-sm text-gray-500">
          <Funnel className="w-4 h-4 text-gray-500" />
          <span className="text-base font-semibold text-gray-800">Filters</span>
        </span>

        <button
          onClick={() => {
            onCategorySelect("");
            onBrandSelect("");
          }}
          type="button"
          className="text-sm text-blue-500 hover:text-blue-700 cursor-pointer whitespace-nowrap"
        >
          Clear All
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {/* Category */}
        <div className="flex flex-col bg-white px-2.5 py-2 rounded-lg border border-gray-200">
          <button
            type="button"
            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            className="flex items-center justify-between w-full border-b border-gray-200 pb-2 cursor-pointer"
          >
            <span className="text-sm font-semibold text-gray-800">
              Category
            </span>
            {isCategoryOpen ? (
              <ChevronUp className="w-4 h-4 text-gray-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-500" />
            )}
          </button>

          {isCategoryOpen && (
            <ul className="mt-2 flex flex-col gap-1">
              {categories.map((category) => (
                <li key={category}>
                  <label className="flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm text-slate-700 hover:bg-slate-100 hover:text-blue-600 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2.5">
                      <input
                      type="checkbox"
                      checked={selectedCategory === category}
                      onChange={() => onCategorySelect(category)}
                      className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500/30 cursor-pointer shrink-0"
                    />
                    <span className="capitalize truncate">{category}</span>
                    </div>
                    <span className="capitalize truncate">{allProducts.filter((p) => p.category === category).length}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Brand */}
        <div className="flex flex-col bg-white px-2.5 py-2 rounded-lg border border-gray-200">
          <button
            type="button"
            onClick={() => setIsBrandOpen(!isBrandOpen)}
            className="flex items-center justify-between w-full border-b border-gray-200 pb-2 cursor-pointer"
          >
            <span className="text-sm font-semibold text-gray-800">Brand</span>
            {isBrandOpen ? (
              <ChevronUp className="w-4 h-4 text-gray-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-500" />
            )}
          </button>

          {isBrandOpen && (
            <ul className="mt-2 flex flex-col gap-1">
              {brands.map((brand) => (
                <li key={brand}>
                  <label className="flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm text-slate-700 hover:bg-slate-100 hover:text-blue-600 cursor-pointer transition-colors">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={selectedBrand === brand}
                        onChange={() => onBrandSelect(brand)}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500/30 cursor-pointer shrink-0"
                      />
                      <span className="capitalize truncate">{brand}</span>
                    </div>
                    <span className="capitalize truncate">{allProducts.filter((p) => p.brand === brand).length}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Filters;
