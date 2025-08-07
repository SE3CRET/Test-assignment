const request = require('supertest');
const express = require('express');
const itemsRouter = require('../src/routes/items');

const app = express();
app.use(express.json());
app.use('/api/items', itemsRouter);

describe('Items API Tests', () => {
  test('GET /api/items returns list of items', async () => {
    const response = await request(app).get('/api/items');
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('GET /api/items/:id returns item for valid id', async () => {
    // First get all items to find a valid id
    const allItemsRes = await request(app).get('/api/items');
    const validId = allItemsRes.body.length > 0 ? allItemsRes.body[0].id : 1;
    const response = await request(app).get(`/api/items/${validId}`);
    expect(response.statusCode).toBe(200);
    expect(response.body.id).toBe(validId);
  });

  test('GET /api/items/:id returns 404 for invalid id', async () => {
    const response = await request(app).get('/api/items/9999999');
    expect(response.statusCode).toBe(404);
    expect(response.body).toHaveProperty('message');
  });

  test('POST /api/items creates new item', async () => {
    const newItem = { name: 'Test Item', price: 10, category: 'Test' };
    const response = await request(app).post('/api/items').send(newItem);
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe(newItem.name);
  });

  test('POST /api/items returns 400 for invalid payload', async () => {
    const invalidItem = { price: 10 };
    const response = await request(app).post('/api/items').send(invalidItem);
    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error');
  });
});

