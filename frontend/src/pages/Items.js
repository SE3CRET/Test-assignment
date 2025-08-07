import React, { useState, useEffect, useRef } from 'react';
import { FixedSizeList as List } from 'react-window';
import { TextField, CircularProgress, Snackbar, Pagination, Card, CardContent, Typography } from '@mui/material';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';

function Items() {
  const { fetchItems } = useData();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [error, setError] = useState(null);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    setLoading(true);
    fetchItems({ q: query, page })
      .then(response => {
        if (isMounted.current) {
          setItems(response.items || []);
          setTotalItems(response.total || 0);
          setLoading(false);
          setError(null);
          console.log('Items fetched:', response);
        }
      })
      .catch(() => {
        if (isMounted.current) {
          setItems([]);
          setError('Failed to load items');
          setLoading(false);
        }
      });
    return () => { isMounted.current = false; };
  }, [query, page, fetchItems]);

  const handleSearchChange = e => {
    setQuery(e.target.value);
    setPage(1);
  };

  const Row = ({ index, style }) => (
    <Card style={style} variant="outlined" key={items[index].id}>
      <CardContent>
        <Typography variant="h6">
          <Link to={'/items/' + items[index].id}>
            {items[index].name}
          </Link>
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Price: ${items[index].price}
        </Typography>
      </CardContent>
    </Card>
  );

  const totalPages = Math.ceil(totalItems / 20);

  return (
    <>
      <TextField
        label="Search Items"
        variant="outlined"
        fullWidth
        margin="normal"
        value={query}
        onChange={handleSearchChange}
        aria-label="Search items"
      />
      {loading ? <CircularProgress /> : (
        items && items.length > 0 ? (
          <List
            height={window.innerHeight - 200}
            itemCount={items.length}
            itemSize={120}
            width="100%"
            overscanCount={5}
          >
            {Row}
          </List>
        ) : (
          <Typography>No items found.</Typography>
        )
      )}
      {totalPages > 1 && (
        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, value) => setPage(value)}
          showFirstButton
          showLastButton
          sx={{ mt: 2 }}
        />
      )}
      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setError(null)}
        message={error}
      />
    </>
  );
}

export default Items;

