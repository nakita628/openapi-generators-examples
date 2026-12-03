import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2'] }))),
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
      v.partial(
        v.object({
          primaryKey: v.pipe(v.string(), v.metadata({ examples: ['number'] })),
          uid: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
        }),
      ),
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
      v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['title'] })) })),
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
      v.object({
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
        fields: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id'] }))),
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
      v.object({ primaryKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id'] }))) }),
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
      v.object({ primaryKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id'] }))) }),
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
    .input(v.object({ fields: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id'] }))) })),
  postIndexesBooksDocumentsDeleteBatch: oc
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
    ),
  getIndexesBooksSearch: oc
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
      v.partial(
        v.object({
          attributesToHighlight: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
            v.metadata({ examples: [['title']] }),
          ),
          q: v.pipe(v.string(), v.metadata({ examples: [''] })),
        }),
      ),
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
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title']] }),
      ),
    ),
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
      v.partial(
        v.object({ maxValuesPerFacet: v.pipe(v.number(), v.metadata({ examples: [3000] })) }),
      ),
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
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
        v.metadata({ examples: [['genre']] }),
      ),
    ),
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
      v.partial(v.object({ maxTotalHits: v.pipe(v.number(), v.metadata({ examples: [2000] })) })),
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
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['typo'] }))),
        v.metadata({ examples: [['typo']] }),
      ),
    ),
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
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title', 'author']] }),
      ),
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
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['price'] }))),
        v.metadata({ examples: [['price']] }),
      ),
    ),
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
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['the'] }))),
        v.metadata({ examples: [['the']] }),
      ),
    ),
  putIndexesBooksSettingsStopWords: oc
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
    ),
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
      v.object({
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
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
      v.partial(
        v.object({
          actions: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['documents.add'] }))),
            v.metadata({ examples: [['documents.add', 'documents.delete']] }),
          ),
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['Key to add and delete documents, in `books` index.'] }),
          ),
          expiresAt: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          indexes: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
            v.metadata({ examples: [['books']] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['docs-key'] })),
        }),
      ),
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
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Key to add and delete documents, but also to create indexes, in `book` index.',
              ],
            }),
          ),
        }),
      ),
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
      v.object({
        uids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3'] }))),
        indexUids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
        types: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
        ),
        statuses: v.optional(v.pipe(v.string(), v.metadata({ examples: ['failed'] }))),
        beforeEnqueuedAt: v.optional(v.string()),
        afterEnqueuedAt: v.optional(v.string()),
        beforeStartedAt: v.optional(v.string()),
        afterStartedAt: v.optional(v.string()),
        beforeFinishedAt: v.optional(v.string()),
        afterFinishedAt: v.optional(v.string()),
        canceledBy: v.optional(v.string()),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2'] }))),
        from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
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
      v.object({
        uids: v.optional(v.string()),
        indexUids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
        types: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
        ),
        statuses: v.optional(v.pipe(v.string(), v.metadata({ examples: ['failed'] }))),
        beforeEnqueuedAt: v.optional(v.string()),
        afterEnqueuedAt: v.optional(v.string()),
        beforeStartedAt: v.optional(v.string()),
        afterStartedAt: v.optional(v.string()),
        beforeFinishedAt: v.optional(v.string()),
        afterFinishedAt: v.optional(v.string()),
        canceledBy: v.optional(v.string()),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2'] }))),
        from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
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
      v.object({
        uids: v.optional(v.string()),
        indexUids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
        types: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
        ),
        statuses: v.optional(v.pipe(v.string(), v.metadata({ examples: ['failed'] }))),
        beforeEnqueuedAt: v.optional(v.string()),
        afterEnqueuedAt: v.optional(v.string()),
        beforeStartedAt: v.optional(v.string()),
        afterStartedAt: v.optional(v.string()),
        beforeFinishedAt: v.optional(v.string()),
        afterFinishedAt: v.optional(v.string()),
        canceledBy: v.optional(v.string()),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2'] }))),
        from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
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
