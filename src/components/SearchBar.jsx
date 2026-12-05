import { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    const city = text.trim();
    if (!city) return;
    onSearch(city);
    setText('');
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search city, e.g. Trichy"
        aria-label="City name"
      />
      <button type="submit">Search</button>
    </form>
  );
}
