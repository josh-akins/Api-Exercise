import { Search } from "lucide-react";

function Nav({
  searchQuery,
  handleSearchChange,
}: {
  searchQuery: string;
  handleSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="max-w-7xl mx-auto h-14 md:h-16 bg-white flex items-center justify-center *:px-4 sm:px-6 lg:px-8 gap-2 md:gap-4">
      <h1 className="text-base md:text-lg lg:text-xl font-bold">My App</h1>
      <div className="ml-auto mx-1 flex items-center border border-gray-300 rounded-4xl px-2 md:px-3 py-1 md:py-1 cursor-pointer hover:border-gray-400 transition-colors duration-300">
        <Search className="w-3 h-3 md:w-6 md:h-6 text-gray-300 " />
        <input
          type="Search"
          placeholder="Search Products..."
          className="px-3 md:px-9 py-1 border-0 rounded-md text-xs md:text-base focus:outline-none focus:ring-0 placeholder:text-gray-400"
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
    </div>
  );
}
export default Nav;
