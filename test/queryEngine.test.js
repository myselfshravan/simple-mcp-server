import test from 'node:test';
import assert from 'node:assert/strict';
import {
  queryProjects,
  getAllProjects,
  getProjectStats,
  queryBlogs,
  getBlogByTitle,
  searchAll,
} from '../src/queryEngine.js';

test('queryProjects ranks matches by relevance and honours limit', () => {
  const { results, total } = queryProjects('next.js', { limit: 2 });
  assert.ok(total >= 1, 'expected at least one Next.js project');
  assert.ok(results.length <= 2);
  for (let i = 1; i < results.length; i++) {
    assert.ok(results[i - 1].relevanceScore >= results[i].relevanceScore);
  }
});

test('queryProjects filters by impact with an empty query', () => {
  const { results } = queryProjects('', { impact: 'high', limit: 100 });
  assert.ok(results.length > 0);
  assert.ok(results.every((p) => p.impact === 'high'));
});

test('getProjectStats does not reorder the cached project list', () => {
  const before = getAllProjects({ sortBy: 'name', order: 'asc' }).projects.map((p) => p.id);
  const unsortedBefore = queryProjects('', { limit: 1000 }).results.map((p) => p.id);
  getProjectStats();
  const unsortedAfter = queryProjects('', { limit: 1000 }).results.map((p) => p.id);
  assert.deepEqual(unsortedAfter, unsortedBefore);
  assert.deepEqual(getAllProjects({ sortBy: 'name', order: 'asc' }).projects.map((p) => p.id), before);
});

test('getAllProjects sorts in both directions', () => {
  const asc = getAllProjects({ sortBy: 'name', order: 'asc' }).projects.map((p) => p.name);
  const desc = getAllProjects({ sortBy: 'name', order: 'desc' }).projects.map((p) => p.name);
  assert.deepEqual(asc, [...desc].reverse());
});

test('blog search and title lookup work', () => {
  const { total } = queryBlogs('automat');
  assert.ok(total >= 1);
  assert.ok(getBlogByTitle('next.js'));
});

test('searchAll tags results by type', () => {
  const { results, breakdown } = searchAll('react', { limit: 10 });
  assert.ok(results.length <= 10);
  assert.ok(results.every((r) => r.type === 'project' || r.type === 'blog'));
  assert.equal(typeof breakdown.projects, 'number');
});
