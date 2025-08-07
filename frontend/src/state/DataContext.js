import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);

  const fetchItems = useCallback(async ({ q = '', page = 1 } = {}) => {
    try {
      const params = new URLSearchParams();
      if (q) params.append('q', q);
      params.append('limit', 20); // Set fixed limit for pagination size
      params.append('page', page); // Assuming backend supports this

      const res = await fetch(`http://localhost:5001/api/items?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch items');
      const json = await res.json();
      // console.log('Fetched items:', json);

      if (json) {
        setItems(json);
        
        return json;
      } else {
        setItems([]);
        return [];
      }
    } catch (error) {
      console.error(error);
      setItems([]);
      return [];
    }
  }, []);

  return (
    <DataContext.Provider value={{ items, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);

