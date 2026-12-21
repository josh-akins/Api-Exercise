import Card from "./shared/Card";
import LoadingCard from "./shared/LoadingCard";
import Pagination from "./shared/Pagination";

export interface Product {
  id: string | number;
  title?: string;
  price?: number;
  description?: string;
  thumbnail?: string;
}

interface ProductsGridProps {
  products: Product[];
  isLoading: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function ProductsGrid({ products, isLoading, currentPage, totalPages, onPageChange }: ProductsGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <LoadingCard key={index} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="w-full flex justify-center items-center py-12">
        <p className="text-slate-500 text-base sm:text-lg">
          No products found.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
}

export default ProductsGrid;
