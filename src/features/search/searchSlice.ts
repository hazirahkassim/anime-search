import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
export interface AnimeShort {
  mal_id: number;
  title: string;
  synopsis?: string | null;
  images?: {
    jpg?: { image_url?: string; large_image_url?: string };
    webp?: { image_url?: string; large_image_url?: string };
  };
  [k: string]: any;
}

export interface PaginationMeta {
  current_page?: number;
  has_next_page?: boolean;
  items_per_page?: number;
  last_visible_page?: number;
  [k: string]: any;
}

export interface SearchState {
  query: string;
  page: number;
  results: AnimeShort[];
  loading: boolean;
  error: string | null;
  pagination?: PaginationMeta | null;
  lastSearchAt?: number | null;
}

const initialState: SearchState = {
  query: '',
  page: 1,
  results: [],
  loading: false,
  error: null,
  pagination: null,
  lastSearchAt: null
};

const slice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.page = 1; // reset page when query changes
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    fetchStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchSuccess(
      state,
      action: PayloadAction<{ results: AnimeShort[]; pagination?: PaginationMeta | null; page: number }>
    ) {
      state.loading = false;
      state.results = action.payload.results;
      state.pagination = action.payload.pagination ?? null;
      state.page = action.payload.page;
      state.error = null;
      state.lastSearchAt = Date.now();
    },
    fetchFailure(state, action: PayloadAction<string | null>) {
      state.loading = false;
      state.error = action.payload ?? 'Unknown error';
    }
  }
});

export const { setQuery, setPage, fetchStart, fetchSuccess, fetchFailure } = slice.actions;
export default slice.reducer;
