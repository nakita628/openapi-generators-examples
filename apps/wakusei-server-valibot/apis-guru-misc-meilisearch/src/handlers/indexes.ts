import { os } from '@orpc/server'
import * as v from 'valibot'

export const getIndexes = os
  .route({
    method: 'GET',
    path: '/indexes',
    tags: ['Indexes'],
    summary: 'Get indexes',
    description: 'Get indexes',
  })
  .input(
    v.object({
      offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexes = os
  .route({
    method: 'POST',
    path: '/indexes',
    tags: ['Indexes'],
    summary: 'Create index with primary key',
    description: 'Create index with primary key',
  })
  .input(
    v.partial(
      v.object({
        primaryKey: v.pipe(v.string(), v.metadata({ examples: ['number'] })),
        uid: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
      }),
    ),
  )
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
  .input(
    v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['title'] })) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesBooksDocuments = os
  .route({
    method: 'GET',
    path: '/indexes/books/documents',
    tags: ['Documents'],
    summary: 'Get documents',
    description: 'Get documents',
  })
  .input(
    v.object({
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
      offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
      fields: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesBooksDocuments = os
  .route({
    method: 'POST',
    path: '/indexes/books/documents',
    tags: ['Documents'],
    summary: 'Add or replace documents',
    description: 'Add or replace documents',
  })
  .input(v.object({ primaryKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id'] }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksDocuments = os
  .route({
    method: 'PUT',
    path: '/indexes/books/documents',
    tags: ['Documents'],
    summary: 'Add or update documents',
    description: 'Add or update documents',
  })
  .input(v.object({ primaryKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id'] }))) }))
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
  .input(v.object({ fields: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id'] }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesBooksDocumentsDeleteBatch = os
  .route({
    method: 'POST',
    path: '/indexes/books/documents/delete-batch',
    tags: ['Documents'],
    summary: 'Delete documents',
    description: 'Delete documents',
  })
  .input(
    v.pipe(
      v.array(v.pipe(v.number(), v.metadata({ examples: [1] }))),
      v.metadata({ examples: [[1, 2]] }),
    ),
  )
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
    v.object({
      q: v.optional(v.pipe(v.string(), v.metadata({ examples: ['prinec'] }))),
      offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
      attributesToRetrieve: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['title,author'] })),
      ),
      attributesToCrop: v.optional(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
      attributesToHighlight: v.optional(v.pipe(v.string(), v.metadata({ examples: ['*'] }))),
      cropLength: v.optional(v.pipe(v.string(), v.metadata({ examples: ['5'] }))),
      cropMarker: v.optional(v.pipe(v.string(), v.metadata({ examples: ['[...]'] }))),
      filter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['genre="fantasy"'] }))),
      showMatchesPosition: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
      facets: v.optional(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['price'] }))),
      highlightPreTag: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<mark>'] }))),
      highlightPostTag: v.optional(v.pipe(v.string(), v.metadata({ examples: ['</mark>'] }))),
      matchingStrategy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['all'] }))),
      page: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2'] }))),
      hitsPerPage: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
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
  .input(
    v.partial(
      v.object({
        attributesToHighlight: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
          v.metadata({ examples: [['title']] }),
        ),
        q: v.pipe(v.string(), v.metadata({ examples: [''] })),
      }),
    ),
  )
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
    v.partial(
      v.object({
        displayedAttributes: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
          v.metadata({ examples: [['title', 'author', 'genre', 'price']] }),
        ),
        filterableAttributes: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
          v.metadata({ examples: [['genre', 'price']] }),
        ),
        searchableAttributes: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
          v.metadata({ examples: [['title', 'author']] }),
        ),
        sortableAttributes: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['price'] }))),
          v.metadata({ examples: [['price']] }),
        ),
        stopWords: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['of'] }))),
          v.metadata({ examples: [['of', 'the']] }),
        ),
      }),
    ),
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
  .input(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
      v.metadata({ examples: [['title']] }),
    ),
  )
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
  .input(
    v.partial(
      v.object({ maxValuesPerFacet: v.pipe(v.number(), v.metadata({ examples: [3000] })) }),
    ),
  )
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
  .input(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
      v.metadata({ examples: [['genre']] }),
    ),
  )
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
  .input(
    v.partial(v.object({ maxTotalHits: v.pipe(v.number(), v.metadata({ examples: [2000] })) })),
  )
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
  .input(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['typo'] }))),
      v.metadata({ examples: [['typo']] }),
    ),
  )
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
  .input(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
      v.metadata({ examples: [['title', 'author']] }),
    ),
  )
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
  .input(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['price'] }))),
      v.metadata({ examples: [['price']] }),
    ),
  )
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
  .input(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['the'] }))),
      v.metadata({ examples: [['the']] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksSettingsStopWords = os
  .route({
    method: 'PUT',
    path: '/indexes/books/settings/stop-words',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update stop-words',
    description: 'Update stop-words',
  })
  .input(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['the'] }))),
      v.metadata({ examples: [['the', 'of']] }),
    ),
  )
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
  .input(
    v.partial(
      v.object({
        'harry potter': v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['hp'] }))),
          v.metadata({ examples: [['hp']] }),
        ),
        hp: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['harry potter'] }))),
          v.metadata({ examples: [['harry potter']] }),
        ),
      }),
    ),
  )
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
    v.partial(
      v.object({
        disableOnAttributes: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
          v.metadata({ examples: [['genre']] }),
        ),
        disableOnWords: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['Prince'] }))),
          v.metadata({ examples: [['Prince']] }),
        ),
        minWordSizeForTypos: v.partial(
          v.object({
            oneTypo: v.pipe(v.number(), v.metadata({ examples: [2] })),
            twoTypos: v.pipe(v.number(), v.metadata({ examples: [11] })),
          }),
        ),
      }),
    ),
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
  .input(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            indexes: v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
              v.metadata({ examples: [['books', 'books_temp']] }),
            ),
          }),
        ),
      ),
      v.metadata({ examples: [[{ indexes: ['books', 'books_temp'] }]] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
