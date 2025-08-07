import React, { useEffect, useState, useRef } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';
import { FixedSizeList as List } from 'react-window';

function Items() {
  const { fetchItems } = useData();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const activeRef = useRef(true);

  useEffect(() => {
    activeRef.current = true;
    async function loadData() {
      setLoading(true);
      try {
        // Pass query and page to fetchItems (assumes it accepts params)
        const data = await fetchItems({ q: query, page });
        if (activeRef.current && Array.isArray(data)) {
          setItems(data);
        } else {
          setItems([]);
        }
      } catch (err) {
        console.error(err);
        setItems([]);
      } finally {
        if (activeRef.current) {
          setLoading(false);
        }
      }
    }
    loadData();
    return () => {
      activeRef.current = false; // cleanup flag on unmount
    };
  }, [fetchItems, query, page]);

  // Virtualized row renderer
  const Row = ({ index, style }) => (
    <div style={style}>
      {items[index] ? (
        <Link to={'/items/' + items[index].id}>{items[index].name}</Link>
      ) : null}
    </div>
  );

  return (
    <div>
      <input
        type="search"
        placeholder="Search items..."
        value={query}
        onChange={e => {
          setQuery(e.target.value);
          setPage(1); // reset page on query change
        }}
        aria-label="Search items"
      />
      {loading ? (
        <p>Loading...</p>
      ) : items && items.length > 0 ? (
        <List
          height={400}
          itemCount={items.length}
          itemSize={35}
          width={'100%'}
        >
          {Row}
        </List>
      ) : (
        <p>No items found.</p>
      )}
      <div>
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
          Prev
        </button>
        <span> Page {page} </span>
        <button onClick={() => setPage(p => p + 1)} disabled={items.length === 0}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Items;

