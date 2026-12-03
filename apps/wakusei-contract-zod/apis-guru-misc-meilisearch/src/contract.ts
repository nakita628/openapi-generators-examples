import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postDumps: oc.route({
    method: 'POST',
    path: '/dumps',
    tags: ['Dumps'],
    summary: 'Create a dump',
    description: 'Create a dump',
  }),
  getHealth: oc.route({
    method: 'GET',
    path: '/health',
    tags: ['Stats'],
    summary: 'Health',
    description: 'Health',
  }),
  getIndexes: oc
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
    ),
  postIndexes: oc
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
    ),
  getIndexesBooks: oc.route({
    method: 'GET',
    path: '/indexes/books',
    tags: ['Indexes'],
    summary: 'Show index',
    description: 'Show index',
  }),
  deleteIndexesBooks: oc.route({
    method: 'DELETE',
    path: '/indexes/books',
    tags: ['Indexes'],
    summary: 'Delete an index',
    description: 'Delete an index',
  }),
  patchIndexesBooks: oc
    .route({
      method: 'PATCH',
      path: '/indexes/books',
      tags: ['Indexes'],
      summary: 'Udpate index ',
      description:
        'Can only change the document identifier if it has not already been added before.',
    })
    .input(
      z.object({
        primaryKey: z
          .string()
          .meta({ examples: ['title'] })
          .exactOptional(),
      }),
    ),
  getIndexesBooksDocuments: oc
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
    ),
  postIndexesBooksDocuments: oc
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
    ),
  putIndexesBooksDocuments: oc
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
    ),
  deleteIndexesBooksDocuments: oc.route({
    method: 'DELETE',
    path: '/indexes/books/documents',
    tags: ['Documents'],
    summary: 'Delete all documents',
    description: 'Delete all documents',
  }),
  deleteIndexesBooksDocuments1: oc.route({
    method: 'DELETE',
    path: '/indexes/books/documents/1',
    tags: ['Documents'],
    summary: 'Delete one document',
    description: 'Delete one document',
  }),
  getIndexesBooksDocuments2: oc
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
    ),
  postIndexesBooksDocumentsDeleteBatch: oc
    .route({
      method: 'POST',
      path: '/indexes/books/documents/delete-batch',
      tags: ['Documents'],
      summary: 'Delete documents',
      description: 'Delete documents',
    })
    .input(z.array(z.number().meta({ examples: [1] })).meta({ examples: [[1, 2]] })),
  getIndexesBooksSearch: oc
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
    ),
  postIndexesBooksSearch: oc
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
    ),
  getIndexesBooksSettings: oc.route({
    method: 'GET',
    path: '/indexes/books/settings',
    tags: ['Settings'],
    summary: 'Get all settings',
    description: 'Get all settings',
  }),
  deleteIndexesBooksSettings: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings',
    tags: ['Settings'],
    summary: 'Reset all settings',
    description: 'Reset all settings',
  }),
  patchIndexesBooksSettings: oc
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
    ),
  getIndexesBooksSettingsDisplayedAttributes: oc.route({
    method: 'GET',
    path: '/indexes/books/settings/displayed-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get displayed attributes',
    description: 'Get displayed attributes',
  }),
  putIndexesBooksSettingsDisplayedAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/books/settings/displayed-attributes',
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update displayed attributes',
      description: 'Update displayed attributes',
    })
    .input(z.array(z.string().meta({ examples: ['title'] })).meta({ examples: [['title']] })),
  deleteIndexesBooksSettingsDisplayedAttributes: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/displayed-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset displayed attributes',
    description: 'Reset displayed attributes',
  }),
  getIndexesBooksSettingsDistinctAttribute: oc.route({
    method: 'GET',
    path: '/indexes/books/settings/distinct-attribute',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get distinct attribute',
    description: 'Get distinct attribute',
  }),
  putIndexesBooksSettingsDistinctAttribute: oc.route({
    method: 'PUT',
    path: '/indexes/books/settings/distinct-attribute',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Update distinct attribute',
    description: 'Update distinct attribute',
  }),
  deleteIndexesBooksSettingsDistinctAttribute: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/distinct-attribute',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset distinct attribute',
    description: 'Reset distinct attribute',
  }),
  getIndexesBooksSettingsFaceting: oc.route({
    method: 'GET',
    path: '/indexes/books/settings/faceting',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get faceting',
    description: 'Get faceting',
  }),
  deleteIndexesBooksSettingsFaceting: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/faceting',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset faceting',
    description: 'Reset faceting',
  }),
  patchIndexesBooksSettingsFaceting: oc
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
    ),
  getIndexesBooksSettingsFilterableAttributes: oc.route({
    method: 'GET',
    path: '/indexes/books/settings/filterable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get filterable attributes',
    description: 'Get filterable attributes',
  }),
  putIndexesBooksSettingsFilterableAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/books/settings/filterable-attributes',
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update filterable attributes',
      description: 'Update filterable attributes',
    })
    .input(z.array(z.string().meta({ examples: ['genre'] })).meta({ examples: [['genre']] })),
  deleteIndexesBooksSettingsFilterableAttributes: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/filterable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset filterable attributes',
    description: 'Reset filterable attributes',
  }),
  getIndexesBooksSettingsPagination: oc.route({
    method: 'GET',
    path: '/indexes/books/settings/pagination',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get pagination',
    description: 'Get pagination',
  }),
  deleteIndexesBooksSettingsPagination: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/pagination',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset pagination',
    description: 'Reset pagination',
  }),
  patchIndexesBooksSettingsPagination: oc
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
    ),
  getIndexesBooksSettingsRankingRules: oc.route({
    method: 'GET',
    path: '/indexes/books/settings/ranking-rules',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get ranking rules',
    description: 'Get ranking rules',
  }),
  putIndexesBooksSettingsRankingRules: oc
    .route({
      method: 'PUT',
      path: '/indexes/books/settings/ranking-rules',
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update ranking rules',
      description: 'Update ranking rules',
    })
    .input(z.array(z.string().meta({ examples: ['typo'] })).meta({ examples: [['typo']] })),
  deleteIndexesBooksSettingsRankingRules: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/ranking-rules',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset ranking rules',
    description: 'Reset ranking rules',
  }),
  getIndexesBooksSettingsSearchableAttributes: oc.route({
    method: 'GET',
    path: '/indexes/books/settings/searchable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get searchable attributes',
    description: 'Get searchable attributes',
  }),
  putIndexesBooksSettingsSearchableAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/books/settings/searchable-attributes',
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update searchable attributes',
      description: 'Update searchable attributes',
    })
    .input(
      z.array(z.string().meta({ examples: ['title'] })).meta({ examples: [['title', 'author']] }),
    ),
  deleteIndexesBooksSettingsSearchableAttributes: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/searchable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset searchable attributes',
    description: 'Reset searchable attributes',
  }),
  getIndexesBooksSettingsSortableAttributes: oc.route({
    method: 'GET',
    path: '/indexes/books/settings/sortable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get sortable attributes',
    description: 'Get sortable attributes',
  }),
  putIndexesBooksSettingsSortableAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/books/settings/sortable-attributes',
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update sortable attributes',
      description: 'Update sortable attributes',
    })
    .input(z.array(z.string().meta({ examples: ['price'] })).meta({ examples: [['price']] })),
  deleteIndexesBooksSettingsSortableAttributes: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/sortable-attributes',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset sortable attributes',
    description: 'Reset sortable attributes',
  }),
  getIndexesBooksSettingsStopWords: oc
    .route({
      method: 'GET',
      path: '/indexes/books/settings/stop-words',
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get stop-words',
      description: 'Get stop-words',
    })
    .input(z.array(z.string().meta({ examples: ['the'] })).meta({ examples: [['the']] })),
  putIndexesBooksSettingsStopWords: oc
    .route({
      method: 'PUT',
      path: '/indexes/books/settings/stop-words',
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update stop-words',
      description: 'Update stop-words',
    })
    .input(z.array(z.string().meta({ examples: ['the'] })).meta({ examples: [['the', 'of']] })),
  deleteIndexesBooksSettingsStopWords: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/stop-words',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset stop-words',
    description: 'Reset stop-words',
  }),
  getIndexesBooksSettingsSynonyms: oc.route({
    method: 'GET',
    path: '/indexes/books/settings/synonyms',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get synonyms',
    description: 'Get synonyms',
  }),
  putIndexesBooksSettingsSynonyms: oc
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
    ),
  deleteIndexesBooksSettingsSynonyms: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/synonyms',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset synonyms',
    description: 'Reset synonyms',
  }),
  getIndexesBooksSettingsTypoTolerance: oc.route({
    method: 'GET',
    path: '/indexes/books/settings/typo-tolerance',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Get typo-tolerance',
    description: 'Get typo-tolerance',
  }),
  deleteIndexesBooksSettingsTypoTolerance: oc.route({
    method: 'DELETE',
    path: '/indexes/books/settings/typo-tolerance',
    tags: ['Settings', 'Sub-routes'],
    summary: 'Reset typo-tolerance',
    description: 'Reset typo-tolerance',
  }),
  patchIndexesBooksSettingsTypoTolerance: oc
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
    ),
  getIndexesBooksStats: oc.route({
    method: 'GET',
    path: '/indexes/books/stats',
    tags: ['Stats'],
    summary: 'Stats of an index',
    description: 'Stats of an index',
  }),
  postIndexesSwapIndexes: oc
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
    ),
  getKeys: oc
    .route({
      method: 'GET',
      path: '/keys',
      tags: ['Key Management'],
      summary: 'Get keys',
      description: 'Get keys',
    })
    .input(
      z.object({
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    ),
  postKeys: oc
    .route({
      method: 'POST',
      path: '/keys',
      tags: ['Key Management'],
      summary: 'Create a key',
      description: 'Create a key',
    })
    .input(
      z.object({
        actions: z
          .array(z.string().meta({ examples: ['documents.add'] }))
          .meta({ examples: [['documents.add', 'documents.delete']] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['Key to add and delete documents, in `books` index.'] })
          .exactOptional(),
        expiresAt: z
          .any()
          .nullable()
          .meta({ examples: [null] })
          .exactOptional(),
        indexes: z
          .array(z.string().meta({ examples: ['books'] }))
          .meta({ examples: [['books']] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['docs-key'] })
          .exactOptional(),
      }),
    ),
  getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705: oc.route({
    method: 'GET',
    path: '/keys/L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705',
    tags: ['Key Management'],
    summary: 'Get one key',
    description: 'Get one key',
  }),
  deleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b: oc.route({
    method: 'DELETE',
    path: '/keys/kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b',
    tags: ['Key Management'],
    summary: 'Delete a key',
    description: 'Delete a key',
  }),
  patchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd: oc
    .route({
      method: 'PATCH',
      path: '/keys/wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd',
      tags: ['Key Management'],
      summary: 'Update a key',
      description: 'Update a key',
    })
    .input(
      z.object({
        description: z
          .string()
          .meta({
            examples: [
              'Key to add and delete documents, but also to create indexes, in `book` index.',
            ],
          })
          .exactOptional(),
      }),
    ),
  getStats: oc.route({
    method: 'GET',
    path: '/stats',
    tags: ['Stats'],
    summary: 'Global stats',
    description: 'Global stats',
  }),
  getTasks: oc
    .route({
      method: 'GET',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'Get all tasks',
      description: 'Get all tasks',
    })
    .input(
      z.object({
        uids: z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
        indexUids: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
        types: z
          .string()
          .meta({ examples: ['documentAdditionOrUpdate'] })
          .exactOptional(),
        statuses: z
          .string()
          .meta({ examples: ['failed'] })
          .exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        canceledBy: z.string().exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    ),
  deleteTasks: oc
    .route({
      method: 'DELETE',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'Delete tasks',
      description: 'Delete tasks',
    })
    .input(
      z.object({
        uids: z.string().exactOptional(),
        indexUids: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
        types: z
          .string()
          .meta({ examples: ['documentAdditionOrUpdate'] })
          .exactOptional(),
        statuses: z
          .string()
          .meta({ examples: ['failed'] })
          .exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        canceledBy: z.string().exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    ),
  getTasks0: oc.route({
    method: 'GET',
    path: '/tasks/0',
    tags: ['Tasks'],
    summary: 'Get one task',
    description: 'Get one task',
  }),
  postTasksCancel: oc
    .route({
      method: 'POST',
      path: '/tasks/cancel',
      tags: ['Tasks'],
      summary: 'Cancel tasks',
      description: 'Cancel tasks',
    })
    .input(
      z.object({
        uids: z.string().exactOptional(),
        indexUids: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
        types: z
          .string()
          .meta({ examples: ['documentAdditionOrUpdate'] })
          .exactOptional(),
        statuses: z
          .string()
          .meta({ examples: ['failed'] })
          .exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        canceledBy: z.string().exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    ),
  getVersion: oc.route({
    method: 'GET',
    path: '/version',
    tags: ['Stats'],
    summary: 'Version',
    description: 'Version',
  }),
}
