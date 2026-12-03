import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChatSearchParamsSchema,
  ChatSettingsSchema,
  FacetValuesSortSchema,
  FacetingSettingsSchema,
  FilterableAttributesRuleSchema,
  HybridQuerySchema,
  IndexCreateRequestSchema,
  IndexStatsSchema,
  IndexViewSchema,
  LocaleSchema,
  LocalizedAttributesRuleViewSchema,
  MatchingStrategySchema,
  MinWordSizeTyposSettingSchema,
  PaginationSettingsSchema,
  PaginationViewIndexViewSchema,
  PaginationViewValueSchema,
  PrefixSearchSettingsSchema,
  ProximityPrecisionViewSchema,
  RankingRuleViewSchema,
  RankingScoreThresholdSchema,
  SearchResultSchema,
  SettingEmbeddingSettingsSchema,
  SettingsUncheckedSchema,
  SimilarResultSchema,
  SummarizedTaskViewSchema,
  TypoSettingsSchema,
} from '../components'

export const getIndexes = os
  .route({
    method: 'GET',
    path: '/indexes',
    tags: ['Indexes'],
    summary: 'List indexes',
    description: 'List all indexes.',
    successDescription: 'Indexes are returned',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(PaginationViewIndexViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexes = os
  .route({
    method: 'POST',
    path: '/indexes',
    tags: ['Indexes'],
    summary: 'Create index',
    description: 'Create an index.',
    successDescription: 'Task successfully enqueued',
  })
  .input(IndexCreateRequestSchema)
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUid = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}',
    tags: ['Indexes'],
    summary: 'Get index',
    description: 'Get information about an index.',
    successDescription: 'The index is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(IndexViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUid = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}',
    tags: ['Indexes'],
    summary: 'Delete index',
    description: 'Delete an index.',
    successStatus: 202,
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesIndexUid = os
  .route({
    method: 'PATCH',
    path: '/indexes/{indexUid}',
    tags: ['Indexes'],
    summary: 'Update index',
    description:
      "Update the `primaryKey` of an index.\nReturn an error if the index doesn't exists yet or if it contains documents.",
    successStatus: 202,
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({
      indexUid: type('string'),
      'primaryKey?': type('string | null').describe('The new primary key of the index'),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesIndexUidDeleteBatch = os
  .route({
    method: 'POST',
    path: '/indexes/{indexUid}/delete-batch',
    tags: ['Documents'],
    summary: 'Delete documents by batch',
    description: 'Delete a set of documents based on an array of document ids.',
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidDocuments = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/documents',
    tags: ['Documents'],
    summary: 'Get documents',
    description: 'Get documents by batches.',
    successDescription: 'The documents are returned',
  })
  .input(
    type({
      indexUid: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'retrieveVectors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': type('string'),
    }),
  )
  .output(PaginationViewValueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesIndexUidDocuments = os
  .route({
    method: 'POST',
    path: '/indexes/{indexUid}/documents',
    tags: ['Documents'],
    summary: 'Add or replace documents',
    description:
      'Add a list of documents or replace them if they already exist.\n\nIf you send an already existing document (same id) the whole existing document will be overwritten by the new document. Fields previously in the document not present in the new document are removed.\n\nFor a partial update of the document see Add or update documents route.\n> info\n> If the provided index does not exist, it will be created.\n> info\n> Use the reserved `_geo` object to add geo coordinates to a document. `_geo` is an object made of `lat` and `lng` field.\n>\n> When the vectorStore feature is enabled you can use the reserved `_vectors` field in your documents.\n> It can accept an array of floats, multiple arrays of floats in an outer array or an object.\n> This object accepts keys corresponding to the different embedders defined your index settings.',
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({ indexUid: type('string'), 'primaryKey?': type('string'), csvDelimiter: type('string') }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidDocuments = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/documents',
    tags: ['Documents'],
    summary: 'Add or update documents',
    description:
      'Add a list of documents or update them if they already exist.\nIf you send an already existing document (same id) the old document will be only partially updated according to the fields of the new document. Thus, any fields not present in the new document are kept and remained unchanged.\nTo completely overwrite a document, see Add or replace documents route.\n> info\n> If the provided index does not exist, it will be created.\n> info\n> Use the reserved `_geo` object to add geo coordinates to a document. `_geo` is an object made of `lat` and `lng` field.\n>\n> When the vectorStore feature is enabled you can use the reserved `_vectors` field in your documents.\n> It can accept an array of floats, multiple arrays of floats in an outer array or an object.\n> This object accepts keys corresponding to the different embedders defined your index settings.',
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({ indexUid: type('string'), 'primaryKey?': type('string'), csvDelimiter: type('string') }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidDocuments = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/documents',
    tags: ['Documents'],
    summary: 'Delete all documents',
    description: 'Delete all documents in the specified index.',
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesIndexUidDocumentsDelete = os
  .route({
    method: 'POST',
    path: '/indexes/{indexUid}/documents/delete',
    tags: ['Documents'],
    summary: 'Delete documents by filter',
    description: 'Delete a set of documents based on a filter.',
    successStatus: 202,
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string'), filter: type('unknown') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesIndexUidDocumentsEdit = os
  .route({
    method: 'POST',
    path: '/indexes/{indexUid}/documents/edit',
    tags: ['Documents'],
    summary: 'Edit documents by function.',
    description:
      'Use a [RHAI function](https://rhai.rs/book/engine/hello-world.html) to edit one or more documents directly in Meilisearch.',
    successStatus: 202,
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({
      indexUid: type('string'),
      'filter?': type('unknown').describe('A string containing a RHAI function.'),
      'context?': type('unknown').describe('A string containing a filter expression.'),
      function: type('string').describe(
        'An object with data Meilisearch should make available for the editing function.',
      ),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesIndexUidDocumentsFetch = os
  .route({
    method: 'POST',
    path: '/indexes/{indexUid}/documents/fetch',
    tags: ['Documents'],
    summary: 'Get documents with POST',
    description: 'Get a set of documents.',
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({
      indexUid: type('string'),
      offset: type('number.integer >= 0'),
      limit: type('number.integer >= 0'),
      'fields?': type('string[] | null'),
      retrieveVectors: type('boolean'),
      'ids?': type('string[] | null'),
      'filter?': type('unknown'),
    }),
  )
  .output(PaginationViewValueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidDocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/documents/{documentId}',
    tags: ['Documents'],
    summary: 'Get one document',
    description: 'Get one document from its primary key.',
    successDescription: 'The document is returned',
  })
  .input(
    type({
      indexUid: type('string'),
      documentId: type('string'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'retrieveVectors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidDocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/documents/{documentId}',
    tags: ['Documents'],
    summary: 'Delete a document',
    description: 'Delete a single document by id.',
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string'), documentId: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesIndexUidFacetSearch = os
  .route({
    method: 'POST',
    path: '/indexes/{indexUid}/facet-search',
    tags: ['Facet Search'],
    summary: 'Perform a facet search',
    description: 'Search for a facet value within a given facet.',
    successDescription: 'The documents are returned',
  })
  .input(
    type({
      indexUid: type('string'),
      'facet_query?': type('string | null'),
      facet_name: type('string'),
      'q?': type('string | null'),
      'vector?': type(
        type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
      ).or('null'),
      'hybrid?': type('null').or(HybridQuerySchema),
      'filter?': type('unknown'),
      matching_strategy: MatchingStrategySchema,
      'attributes_to_search_on?': type('string[] | null'),
      'ranking_score_threshold?': type('null').or(RankingScoreThresholdSchema),
      'locales?': type(type(LocaleSchema).array()).or('null'),
      'exhaustive_facet_count?': type('boolean | null'),
    }),
  )
  .output(SearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSearch = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/search',
    tags: ['Indexes', 'Search'],
    summary: 'Search an index with GET',
    description: 'Search for documents matching a specific query in the given index.',
    successDescription: 'The documents are returned',
  })
  .input(
    type({
      indexUid: type('string'),
      'q?': type('string'),
      vector: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ).array(),
        ),
      ),
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'hitsPerPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      attributesToRetrieve: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      retrieveVectors: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      attributesToCrop: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      cropLength: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      attributesToHighlight: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'filter?': type('string'),
      'sort?': type('string'),
      'distinct?': type('string'),
      showMatchesPosition: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      showRankingScore: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      showRankingScoreDetails: type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      facets: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      highlightPreTag: type('string'),
      highlightPostTag: type('string'),
      cropMarker: type('string'),
      matchingStrategy: MatchingStrategySchema,
      attributesToSearchOn: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'hybridEmbedder?': type('string'),
      hybridSemanticRatio: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      rankingScoreThreshold: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      locales: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LocaleSchema).array(),
        ),
      ),
    }),
  )
  .output(SearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesIndexUidSearch = os
  .route({
    method: 'POST',
    path: '/indexes/{indexUid}/search',
    tags: ['Indexes', 'Search'],
    summary: 'Search with POST',
    description: 'Search for documents matching a specific query in the given index.',
    successDescription: 'The documents are returned',
  })
  .input(
    type({
      indexUid: type('string'),
      'q?': type('string | null'),
      'vector?': type(
        type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
      ).or('null'),
      'hybrid?': type('null').or(HybridQuerySchema),
      offset: type('number.integer >= 0'),
      limit: type('number.integer >= 0'),
      'page?': type('number.integer >= 0 | null'),
      'hits_per_page?': type('number.integer >= 0 | null'),
      'attributes_to_retrieve?': type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      retrieve_vectors: type('boolean'),
      'attributes_to_crop?': type('string[] | null'),
      crop_length: type('number.integer >= 0'),
      'attributes_to_highlight?': type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      show_matches_position: type('boolean'),
      show_ranking_score: type('boolean'),
      show_ranking_score_details: type('boolean'),
      'filter?': type('unknown'),
      'sort?': type('string[] | null'),
      'distinct?': type('string | null'),
      'facets?': type('string[] | null'),
      highlight_pre_tag: type('string'),
      highlight_post_tag: type('string'),
      crop_marker: type('string'),
      matching_strategy: MatchingStrategySchema,
      'attributes_to_search_on?': type('string[] | null'),
      'ranking_score_threshold?': type('null').or(RankingScoreThresholdSchema),
      'locales?': type(type(LocaleSchema).array()).or('null'),
    }),
  )
  .output(SearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettings = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings',
    tags: ['Settings'],
    summary: 'All settings',
    description:
      "This route allows you to retrieve, configure, or reset all of an index's settings at once.",
    successDescription: 'Settings are returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(SettingsUncheckedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettings = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings',
    tags: ['Settings'],
    summary: 'Reset settings',
    description: 'Reset all the settings of an index to their default value.',
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesIndexUidSettings = os
  .route({
    method: 'PATCH',
    path: '/indexes/{indexUid}/settings',
    tags: ['Settings'],
    summary: 'Update settings',
    description:
      'Update the settings of an index.\nPassing null to an index setting will reset it to its default value.\nUpdates in the settings route are partial. This means that any parameters not provided in the body will be left unchanged.\nIf the provided index does not exist, it will be created.',
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({
      indexUid: type('string'),
      'displayedAttributes?': type('string[] | null').describe(
        'Fields displayed in the returned documents.',
      ),
      'searchableAttributes?': type('string[] | null').describe(
        'Fields in which to search for matching query words sorted by order of importance.',
      ),
      'filterableAttributes?': type(type(FilterableAttributesRuleSchema).array())
        .or('null')
        .describe(
          'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
        ),
      'sortableAttributes?': type('string[] | null').describe(
        'Attributes to use when sorting search results.',
      ),
      'rankingRules?': type('string[] | null').describe(
        'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
      ),
      'stopWords?': type('string[] | null').describe(
        'List of words ignored when present in search queries.',
      ),
      'nonSeparatorTokens?': type('string[] | null').describe(
        'List of characters not delimiting where one term begins and ends.',
      ),
      'separatorTokens?': type('string[] | null').describe(
        'List of characters delimiting where one term begins and ends.',
      ),
      'dictionary?': type('string[] | null').describe(
        'List of strings Meilisearch should parse as a single term.',
      ),
      'synonyms?': type(type({ '[string]': 'string[]' }))
        .or('null')
        .describe(
          'List of associated words treated similarly. A word associated to an array of word as synonyms.',
        ),
      'distinctAttribute?': type('string | null').describe(
        'Search returns documents with distinct (different) values of the given field.',
      ),
      'proximityPrecision?': type('string | null').describe(
        'Precision level when calculating the proximity ranking rule.',
      ),
      'typoTolerance?': type('null').or(
        TypoSettingsSchema.describe('Customize typo tolerance feature.'),
      ),
      'faceting?': type('null').or(FacetingSettingsSchema.describe('Faceting settings.')),
      'pagination?': type('null').or(PaginationSettingsSchema.describe('Pagination settings.')),
      'embedders?': type(type({ '[string]': SettingEmbeddingSettingsSchema }))
        .or('null')
        .describe('Embedder required for performing semantic search queries.'),
      'searchCutoffMs?': type('number.integer >= 0 | null').describe(
        'Maximum duration of a search query.',
      ),
      'localizedAttributes?': type(type(LocalizedAttributesRuleViewSchema).array()).or('null'),
      'facetSearch?': type('boolean | null'),
      'prefixSearch?': type('null').or(PrefixSearchSettingsSchema),
      'chat?': type('null').or(ChatSettingsSchema.describe('Customize the chat prompting.')),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsChat = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/chat',
    tags: ['Settings'],
    summary: 'Get chat',
    description: 'Get an user defined chat',
    successDescription: 'chat is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(ChatSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsChat = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/chat',
    tags: ['Settings'],
    summary: 'Update chat',
    description: "Update an index's user defined chat",
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({
      indexUid: type('string'),
      'description?': type('string | null'),
      'documentTemplate?': type('string | null').describe(
        'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
      ),
      'documentTemplateMaxBytes?': type('number.integer >= 0 | null').describe(
        'Rendered texts are truncated to this size. Defaults to 400.',
      ),
      'searchParameters?': type('null').or(
        ChatSearchParamsSchema.describe('The search parameters to use for the LLM.'),
      ),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsChat = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/chat',
    tags: ['Settings'],
    summary: 'Reset chat',
    description: "Reset an index's chat to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({
      indexUid: type('string'),
      'description?': type('string | null'),
      'documentTemplate?': type('string | null').describe(
        'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
      ),
      'documentTemplateMaxBytes?': type('number.integer >= 0 | null').describe(
        'Rendered texts are truncated to this size. Defaults to 400.',
      ),
      'searchParameters?': type('null').or(
        ChatSearchParamsSchema.describe('The search parameters to use for the LLM.'),
      ),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsDictionary = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/dictionary',
    tags: ['Settings'],
    summary: 'Get dictionary',
    description: 'Get an user defined dictionary',
    successDescription: 'dictionary is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsDictionary = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/dictionary',
    tags: ['Settings'],
    summary: 'Update dictionary',
    description: "Update an index's user defined dictionary",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsDictionary = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/dictionary',
    tags: ['Settings'],
    summary: 'Reset dictionary',
    description: "Reset an index's dictionary to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsDisplayedAttributes = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/displayed-attributes',
    tags: ['Settings'],
    summary: 'Get displayedAttributes',
    description: 'Get an user defined displayedAttributes',
    successDescription: 'displayedAttributes is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsDisplayedAttributes = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/displayed-attributes',
    tags: ['Settings'],
    summary: 'Update displayedAttributes',
    description: "Update an index's user defined displayedAttributes",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsDisplayedAttributes = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/displayed-attributes',
    tags: ['Settings'],
    summary: 'Reset displayedAttributes',
    description: "Reset an index's displayedAttributes to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsDistinctAttribute = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/distinct-attribute',
    tags: ['Settings'],
    summary: 'Get distinctAttribute',
    description: 'Get an user defined distinctAttribute',
    successDescription: 'distinctAttribute is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsDistinctAttribute = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/distinct-attribute',
    tags: ['Settings'],
    summary: 'Update distinctAttribute',
    description: "Update an index's user defined distinctAttribute",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsDistinctAttribute = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/distinct-attribute',
    tags: ['Settings'],
    summary: 'Reset distinctAttribute',
    description: "Reset an index's distinctAttribute to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsEmbedders = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/embedders',
    tags: ['Settings'],
    summary: 'Get embedders',
    description: 'Get an user defined embedders',
    successDescription: 'embedders is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type({ '[string]': SettingEmbeddingSettingsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsEmbedders = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/embedders',
    tags: ['Settings'],
    summary: 'Reset embedders',
    description: "Reset an index's embedders to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesIndexUidSettingsEmbedders = os
  .route({
    method: 'PATCH',
    path: '/indexes/{indexUid}/settings/embedders',
    tags: ['Settings'],
    summary: 'Update embedders',
    description: "Update an index's user defined embedders",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsFacetSearch = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/facet-search',
    tags: ['Settings'],
    summary: 'Get facetSearch',
    description: 'Get an user defined facetSearch',
    successDescription: 'facetSearch is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsFacetSearch = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/facet-search',
    tags: ['Settings'],
    summary: 'Update facetSearch',
    description: "Update an index's user defined facetSearch",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsFacetSearch = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/facet-search',
    tags: ['Settings'],
    summary: 'Reset facetSearch',
    description: "Reset an index's facetSearch to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsFaceting = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/faceting',
    tags: ['Settings'],
    summary: 'Get faceting',
    description: 'Get an user defined faceting',
    successDescription: 'faceting is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(FacetingSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsFaceting = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/faceting',
    tags: ['Settings'],
    summary: 'Reset faceting',
    description: "Reset an index's faceting to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({
      indexUid: type('string'),
      'maxValuesPerFacet?': type('number.integer >= 0 | null'),
      'sortFacetValuesBy?': type(type({ '[string]': FacetValuesSortSchema })).or('null'),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesIndexUidSettingsFaceting = os
  .route({
    method: 'PATCH',
    path: '/indexes/{indexUid}/settings/faceting',
    tags: ['Settings'],
    summary: 'Update faceting',
    description: "Update an index's user defined faceting",
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({
      indexUid: type('string'),
      'maxValuesPerFacet?': type('number.integer >= 0 | null'),
      'sortFacetValuesBy?': type(type({ '[string]': FacetValuesSortSchema })).or('null'),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsFilterableAttributes = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/filterable-attributes',
    tags: ['Settings'],
    summary: 'Get filterableAttributes',
    description: 'Get an user defined filterableAttributes',
    successDescription: 'filterableAttributes is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type(FilterableAttributesRuleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsFilterableAttributes = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/filterable-attributes',
    tags: ['Settings'],
    summary: 'Update filterableAttributes',
    description: "Update an index's user defined filterableAttributes",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsFilterableAttributes = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/filterable-attributes',
    tags: ['Settings'],
    summary: 'Reset filterableAttributes',
    description: "Reset an index's filterableAttributes to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsLocalizedAttributes = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/localized-attributes',
    tags: ['Settings'],
    summary: 'Get localizedAttributes',
    description: 'Get an user defined localizedAttributes',
    successDescription: 'localizedAttributes is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type(LocalizedAttributesRuleViewSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsLocalizedAttributes = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/localized-attributes',
    tags: ['Settings'],
    summary: 'Update localizedAttributes',
    description: "Update an index's user defined localizedAttributes",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsLocalizedAttributes = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/localized-attributes',
    tags: ['Settings'],
    summary: 'Reset localizedAttributes',
    description: "Reset an index's localizedAttributes to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsNonSeparatorTokens = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/non-separator-tokens',
    tags: ['Settings'],
    summary: 'Get nonSeparatorTokens',
    description: 'Get an user defined nonSeparatorTokens',
    successDescription: 'nonSeparatorTokens is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsNonSeparatorTokens = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/non-separator-tokens',
    tags: ['Settings'],
    summary: 'Update nonSeparatorTokens',
    description: "Update an index's user defined nonSeparatorTokens",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsNonSeparatorTokens = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/non-separator-tokens',
    tags: ['Settings'],
    summary: 'Reset nonSeparatorTokens',
    description: "Reset an index's nonSeparatorTokens to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsPagination = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/pagination',
    tags: ['Settings'],
    summary: 'Get pagination',
    description: 'Get an user defined pagination',
    successDescription: 'pagination is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(PaginationSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsPagination = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/pagination',
    tags: ['Settings'],
    summary: 'Reset pagination',
    description: "Reset an index's pagination to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string'), 'maxTotalHits?': type('number.integer >= 0 | null') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesIndexUidSettingsPagination = os
  .route({
    method: 'PATCH',
    path: '/indexes/{indexUid}/settings/pagination',
    tags: ['Settings'],
    summary: 'Update pagination',
    description: "Update an index's user defined pagination",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string'), 'maxTotalHits?': type('number.integer >= 0 | null') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsPrefixSearch = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/prefix-search',
    tags: ['Settings'],
    summary: 'Get prefixSearch',
    description: 'Get an user defined prefixSearch',
    successDescription: 'prefixSearch is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(PrefixSearchSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsPrefixSearch = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/prefix-search',
    tags: ['Settings'],
    summary: 'Update prefixSearch',
    description: "Update an index's user defined prefixSearch",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsPrefixSearch = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/prefix-search',
    tags: ['Settings'],
    summary: 'Reset prefixSearch',
    description: "Reset an index's prefixSearch to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsProximityPrecision = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/proximity-precision',
    tags: ['Settings'],
    summary: 'Get proximityPrecision',
    description: 'Get an user defined proximityPrecision',
    successDescription: 'proximityPrecision is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(ProximityPrecisionViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsProximityPrecision = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/proximity-precision',
    tags: ['Settings'],
    summary: 'Update proximityPrecision',
    description: "Update an index's user defined proximityPrecision",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsProximityPrecision = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/proximity-precision',
    tags: ['Settings'],
    summary: 'Reset proximityPrecision',
    description: "Reset an index's proximityPrecision to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsRankingRules = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/ranking-rules',
    tags: ['Settings'],
    summary: 'Get rankingRules',
    description: 'Get an user defined rankingRules',
    successDescription: 'rankingRules is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type(RankingRuleViewSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsRankingRules = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/ranking-rules',
    tags: ['Settings'],
    summary: 'Update rankingRules',
    description: "Update an index's user defined rankingRules",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsRankingRules = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/ranking-rules',
    tags: ['Settings'],
    summary: 'Reset rankingRules',
    description: "Reset an index's rankingRules to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsSearchCutoffMs = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/search-cutoff-ms',
    tags: ['Settings'],
    summary: 'Get searchCutoffMs',
    description: 'Get an user defined searchCutoffMs',
    successDescription: 'searchCutoffMs is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type('number.integer >= 0'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsSearchCutoffMs = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/search-cutoff-ms',
    tags: ['Settings'],
    summary: 'Update searchCutoffMs',
    description: "Update an index's user defined searchCutoffMs",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsSearchCutoffMs = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/search-cutoff-ms',
    tags: ['Settings'],
    summary: 'Reset searchCutoffMs',
    description: "Reset an index's searchCutoffMs to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsSearchableAttributes = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/searchable-attributes',
    tags: ['Settings'],
    summary: 'Get searchableAttributes',
    description: 'Get an user defined searchableAttributes',
    successDescription: 'searchableAttributes is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsSearchableAttributes = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/searchable-attributes',
    tags: ['Settings'],
    summary: 'Update searchableAttributes',
    description: "Update an index's user defined searchableAttributes",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsSearchableAttributes = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/searchable-attributes',
    tags: ['Settings'],
    summary: 'Reset searchableAttributes',
    description: "Reset an index's searchableAttributes to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsSeparatorTokens = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/separator-tokens',
    tags: ['Settings'],
    summary: 'Get separatorTokens',
    description: 'Get an user defined separatorTokens',
    successDescription: 'separatorTokens is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsSeparatorTokens = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/separator-tokens',
    tags: ['Settings'],
    summary: 'Update separatorTokens',
    description: "Update an index's user defined separatorTokens",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsSeparatorTokens = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/separator-tokens',
    tags: ['Settings'],
    summary: 'Reset separatorTokens',
    description: "Reset an index's separatorTokens to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsSortableAttributes = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/sortable-attributes',
    tags: ['Settings'],
    summary: 'Get sortableAttributes',
    description: 'Get an user defined sortableAttributes',
    successDescription: 'sortableAttributes is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsSortableAttributes = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/sortable-attributes',
    tags: ['Settings'],
    summary: 'Update sortableAttributes',
    description: "Update an index's user defined sortableAttributes",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsSortableAttributes = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/sortable-attributes',
    tags: ['Settings'],
    summary: 'Reset sortableAttributes',
    description: "Reset an index's sortableAttributes to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsStopWords = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/stop-words',
    tags: ['Settings'],
    summary: 'Get stopWords',
    description: 'Get an user defined stopWords',
    successDescription: 'stopWords is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsStopWords = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/stop-words',
    tags: ['Settings'],
    summary: 'Update stopWords',
    description: "Update an index's user defined stopWords",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsStopWords = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/stop-words',
    tags: ['Settings'],
    summary: 'Reset stopWords',
    description: "Reset an index's stopWords to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsSynonyms = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/synonyms',
    tags: ['Settings'],
    summary: 'Get synonyms',
    description: 'Get an user defined synonyms',
    successDescription: 'synonyms is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(type({ '[string]': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexesIndexUidSettingsSynonyms = os
  .route({
    method: 'PUT',
    path: '/indexes/{indexUid}/settings/synonyms',
    tags: ['Settings'],
    summary: 'Update synonyms',
    description: "Update an index's user defined synonyms",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsSynonyms = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/synonyms',
    tags: ['Settings'],
    summary: 'Reset synonyms',
    description: "Reset an index's synonyms to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(type({ indexUid: type('string') }))
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSettingsTypoTolerance = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/settings/typo-tolerance',
    tags: ['Settings'],
    summary: 'Get typoTolerance',
    description: 'Get an user defined typoTolerance',
    successDescription: 'typoTolerance is returned',
  })
  .input(type({ indexUid: type('string') }))
  .output(TypoSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexUidSettingsTypoTolerance = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexUid}/settings/typo-tolerance',
    tags: ['Settings'],
    summary: 'Reset typoTolerance',
    description: "Reset an index's typoTolerance to its default value",
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({
      indexUid: type('string'),
      'enabled?': type('boolean | null'),
      'minWordSizeForTypos?': type('null').or(MinWordSizeTyposSettingSchema),
      'disableOnWords?': type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'disableOnAttributes?': type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'disableOnNumbers?': type('boolean | null'),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesIndexUidSettingsTypoTolerance = os
  .route({
    method: 'PATCH',
    path: '/indexes/{indexUid}/settings/typo-tolerance',
    tags: ['Settings'],
    summary: 'Update typoTolerance',
    description: "Update an index's user defined typoTolerance",
    successDescription: 'Task successfully enqueued',
  })
  .input(
    type({
      indexUid: type('string'),
      'enabled?': type('boolean | null'),
      'minWordSizeForTypos?': type('null').or(MinWordSizeTyposSettingSchema),
      'disableOnWords?': type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'disableOnAttributes?': type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'disableOnNumbers?': type('boolean | null'),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidSimilar = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/similar',
    tags: ['Similar documents'],
    summary: 'Get similar documents with GET',
    description: 'Retrieve documents similar to a specific search result.',
    successDescription: 'The documents are returned',
  })
  .input(
    type({
      indexUid: type('string'),
      id: type('string'),
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      attributes_to_retrieve: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      retrieve_vectors: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': type('string'),
      show_ranking_score: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      show_ranking_score_details: type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'ranking_score_threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      embedder: type('string'),
    }),
  )
  .output(SimilarResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesIndexUidSimilar = os
  .route({
    method: 'POST',
    path: '/indexes/{indexUid}/similar',
    tags: ['Similar documents'],
    summary: 'Get similar documents with POST',
    description: 'Retrieve documents similar to a specific search result.',
    successDescription: 'The documents are returned',
  })
  .input(
    type({
      indexUid: type('string'),
      id: type('string'),
      offset: type('number.integer >= 0'),
      limit: type('number.integer >= 0'),
      'filter?': type('unknown'),
      embedder: type('string'),
      'attributes_to_retrieve?': type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      retrieve_vectors: type('boolean'),
      show_ranking_score: type('boolean'),
      show_ranking_score_details: type('boolean'),
      ranking_score_threshold: type('number'),
    }),
  )
  .output(SimilarResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexUidStats = os
  .route({
    method: 'GET',
    path: '/indexes/{indexUid}/stats',
    tags: ['Stats'],
    summary: 'Get stats of index',
    description: 'Get the stats of an index.',
    successDescription: 'The stats of the index',
  })
  .input(type({ indexUid: type('string') }))
  .output(IndexStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
