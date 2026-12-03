import { os } from '@orpc/server'
import { type } from 'arktype'

export const getIndexes = os
  .route({
    method: 'GET',
    path: '/indexes',
    tags: ['Indexes'],
    summary: 'Get indexes',
    description: 'Get indexes',
  })
  .input(type({ 'offset?': type('string'), 'limit?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexes = os
  .route({
    method: 'POST',
    path: '/indexes',
    tags: ['Indexes'],
    summary: 'Create index with primary key',
    description: 'Create index with primary key',
  })
  .input(type({ 'primaryKey?': 'string', 'uid?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooks = os
  .route({
    method: 'GET',
    path: '/indexes/books',
    tags: ['Indexes'],
    summary: 'Show index',
    description: 'Show index',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooks = os
  .route({
    method: 'DELETE',
    path: '/indexes/books',
    tags: ['Indexes'],
    summary: 'Delete an index',
    description: 'Delete an index',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesBooks = os
  .route({
    method: 'PATCH',
    path: '/indexes/books',
    tags: ['Indexes'],
    summary: 'Udpate index ',
    description: 'Can only change the document identifier if it has not already been added before.',
  })
  .input(type({ 'primaryKey?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksDocuments = os
  .route({
    method: 'GET',
    path: '/indexes/books/documents',
    tags: ['Documents'],
    summary: 'Get documents',
    description: 'Get documents',
  })
  .input(type({ 'limit?': type('string'), 'offset?': type('string'), 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesBooksDocuments = os
  .route({
    method: 'POST',
    path: '/indexes/books/documents',
    tags: ['Documents'],
    summary: 'Add or replace documents',
    description: 'Add or replace documents',
  })
  .input(type({ 'primaryKey?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksDocuments = os
  .route({
    method: 'PUT',
    path: '/indexes/books/documents',
    tags: ['Documents'],
    summary: 'Add or update documents',
    description: 'Add or update documents',
  })
  .input(type({ 'primaryKey?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksDocuments = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/documents',
    tags: ['Documents'],
    summary: 'Delete all documents',
    description: 'Delete all documents',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksDocuments1 = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/documents/1',
    tags: ['Documents'],
    summary: 'Delete one document',
    description: 'Delete one document',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksDocuments2 = os
  .route({
    method: 'GET',
    path: '/indexes/books/documents/2',
    tags: ['Documents'],
    summary: 'Get one document',
    description: 'Get one document',
  })
  .input(type({ 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesBooksDocumentsDeleteBatch = os
  .route({
    method: 'POST',
    path: '/indexes/books/documents/delete-batch',
    tags: ['Documents'],
    summary: 'Delete documents',
    description: 'Delete documents',
  })
  .input(type('number[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSearch = os
  .route({
    method: 'GET',
    path: '/indexes/books/search',
    tags: ['Search'],
    summary: 'Search in index',
    description: 'Search in index',
  })
  .input(
    type({
      'q?': type('string'),
      'offset?': type('string'),
      'limit?': type('string'),
      'attributesToRetrieve?': type('string'),
      'attributesToCrop?': type('string'),
      'attributesToHighlight?': type('string'),
      'cropLength?': type('string'),
      'cropMarker?': type('string'),
      'filter?': type('string'),
      'showMatchesPosition?': type('string'),
      'facets?': type('string'),
      'sort?': type('string'),
      'highlightPreTag?': type('string'),
      'highlightPostTag?': type('string'),
      'matchingStrategy?': type('string'),
      'page?': type('string'),
      'hitsPerPage?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesBooksSearch = os
  .route({
    method: 'POST',
    path: '/indexes/books/search',
    tags: ['Search'],
    summary: 'Search in index',
    description: 'Search in index',
  })
  .input(type({ 'attributesToHighlight?': 'string[]', 'q?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettings = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings',
    tags: ['Settings'],
    summary: 'Get all settings',
    description: 'Get all settings',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettings = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings',
    tags: ['Settings'],
    summary: 'Reset all settings',
    description: 'Reset all settings',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesBooksSettings = os
  .route({
    method: 'PATCH',
    path: '/indexes/books/settings',
    tags: ['Settings'],
    summary: 'Update settings',
    description: 'Update settings',
  })
  .input(
    type({
      'displayedAttributes?': 'string[]',
      'filterableAttributes?': 'string[]',
      'searchableAttributes?': 'string[]',
      'sortableAttributes?': 'string[]',
      'stopWords?': 'string[]',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsDisplayedAttributes = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/displayed-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get displayed attributes',
    description: 'Get displayed attributes',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksSettingsDisplayedAttributes = os
  .route({
    method: 'PUT',
    path: '/indexes/books/settings/displayed-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update displayed attributes',
    description: 'Update displayed attributes',
  })
  .input(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsDisplayedAttributes = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/displayed-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset displayed attributes',
    description: 'Reset displayed attributes',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsDistinctAttribute = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/distinct-attribute',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get distinct attribute',
    description: 'Get distinct attribute',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksSettingsDistinctAttribute = os
  .route({
    method: 'PUT',
    path: '/indexes/books/settings/distinct-attribute',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update distinct attribute',
    description: 'Update distinct attribute',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsDistinctAttribute = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/distinct-attribute',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset distinct attribute',
    description: 'Reset distinct attribute',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsFaceting = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/faceting',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get faceting',
    description: 'Get faceting',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsFaceting = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/faceting',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset faceting',
    description: 'Reset faceting',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesBooksSettingsFaceting = os
  .route({
    method: 'PATCH',
    path: '/indexes/books/settings/faceting',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update faceting',
    description: 'Update faceting',
  })
  .input(type({ 'maxValuesPerFacet?': 'number' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsFilterableAttributes = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/filterable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get filterable attributes',
    description: 'Get filterable attributes',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksSettingsFilterableAttributes = os
  .route({
    method: 'PUT',
    path: '/indexes/books/settings/filterable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update filterable attributes',
    description: 'Update filterable attributes',
  })
  .input(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsFilterableAttributes = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/filterable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset filterable attributes',
    description: 'Reset filterable attributes',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsPagination = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/pagination',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get pagination',
    description: 'Get pagination',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsPagination = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/pagination',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset pagination',
    description: 'Reset pagination',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesBooksSettingsPagination = os
  .route({
    method: 'PATCH',
    path: '/indexes/books/settings/pagination',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update pagination',
    description: 'Update pagination',
  })
  .input(type({ 'maxTotalHits?': 'number' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsRankingRules = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/ranking-rules',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get ranking rules',
    description: 'Get ranking rules',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksSettingsRankingRules = os
  .route({
    method: 'PUT',
    path: '/indexes/books/settings/ranking-rules',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update ranking rules',
    description: 'Update ranking rules',
  })
  .input(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsRankingRules = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/ranking-rules',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset ranking rules',
    description: 'Reset ranking rules',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsSearchableAttributes = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/searchable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get searchable attributes',
    description: 'Get searchable attributes',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksSettingsSearchableAttributes = os
  .route({
    method: 'PUT',
    path: '/indexes/books/settings/searchable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update searchable attributes',
    description: 'Update searchable attributes',
  })
  .input(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsSearchableAttributes = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/searchable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset searchable attributes',
    description: 'Reset searchable attributes',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsSortableAttributes = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/sortable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get sortable attributes',
    description: 'Get sortable attributes',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksSettingsSortableAttributes = os
  .route({
    method: 'PUT',
    path: '/indexes/books/settings/sortable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update sortable attributes',
    description: 'Update sortable attributes',
  })
  .input(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsSortableAttributes = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/sortable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset sortable attributes',
    description: 'Reset sortable attributes',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsStopWords = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/stop-words',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get stop-words',
    description: 'Get stop-words',
  })
  .input(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksSettingsStopWords = os
  .route({
    method: 'PUT',
    path: '/indexes/books/settings/stop-words',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update stop-words',
    description: 'Update stop-words',
  })
  .input(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsStopWords = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/stop-words',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset stop-words',
    description: 'Reset stop-words',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsSynonyms = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/synonyms',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get synonyms',
    description: 'Get synonyms',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksSettingsSynonyms = os
  .route({
    method: 'PUT',
    path: '/indexes/books/settings/synonyms',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update synonyms',
    description: 'Update synonyms',
  })
  .input(type({ 'harry potter?': 'string[]', 'hp?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsSynonyms = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/synonyms',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset synonyms',
    description: 'Reset synonyms',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksSettingsTypoTolerance = os
  .route({
    method: 'GET',
    path: '/indexes/books/settings/typo-tolerance',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get typo-tolerance',
    description: 'Get typo-tolerance',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesBooksSettingsTypoTolerance = os
  .route({
    method: 'DELETE',
    path: '/indexes/books/settings/typo-tolerance',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset typo-tolerance',
    description: 'Reset typo-tolerance',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesBooksSettingsTypoTolerance = os
  .route({
    method: 'PATCH',
    path: '/indexes/books/settings/typo-tolerance',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update typo-tolerance',
    description: 'Update typo-tolerance',
  })
  .input(
    type({
      'disableOnAttributes?': 'string[]',
      'disableOnWords?': 'string[]',
      'minWordSizeForTypos?': type({ 'oneTypo?': 'number', 'twoTypos?': 'number' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksStats = os
  .route({
    method: 'GET',
    path: '/indexes/books/stats',
    tags: ['Stats'],
    summary: 'Stats of an index',
    description: 'Stats of an index',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesSwapIndexes = os
  .route({
    method: 'POST',
    path: '/indexes/swap-indexes',
    tags: ['Indexes'],
    summary: 'Swap indexes',
    description: 'Swap indexes',
  })
  .input(type(type({ 'indexes?': 'string[]' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
