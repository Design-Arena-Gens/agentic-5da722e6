'use client';

import { useEffect, useState } from 'react';

type SearchBarProps = {
  placeholder?: string;
  onSearch: (value: string) => void;
};

export function SearchBar({ placeholder, onSearch }: SearchBarProps) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const id = window.setTimeout(() => {
      onSearch(value);
    }, 300);

    return () => window.clearTimeout(id);
  }, [value, onSearch]);

  return (
    <div className="relative w-full">
      <input
        type="search"
        className="w-full rounded-full border border-border/60 bg-white px-5 py-3 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        placeholder={placeholder}
        value={value}
        onChange={event => setValue(event.target.value)}
      />
      <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-primary">
        🔍
      </span>
    </div>
  );
}
