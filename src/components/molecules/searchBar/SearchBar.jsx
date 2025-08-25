import React from "react";
import { Search } from "lucide-react"; // icon lib

const SearchBar = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <div className="relative w-full max-w-sm p-2">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 ml-2" size={18} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
      />
    </div>
  );
};

export default SearchBar;