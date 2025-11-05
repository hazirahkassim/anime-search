export interface AnimeShort {
  mal_id: number;
  url: string;
  images?: any;
  title: string;
  synopsis?: string;
  // add fields you want
}

export interface SearchState {
  query: string;
  page: number;
  results: AnimeShort[];
  lastSearchAt?: number;
  loading: boolean;
  error?: string | null;
  pagination?: {
    current_page: number;
    has_next_page: boolean;
    items_per_page?: number;
    total?: number;
  }
}
