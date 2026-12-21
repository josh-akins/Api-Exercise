import type { ChangeEvent, ReactNode } from "react";
import Nav from "./Nav";

interface MainLayoutProps {
  children: ReactNode;
  searchQuery: string;
  handleSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

function MainLayout({
  children,
  searchQuery,
  handleSearchChange,
}: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <Nav handleSearchChange={handleSearchChange} searchQuery={searchQuery} />
      </header>
      <main data-search-query={searchQuery}>
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
