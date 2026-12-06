import test from 'node:test'
import assert from 'node:assert/strict'
import { getNotesViewState } from './notesViewState.js'

const base = { isLoading: false, error: null, notesCount: 0, isSearching: false, isArchived: false }

test('loading takes precedence while a request is in flight', () => {
  assert.equal(getNotesViewState({ ...base, isLoading: true, error: 'general', notesCount: 2 }), 'loading')
})

test('distinguishes rate limiting from general request errors', () => {
  assert.equal(getNotesViewState({ ...base, error: 'rate-limit' }), 'rate-limit')
  assert.equal(getNotesViewState({ ...base, error: 'general' }), 'error')
})

test('shows notes before considering empty-state variants', () => {
  assert.equal(getNotesViewState({ ...base, notesCount: 1, isSearching: true, isArchived: true }), 'notes')
})

test('uses search-specific empty state for an empty search result', () => {
  assert.equal(getNotesViewState({ ...base, isSearching: true }), 'search-empty')
})

test('uses archive-specific empty state for an empty archive', () => {
  assert.equal(getNotesViewState({ ...base, isArchived: true }), 'archive-empty')
})

test('uses first-note empty state for an empty active list', () => {
  assert.equal(getNotesViewState(base), 'empty')
})
