import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setQuery } from '../features/search/searchSlice';
import type { AppDispatch } from '../app/store';

export default function SearchBar() {
  const dispatch = useDispatch<AppDispatch>();
  const [local, setLocal] = useState('');
  const timerRef = useRef<number | null>(null);

  // debounce 250ms
  useEffect(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      // dispatch debounced query
      dispatch(setQuery(local.trim()));
    }, 250);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [local, dispatch]);

  return (
    <div className="searchbar">
      <input
        aria-label="Search anime"
        type="search"
        placeholder="Search anime (instant, 250ms debounce)..."
        value={local}
        onChange={(e) => setLocal(e.target.value)}
        className="search-input"
      />
    </div>
  );
}
