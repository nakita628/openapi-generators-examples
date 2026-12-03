import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
    .input(type({ 'offset?': type('string'), 'limit?': type('string') })),
  postIndexes: oc
    .route({
      method: 'POST',
      path: '/indexes',
      tags: ['Indexes'],
      summary: 'Create index with primary key',
      description: 'Create index with primary key',
    })
    .input(type({ 'primaryKey?': 'string', 'uid?': 'string' })),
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
    .input(type({ 'primaryKey?': 'string' })),
  getIndexesBooksDocuments: oc
    .route({
      method: 'GET',
      path: '/indexes/books/documents',
      tags: ['Documents'],
      summary: 'Get documents',
      description: 'Get documents',
    })
    .input(
      type({ 'limit?': type('string'), 'offset?': type('string'), 'fields?': type('string') }),
    ),
  postIndexesBooksDocuments: oc
    .route({
      method: 'POST',
      path: '/indexes/books/documents',
      tags: ['Documents'],
      summary: 'Add or replace documents',
      description: 'Add or replace documents',
    })
    .input(type({ 'primaryKey?': type('string') })),
  putIndexesBooksDocuments: oc
    .route({
      method: 'PUT',
      path: '/indexes/books/documents',
      tags: ['Documents'],
      summary: 'Add or update documents',
      description: 'Add or update documents',
    })
    .input(type({ 'primaryKey?': type('string') })),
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
    .input(type({ 'fields?': type('string') })),
  postIndexesBooksDocumentsDeleteBatch: oc
    .route({
      method: 'POST',
      path: '/indexes/books/documents/delete-batch',
      tags: ['Documents'],
      summary: 'Delete documents',
      description: 'Delete documents',
    })
    .input(type('number[]')),
  getIndexesBooksSearch: oc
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
    ),
  postIndexesBooksSearch: oc
    .route({
      method: 'POST',
      path: '/indexes/books/search',
      tags: ['Search'],
      summary: 'Search in index',
      description: 'Search in index',
    })
    .input(type({ 'attributesToHighlight?': 'string[]', 'q?': 'string' })),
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
      type({
        'displayedAttributes?': 'string[]',
        'filterableAttributes?': 'string[]',
        'searchableAttributes?': 'string[]',
        'sortableAttributes?': 'string[]',
        'stopWords?': 'string[]',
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
    .input(type('string[]')),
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
    .input(type({ 'maxValuesPerFacet?': 'number' })),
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
    .input(type('string[]')),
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
    .input(type({ 'maxTotalHits?': 'number' })),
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
    .input(type('string[]')),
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
    .input(type('string[]')),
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
    .input(type('string[]')),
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
    .input(type('string[]')),
  putIndexesBooksSettingsStopWords: oc
    .route({
      method: 'PUT',
      path: '/indexes/books/settings/stop-words',
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update stop-words',
      description: 'Update stop-words',
    })
    .input(type('string[]')),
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
    .input(type({ 'harry potter?': 'string[]', 'hp?': 'string[]' })),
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
      type({
        'disableOnAttributes?': 'string[]',
        'disableOnWords?': 'string[]',
        'minWordSizeForTypos?': type({ 'oneTypo?': 'number', 'twoTypos?': 'number' }),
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
    .input(type(type({ 'indexes?': 'string[]' })).array()),
  getKeys: oc
    .route({
      method: 'GET',
      path: '/keys',
      tags: ['Key Management'],
      summary: 'Get keys',
      description: 'Get keys',
    })
    .input(type({ 'offset?': type('string'), 'limit?': type('string') })),
  postKeys: oc
    .route({
      method: 'POST',
      path: '/keys',
      tags: ['Key Management'],
      summary: 'Create a key',
      description: 'Create a key',
    })
    .input(
      type({
        'actions?': 'string[]',
        'description?': 'string',
        'expiresAt?': 'unknown | null',
        'indexes?': 'string[]',
        'name?': 'string',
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
    .input(type({ 'description?': 'string' })),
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
      type({
        'uids?': type('string'),
        'indexUids?': type('string'),
        'types?': type('string'),
        'statuses?': type('string'),
        'beforeEnqueuedAt?': type('string'),
        'afterEnqueuedAt?': type('string'),
        'beforeStartedAt?': type('string'),
        'afterStartedAt?': type('string'),
        'beforeFinishedAt?': type('string'),
        'afterFinishedAt?': type('string'),
        'canceledBy?': type('string'),
        'limit?': type('string'),
        'from?': type('string'),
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
      type({
        'uids?': type('string'),
        'indexUids?': type('string'),
        'types?': type('string'),
        'statuses?': type('string'),
        'beforeEnqueuedAt?': type('string'),
        'afterEnqueuedAt?': type('string'),
        'beforeStartedAt?': type('string'),
        'afterStartedAt?': type('string'),
        'beforeFinishedAt?': type('string'),
        'afterFinishedAt?': type('string'),
        'canceledBy?': type('string'),
        'limit?': type('string'),
        'from?': type('string'),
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
      type({
        'uids?': type('string'),
        'indexUids?': type('string'),
        'types?': type('string'),
        'statuses?': type('string'),
        'beforeEnqueuedAt?': type('string'),
        'afterEnqueuedAt?': type('string'),
        'beforeStartedAt?': type('string'),
        'afterStartedAt?': type('string'),
        'beforeFinishedAt?': type('string'),
        'afterFinishedAt?': type('string'),
        'canceledBy?': type('string'),
        'limit?': type('string'),
        'from?': type('string'),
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
