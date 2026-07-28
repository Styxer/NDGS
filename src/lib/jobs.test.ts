import assert from 'node:assert/strict'
import test from 'node:test'
import type { Job } from '../data/jobs.ts'
import { ALL_CATEGORIES, filterJobs } from './jobs.ts'

const sample: Job[] = [
  {
    id: 'one',
    title: 'מהנדס מערכת',
    category: 'הנדסה',
    location: 'חיפה',
    summary: 'פיתוח מערכות',
    publishedAt: '2026-01-01',
  },
  {
    id: 'two',
    title: 'כלכלנית',
    category: 'כספים',
    summary: 'בקרת תקציב',
    publishedAt: '2026-01-02',
  },
]

test('filters jobs by text across relevant fields', () => {
  assert.deepEqual(filterJobs(sample, 'חיפה', ALL_CATEGORIES), [sample[0]])
})

test('filters jobs by category', () => {
  assert.deepEqual(filterJobs(sample, '', 'כספים'), [sample[1]])
})

test('returns an empty array when nothing matches', () => {
  assert.deepEqual(filterJobs(sample, 'לא קיים', ALL_CATEGORIES), [])
})
