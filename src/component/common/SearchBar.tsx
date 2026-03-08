import { useState, useEffect } from "react";
import useDebounce from "../../hooks/useDebounce";

export default function SearchBar({ onSearch }: any) {
  const [text, setText] = useState("");
  const debounced = useDebounce(text, 500);

  useEffect(() => {
    onSearch(debounced);
  }, [debounced]);

  return (
    <input
      className="w-full p-3 rounded bg-gray-800"
      placeholder="Search movies"
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );
}