import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAnimeById } from '../api/jikan';

export default function DetailPage() {
  const { id } = useParams<{ id?: string }>();
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!id) return;
    // Abort previous
    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setErr(null);
    setData(null);

    getAnimeById(Number(id), controller.signal)
      .then((resp) => {
        setData(resp.data ?? resp); // jikan returns { data: { ... } }
        setLoading(false);
      })
      .catch((e: any) => {
        if (e?.name === 'AbortError') return;
        setErr(e.message ?? 'Failed to load');
        setLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [id]);

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to search</Link>
      {loading && <div className="info">Loading detail...</div>}
      {err && <div className="error">Error: {err}</div>}
      {!loading && !err && data && (
        <main className="detail">
          <h1>{data.title}</h1>
          <div className="detail-top">
            <img
              src={data.images?.jpg?.large_image_url ?? data.images?.jpg?.image_url ?? ''}
              alt={data.title}
              className="detail-image"
            />
            <div className="detail-meta">
              <p><strong>Type:</strong> {data.type ?? '—'}</p>
              <p><strong>Episodes:</strong> {data.episodes ?? '—'}</p>
              <p><strong>Score:</strong> {data.score ?? '—'}</p>
              <p><strong>Status:</strong> {data.status ?? '—'}</p>
              <p><strong>Year:</strong> {data.year ?? '—'}</p>
            </div>
          </div>

          <section className="synopsis">
            <h2>Synopsis</h2>
            <p>{data.synopsis ?? 'No synopsis available.'}</p>
          </section>
        </main>
      )}
    </div>
  );
}
