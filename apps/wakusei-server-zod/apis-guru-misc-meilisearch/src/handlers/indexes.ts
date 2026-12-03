import { os } from '@orpc/server'
import * as z from 'zod'

export const getIndexes = os
  .route({
    method: 'GET',
    path: '/indexes',
    tags: ['Indexes'],
    summary: 'Get indexes',
    description: 'Get indexes',
  })
  .input(
    z.object({
      offset: z
        .string()
        .meta({ examples: ['0'] })
        .exactOptional(),
      limit: z
        .string()
        .meta({ examples: ['2'] })
        .exactOptional(),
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
    z.object({
      primaryKey: z
        .string()
        .meta({ examples: ['number'] })
        .exactOptional(),
      uid: z
        .string()
        .meta({ examples: ['books'] })
        .exactOptional(),
    }),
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
    z.object({
      primaryKey: z
        .string()
        .meta({ examples: ['title'] })
        .exactOptional(),
    }),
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
    z.object({
      limit: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
      offset: z
        .string()
        .meta({ examples: ['10'] })
        .exactOptional(),
      fields: z
        .string()
        .meta({ examples: ['id'] })
        .exactOptional(),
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
  .input(
    z.object({
      primaryKey: z
        .string()
        .meta({ examples: ['id'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksDocuments = os
  .route({
    method: 'PUT',
    path: '/indexes/books/documents',
    tags: ['Documents'],
    summary: 'Add or update documents',
    description: 'Add or update documents',
  })
  .input(
    z.object({
      primaryKey: z
        .string()
        .meta({ examples: ['id'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      fields: z
        .string()
        .meta({ examples: ['id'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesBooksDocumentsDeleteBatch = os
  .route({
    method: 'POST',
    path: '/indexes/books/documents/delete-batch',
    tags: ['Documents'],
    summary: 'Delete documents',
    description: 'Delete documents',
  })
  .input(z.array(z.number().meta({ examples: [1] })).meta({ examples: [[1, 2]] }))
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
    z.object({
      q: z
        .string()
        .meta({ examples: ['prinec'] })
        .exactOptional(),
      offset: z
        .string()
        .meta({ examples: ['0'] })
        .exactOptional(),
      limit: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
      attributesToRetrieve: z
        .string()
        .meta({ examples: ['title,author'] })
        .exactOptional(),
      attributesToCrop: z
        .string()
        .meta({ examples: ['title'] })
        .exactOptional(),
      attributesToHighlight: z
        .string()
        .meta({ examples: ['*'] })
        .exactOptional(),
      cropLength: z
        .string()
        .meta({ examples: ['5'] })
        .exactOptional(),
      cropMarker: z
        .string()
        .meta({ examples: ['[...]'] })
        .exactOptional(),
      filter: z
        .string()
        .meta({ examples: ['genre="fantasy"'] })
        .exactOptional(),
      showMatchesPosition: z
        .string()
        .meta({ examples: ['true'] })
        .exactOptional(),
      facets: z
        .string()
        .meta({ examples: ['genre'] })
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['price'] })
        .exactOptional(),
      highlightPreTag: z
        .string()
        .meta({ examples: ['<mark>'] })
        .exactOptional(),
      highlightPostTag: z
        .string()
        .meta({ examples: ['</mark>'] })
        .exactOptional(),
      matchingStrategy: z
        .string()
        .meta({ examples: ['all'] })
        .exactOptional(),
      page: z
        .string()
        .meta({ examples: ['2'] })
        .exactOptional(),
      hitsPerPage: z
        .string()
        .meta({ examples: ['50'] })
        .exactOptional(),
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
    z.object({
      attributesToHighlight: z
        .array(z.string().meta({ examples: ['title'] }))
        .meta({ examples: [['title']] })
        .exactOptional(),
      q: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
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
    z.object({
      displayedAttributes: z
        .array(z.string().meta({ examples: ['title'] }))
        .meta({ examples: [['title', 'author', 'genre', 'price']] })
        .exactOptional(),
      filterableAttributes: z
        .array(z.string().meta({ examples: ['genre'] }))
        .meta({ examples: [['genre', 'price']] })
        .exactOptional(),
      searchableAttributes: z
        .array(z.string().meta({ examples: ['title'] }))
        .meta({ examples: [['title', 'author']] })
        .exactOptional(),
      sortableAttributes: z
        .array(z.string().meta({ examples: ['price'] }))
        .meta({ examples: [['price']] })
        .exactOptional(),
      stopWords: z
        .array(z.string().meta({ examples: ['of'] }))
        .meta({ examples: [['of', 'the']] })
        .exactOptional(),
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
  .input(z.array(z.string().meta({ examples: ['title'] })).meta({ examples: [['title']] }))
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
    z.object({
      maxValuesPerFacet: z
        .number()
        .meta({ examples: [3000] })
        .exactOptional(),
    }),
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
  .input(z.array(z.string().meta({ examples: ['genre'] })).meta({ examples: [['genre']] }))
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
    z.object({
      maxTotalHits: z
        .number()
        .meta({ examples: [2000] })
        .exactOptional(),
    }),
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
  .input(z.array(z.string().meta({ examples: ['typo'] })).meta({ examples: [['typo']] }))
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
    z.array(z.string().meta({ examples: ['title'] })).meta({ examples: [['title', 'author']] }),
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
  .input(z.array(z.string().meta({ examples: ['price'] })).meta({ examples: [['price']] }))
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
  .input(z.array(z.string().meta({ examples: ['the'] })).meta({ examples: [['the']] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesBooksSettingsStopWords = os
  .route({
    method: 'PUT',
    path: '/indexes/books/settings/stop-words',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update stop-words',
    description: 'Update stop-words',
  })
  .input(z.array(z.string().meta({ examples: ['the'] })).meta({ examples: [['the', 'of']] }))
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
    z.object({
      'harry potter': z
        .array(z.string().meta({ examples: ['hp'] }))
        .meta({ examples: [['hp']] })
        .exactOptional(),
      hp: z
        .array(z.string().meta({ examples: ['harry potter'] }))
        .meta({ examples: [['harry potter']] })
        .exactOptional(),
    }),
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
    z.object({
      disableOnAttributes: z
        .array(z.string().meta({ examples: ['genre'] }))
        .meta({ examples: [['genre']] })
        .exactOptional(),
      disableOnWords: z
        .array(z.string().meta({ examples: ['Prince'] }))
        .meta({ examples: [['Prince']] })
        .exactOptional(),
      minWordSizeForTypos: z
        .object({
          oneTypo: z
            .number()
            .meta({ examples: [2] })
            .exactOptional(),
          twoTypos: z
            .number()
            .meta({ examples: [11] })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(
    z
      .array(
        z.object({
          indexes: z
            .array(z.string().meta({ examples: ['books'] }))
            .meta({ examples: [['books', 'books_temp']] })
            .exactOptional(),
        }),
      )
      .meta({ examples: [[{ indexes: ['books', 'books_temp'] }]] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
