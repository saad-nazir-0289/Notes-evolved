export const getNotesViewState = ({ isLoading, error, notesCount, isSearching, isArchived }) => {
  if (isLoading) return 'loading'
  if (error === 'rate-limit') return 'rate-limit'
  if (error) return 'error'
  if (notesCount > 0) return 'notes'
  if (isSearching) return 'search-empty'
  if (isArchived) return 'archive-empty'
  return 'empty'
}
