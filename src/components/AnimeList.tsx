import { Link } from 'react-router-dom';
import type { AnimeShort } from '../features/search/searchSlice';

export default function AnimeList({ items }: { items: AnimeShort[] }) {
  return (
    <ul className="anime-list">
      {items.map((it) => (
        <li key={it.mal_id} className="anime-item">
          <img
            src={it.images?.jpg?.image_url ?? it.images?.webp?.image_url ?? ''}
            alt={it.title}
            className="anime-thumb"
            width={90}
            height={125}
          />
          <div className="anime-meta">
            <Link to={`/anime/${it.mal_id}`} className="anime-title">
              {it.title}
            </Link>
            <p className="anime-synopsis">{it.synopsis ?? 'No synopsis available'}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
