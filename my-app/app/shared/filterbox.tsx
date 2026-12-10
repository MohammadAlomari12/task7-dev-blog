"use client";

import type { Author, Category } from "../lib/mock-data";

type FilterBoxProps = {
  authors: Author[];
  categories: Category[];
  selectedAuthorId: string;
  selectedCategory: string;
  onAuthorChange: (authorId: string) => void;
  onCategoryChange: (category: string) => void;
};

export default function FilterBox({
  authors,
  categories,
  selectedAuthorId,
  selectedCategory,
  onAuthorChange,
  onCategoryChange,
}: FilterBoxProps) {
  return (
    <div className="filter-controls">
      <label className="filter-control">
        <span className="visually-hidden">Category</span>
        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-control">
        <span className="visually-hidden">Author</span>
        <select
          aria-label="Filter by author"
          value={selectedAuthorId}
          onChange={(event) => onAuthorChange(event.target.value)}
        >
          <option value="">All authors</option>
          {authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}