import { useState, type ChangeEvent } from "react";
import "./App.css";
import Products from "./components/Products";
import MainLayout from "./components/sharedLayout/MainLayout";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchQuery(event.currentTarget.value);
  }

  return (
    <MainLayout
      searchQuery={searchQuery}
      handleSearchChange={handleSearchChange}
    >
      <Products searchQuery={searchQuery} />
    </MainLayout>
  );
}

export default App;
