/** @jest-environment node */
import { test, expect } from '@jest/globals';

test('profile page loads and contains the word Profile', async () => {
  const response = await fetch('http://localhost:3000/profile');
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch("Profile");
});