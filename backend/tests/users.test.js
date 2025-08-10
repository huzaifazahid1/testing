const request = require('supertest');
const express = require('express');
const users = require('../routes/users');

const app = express();
app.use('/users', users);

test('GET /users returns JSON', async () => {
  const res = await request(app).get('/users');
  expect(res.statusCode).toBe(200);
  expect(res.body).toHaveProperty('users');
});
