"use client";

import { useEffect, useRef } from "react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current && inputRef.current.value !== value) {
      inputRef.current.value = value;
    }
  }, [value]);

  return (
    <label className="search-control">
      <span className="visually-hidden">Search posts by title</span>
      <svg
        aria-hidden="true"
        className="search-control__icon"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5" />
      </svg>
      <input
        type="search"
        defaultValue={value}
        ref={inputRef}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search posts by title..."
      />
    </label>
  );
}