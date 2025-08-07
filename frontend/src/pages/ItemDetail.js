import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, Typography, CircularProgress, Alert } from '@mui/material';

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5001/api/items/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Item not found');
        }
        return res.json();
      })
      .then(data => {
        setItem(data);
        setError(null);
      })
      .catch(err => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Card sx={{ maxWidth: 600, margin: 'auto', mt: 3 }}>
      <CardContent>
        <Typography variant="h4" gutterBottom>{item.name}</Typography>
        <Typography variant="subtitle1">Category: {item.category}</Typography>
        <Typography variant="subtitle1">Price: ${item.price}</Typography>
      </CardContent>
    </Card>
  );
}

export default ItemDetail;

