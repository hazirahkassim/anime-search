import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../app/store';
import {
  fetchStart,
  fetchSuccess,
  fetchFailure,
  setPage
} from '../features/search/searchSlice';
import { searchAnime } from '../api/jikan';
import SearchBar from '../components/SearchBar';
import AnimeList from '../components/AnimeList';
import "../style.css"
import  Loader  from '../components/Loader'

export default function SearchPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { query, page, results, loading, error, pagination } = useSelector(
    (s: RootState) => s.search
  );

  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // Cancel previous request if any
    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    const controller = new AbortController();
    controllerRef.current = controller;

    dispatch(fetchStart());

    // If empty query, we still call API (it returns many results) but you can opt to skip
    searchAnime(query, page, controller.signal)
      .then((data) => {
        const res = data?.data ?? [];
        const pag = data?.pagination ?? null;
        dispatch(fetchSuccess({ results: res, pagination: pag, page }));
      })
      .catch((err: any) => {
        if (err?.name === 'AbortError') {
          // aborted; ignore
          return;
        }
        const msg = err?.message ?? 'Failed to fetch';
        dispatch(fetchFailure(msg));
      });

    return () => {
      controller.abort();
    };
  }, [query, page, dispatch]);

  const onPrev = () => {
    if (page > 1) dispatch(setPage(page - 1));
  };
  const onNext = () => {
    // Jikan pagination field for has_next_page is `has_next_page` (boolean)
    if (pagination?.has_next_page) dispatch(setPage(page + 1));
  };

  return (
    <div className="container">
      <header>
        <h1 className="header-Title">Anime Search</h1>
      </header>

      <SearchBar />

      {loading && <Loader />}
        {error && <div className="error">Error: {error}</div>}

        {!loading && !error && results.length === 0 && (
        <div className="info">No results. Try another query.</div>
        )}

      <AnimeList items={results} />

      <footer className="pagination">
        <button onClick={onPrev} disabled={page <= 1} className="btn">
          Prev
        </button>
        <div>Page {page}{pagination?.last_visible_page ? ` / ${pagination.last_visible_page}` : ''}</div>
        <button onClick={onNext} disabled={!pagination?.has_next_page} className="btn">
          Next
        </button>
      </footer>
    </div>
  );
}
