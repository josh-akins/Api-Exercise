import { useEffect, useRef, useState } from "react";
import ProductsGrid from "./productsGrid";
import { Funnel, ChevronDown } from "lucide-react";
import Filters from "./shared/Filters";

function Products({ searchQuery }: { searchQuery: string }) {
  const PRODUCTS_PER_PAGE = 20; 
  const [products, setProducts] = useState<any[]>([]);
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const filterContainerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [isCategoryOpen, setIsCategoryOpen] = useState<boolean>(true);
  const [isBrandOpen, setIsBrandOpen] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const productsPerPage = PRODUCTS_PER_PAGE;
 

  const newCategories = Array.from(
    new Set(
      products
        .map((product: any) => product.category)
        .filter(
          (category): category is string =>
            typeof category === "string" && category.length > 0,
        ),
    ),
  );
  const newBrands = Array.from(
    new Set(
      products
        .map((product: any) => product.brand)
        .filter(
          (brand): brand is string =>
            typeof brand === "string" && brand.length > 0,
        ),
    ),
  );
  function handleCategorySelect(category: string) {
    setSelectedCategory(category === selectedCategory ? null : category);
  }

  function handleBrandSelect(brand: string) {
    setSelectedBrand(brand === selectedBrand ? null : brand);
  }

  function handlePageChange(page: number) {
  setCurrentPage(page);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory =
      !selectedCategory || product.category === selectedCategory;
    const matchesBrand = !selectedBrand || product.brand === selectedBrand;
    const matchesSearch = (product.title ?? "")
      .toLowerCase()
      .includes(normalizedSearchQuery);
    return matchesCategory && matchesBrand && matchesSearch;
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedBrand]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / productsPerPage),
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const startIndex = (safeCurrentPage - 1) * productsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=100",
        );
        const data = await response.json();
        setProducts(data.products);
        setAllProducts(data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  useEffect(() => {
    if (!isFilterOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        filterContainerRef.current &&
        !filterContainerRef.current.contains(event.target as Node)
      ) {
        setIsFilterOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsFilterOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFilterOpen]);

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-slate-900">
            Products
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            showing{" "}
            <span className="font-semibold text-slate-700">
              {filteredProducts.length}
            </span>{" "}
            products for{" "}
            <span className="font-semibold text-blue-600">
              {selectedCategory || selectedBrand || "All"}
            </span>
          </p>
        </div>

        {/* Mobile / Tablet Filter Dropdown */}
        <div ref={filterContainerRef} className="relative lg:hidden shrink-0">
          <button
            type="button"
            aria-expanded={isFilterOpen}
            aria-haspopup="true"
            onClick={() => setIsFilterOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
              isFilterOpen
                ? "bg-blue-50 border-blue-300 text-blue-700"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-2xs"
            }`}
          >
            <Funnel className="w-4 h-4 shrink-0" />
            <span className="whitespace-nowrap">Filters</span>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform duration-150 ${
                isFilterOpen ? "rotate-180 text-blue-600" : ""
              }`}
            />
          </button>

          {isFilterOpen && (
            <div
              role="dialog"
              aria-label="Product filters"
              className="absolute right-0 top-full mt-2 w-64 sm:w-72 rounded-xl bg-white border border-slate-200 shadow-xl p-3.5 z-30 [&_button]:whitespace-nowrap"
            >
              <Filters
                categories={newCategories}
                brands={newBrands}
                selectedCategory={selectedCategory}
                selectedBrand={selectedBrand}
                onCategorySelect={handleCategorySelect}
                onBrandSelect={handleBrandSelect}
                isCategoryOpen={isCategoryOpen}
                setIsCategoryOpen={setIsCategoryOpen}
                isBrandOpen={isBrandOpen}
                setIsBrandOpen={setIsBrandOpen}
                allProducts={products}
              />
            </div>
          )}
        </div>
      </div>

      <div className="w-full flex gap-4 flex-col lg:flex-row items-start">
        <aside className="hidden lg:block w-64 shrink-0">
          <Filters
            categories={newCategories}
            brands={newBrands}
            selectedCategory={selectedCategory}
            selectedBrand={selectedBrand}
            onCategorySelect={handleCategorySelect}
            onBrandSelect={handleBrandSelect}
            isCategoryOpen={isCategoryOpen}
            setIsCategoryOpen={setIsCategoryOpen}
            isBrandOpen={isBrandOpen}
            setIsBrandOpen={setIsBrandOpen}
            allProducts={products}
          />
        </aside>
        <div className="w-full flex-1 min-w-0">
          <ProductsGrid
            products={paginatedProducts}
            isLoading={isLoading}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
}

export default Products;
