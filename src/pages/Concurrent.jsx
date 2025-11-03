import { memo, useEffect, useState, useTransition } from 'react';
import { fetchPhotos } from '../utils';
import { svg_grid, svg_gradient } from '../constants';
import { Concurrent as ProblemStatement } from '../components/Problems';
import EmptyList from '../components/EmptyList';
import Counter from '../components/Counter';

const PhotoItem = memo(({ id, title, url, thumbnailUrl }) => {
  const [src, setSrc] = useState(svg_gradient);
  return (
    <li className="photo-item flow" title={title}>
      <h4 className="text-capitalize text-ellipsis">{`(${id}) ${title}`}</h4>
      <img
        alt={title}
        src={src}
        loading="lazy"
        onError={() => setSrc(svg_grid)}
      />
    </li>
  );
});

const Concurrent = () => {
  const [allPhotos, setAllPhotos] = useState([]);
  const [paginatedPhotos, setPaginatedPhotos] = useState([]);
  const [filteredPhotos, setFilteredPhotos] = useState([]);
  const [filterText, setFilterText] = useState('');
  const [page, setPage] = useState(1);
  const [isPending, startTransition] = useTransition();

  const handleFilterChange = (value) => {
    setPage(1);

    // High priority state change
    setFilterText(value);

    if (!allPhotos.length) return;
    if (!value.trim()) {
      setFilteredPhotos(allPhotos);
      return;
    }

    // Low priority state change
    startTransition(() => {
      const result = allPhotos.filter((photo) => {
        const textMatch =
          !value || photo.title.toLowerCase().includes(value.toLowerCase());

        return textMatch;
      });

      setFilteredPhotos(result);
    });
  };

  const handleShowMore = () => {
    setPage(page + 1);
  };

  useEffect(() => {
    if (!filterText.trim()) {
      const nextPhotos = allPhotos.slice(0, 100 * page);
      setPaginatedPhotos(nextPhotos);
      return;
    }

    const nextPhotos = filteredPhotos.slice(0, 100 * page);
    setPaginatedPhotos(nextPhotos);
  }, [page, filteredPhotos]);

  return (
    <section className="content-section">
      <ProblemStatement />

      <hr />

      <Counter />

      <hr />

      <h3>Concurrency:</h3>
      <div className="button-group">
        <button
          className={`btn btn--primary`}
          onClick={() =>
            fetchPhotos((data = []) => {
              const initialPhotos = data.slice(0, 100);
              setAllPhotos(data);
              setPaginatedPhotos(initialPhotos);
              setFilteredPhotos(initialPhotos);
              setFilterText('');
            })
          }
        >
          Fetch Photos
        </button>
      </div>

      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="filter-text">Filter by title:</label>
          <input
            id="filter-text"
            type="text"
            placeholder="Filter..."
            value={filterText}
            onChange={(e) => handleFilterChange(e.target.value || '')}
            className="filter-input"
          />
        </div>
      </div>

      {allPhotos.length < 1 && <EmptyList />}

      {paginatedPhotos.length > 0 && (
        <div>
          <div className="filter-summary">
            Showing {paginatedPhotos.length} / {allPhotos.length}
            {isPending && <span className="text-muted">Filtering...</span>}
          </div>

          <ul className="photo-grid">
            {paginatedPhotos.map((photo) => (
              <PhotoItem key={photo.id} {...photo} />
            ))}
          </ul>

          <div className="mt-2 center">
            <button className={`btn btn--primary`} onClick={handleShowMore}>
              Show more
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Concurrent;
