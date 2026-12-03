import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
    v.object({
      indexUid: v.string(),
      primaryKey: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The new primary key of the index')),
      ),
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
  .input(v.object({ indexUid: v.string() }))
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
    v.object({
      indexUid: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      retrieveVectors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.string()),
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
    v.object({
      indexUid: v.string(),
      primaryKey: v.optional(v.string()),
      csvDelimiter: v.optional(v.string(), ','),
    }),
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
    v.object({
      indexUid: v.string(),
      primaryKey: v.optional(v.string()),
      csvDelimiter: v.optional(v.string(), ','),
    }),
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string(), filter: v.any() }))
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
    v.object({
      indexUid: v.string(),
      filter: v.optional(v.pipe(v.any(), v.description('A string containing a RHAI function.'))),
      context: v.optional(
        v.pipe(v.any(), v.description('A string containing a filter expression.')),
      ),
      function: v.pipe(
        v.string(),
        v.description(
          'An object with data Meilisearch should make available for the editing function.',
        ),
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
    v.object({
      indexUid: v.string(),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.metadata({ examples: [150] }),
      ),
      limit: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
        v.metadata({ examples: [1] }),
      ),
      fields: v.optional(
        v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['title, description']] })),
      ),
      retrieveVectors: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      ids: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.metadata({ examples: [['cody', 'finn', 'brandy', 'gambit']] }),
        ),
      ),
      filter: v.optional(v.any()),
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
    v.object({
      indexUid: v.string(),
      documentId: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      retrieveVectors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.any())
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
  .input(v.object({ indexUid: v.string(), documentId: v.string() }))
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
    v.object({
      indexUid: v.string(),
      facet_query: v.optional(v.nullable(v.string())),
      facet_name: v.string(),
      q: v.optional(v.nullable(v.string())),
      vector: v.optional(
        v.nullable(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
        ),
      ),
      hybrid: v.optional(v.union([v.null(), HybridQuerySchema])),
      filter: v.optional(v.any()),
      matching_strategy: MatchingStrategySchema,
      attributes_to_search_on: v.optional(v.nullable(v.array(v.string()))),
      ranking_score_threshold: v.optional(v.union([v.null(), RankingScoreThresholdSchema])),
      locales: v.optional(v.nullable(v.array(LocaleSchema))),
      exhaustive_facet_count: v.optional(v.nullable(v.boolean())),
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
    v.object({
      indexUid: v.string(),
      q: v.optional(v.string()),
      vector: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
      ),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      hitsPerPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      attributesToRetrieve: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      retrieveVectors: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      attributesToCrop: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      cropLength: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      attributesToHighlight: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      filter: v.optional(v.string()),
      sort: v.optional(v.string()),
      distinct: v.optional(v.string()),
      showMatchesPosition: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      showRankingScore: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      showRankingScoreDetails: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      facets: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      highlightPreTag: v.optional(v.string(), '<em>'),
      highlightPostTag: v.optional(v.string(), '</em>'),
      cropMarker: v.optional(v.string(), '…'),
      matchingStrategy: MatchingStrategySchema,
      attributesToSearchOn: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      hybridEmbedder: v.optional(v.string()),
      hybridSemanticRatio: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      rankingScoreThreshold: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      locales: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LocaleSchema),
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
    v.object({
      indexUid: v.string(),
      q: v.optional(v.nullable(v.string())),
      vector: v.optional(
        v.nullable(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
        ),
      ),
      hybrid: v.optional(v.union([v.null(), HybridQuerySchema])),
      offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
      page: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      hits_per_page: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      attributes_to_retrieve: v.optional(
        v.nullable(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      retrieve_vectors: v.boolean(),
      attributes_to_crop: v.optional(v.nullable(v.array(v.string()))),
      crop_length: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 10),
      attributes_to_highlight: v.optional(
        v.nullable(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      show_matches_position: v.boolean(),
      show_ranking_score: v.boolean(),
      show_ranking_score_details: v.boolean(),
      filter: v.optional(v.any()),
      sort: v.optional(v.nullable(v.array(v.string()))),
      distinct: v.optional(v.nullable(v.string())),
      facets: v.optional(v.nullable(v.array(v.string()))),
      highlight_pre_tag: v.optional(v.string(), '<em>'),
      highlight_post_tag: v.optional(v.string(), '</em>'),
      crop_marker: v.optional(v.string(), '…'),
      matching_strategy: MatchingStrategySchema,
      attributes_to_search_on: v.optional(v.nullable(v.array(v.string()))),
      ranking_score_threshold: v.optional(v.union([v.null(), RankingScoreThresholdSchema])),
      locales: v.optional(v.nullable(v.array(LocaleSchema))),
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
    v.object({
      indexUid: v.string(),
      displayedAttributes: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Fields displayed in the returned documents.'),
          v.metadata({ examples: [['id', 'title', 'description', 'url']] }),
        ),
      ),
      searchableAttributes: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'Fields in which to search for matching query words sorted by order of importance.',
          ),
          v.metadata({ examples: [['title', 'description']] }),
        ),
      ),
      filterableAttributes: v.optional(
        v.pipe(
          v.nullable(v.array(FilterableAttributesRuleSchema)),
          v.description(
            'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
          ),
          v.metadata({ examples: [['release_date', 'genre']] }),
        ),
      ),
      sortableAttributes: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Attributes to use when sorting search results.'),
          v.metadata({ examples: [['release_date']] }),
        ),
      ),
      rankingRules: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
          ),
          v.metadata({ examples: [['words', 'typo', 'proximity', 'attribute', 'exactness']] }),
        ),
      ),
      stopWords: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('List of words ignored when present in search queries.'),
          v.metadata({ examples: [['the', 'a', 'them', 'their']] }),
        ),
      ),
      nonSeparatorTokens: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('List of characters not delimiting where one term begins and ends.'),
          v.metadata({ examples: [[' ', '\n']] }),
        ),
      ),
      separatorTokens: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('List of characters delimiting where one term begins and ends.'),
          v.metadata({ examples: [['S']] }),
        ),
      ),
      dictionary: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('List of strings Meilisearch should parse as a single term.'),
          v.metadata({ examples: [['iPhone pro']] }),
        ),
      ),
      synonyms: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.array(v.string()))),
          v.description(
            'List of associated words treated similarly. A word associated to an array of word as synonyms.',
          ),
          v.metadata({ examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }] }),
        ),
      ),
      distinctAttribute: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Search returns documents with distinct (different) values of the given field.',
          ),
          v.metadata({ examples: ['sku'] }),
        ),
      ),
      proximityPrecision: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Precision level when calculating the proximity ranking rule.'),
          v.metadata({ examples: ['byAttribute'] }),
        ),
      ),
      typoTolerance: v.optional(
        v.union([
          v.null(),
          v.pipe(TypoSettingsSchema, v.description('Customize typo tolerance feature.')),
        ]),
      ),
      faceting: v.optional(
        v.union([v.null(), v.pipe(FacetingSettingsSchema, v.description('Faceting settings.'))]),
      ),
      pagination: v.optional(
        v.union([
          v.null(),
          v.pipe(PaginationSettingsSchema, v.description('Pagination settings.')),
        ]),
      ),
      embedders: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), SettingEmbeddingSettingsSchema)),
          v.description('Embedder required for performing semantic search queries.'),
        ),
      ),
      searchCutoffMs: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('Maximum duration of a search query.'),
          v.metadata({ examples: [50] }),
        ),
      ),
      localizedAttributes: v.optional(
        v.pipe(
          v.nullable(v.array(LocalizedAttributesRuleViewSchema)),
          v.metadata({ examples: [50] }),
        ),
      ),
      facetSearch: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
      prefixSearch: v.optional(v.union([v.null(), PrefixSearchSettingsSchema])),
      chat: v.optional(
        v.union([
          v.null(),
          v.pipe(ChatSettingsSchema, v.description('Customize the chat prompting.')),
        ]),
      ),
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
  .input(v.object({ indexUid: v.string() }))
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
    v.object({
      indexUid: v.string(),
      description: v.optional(v.nullable(v.string())),
      documentTemplate: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
          ),
        ),
      ),
      documentTemplateMaxBytes: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('Rendered texts are truncated to this size. Defaults to 400.'),
        ),
      ),
      searchParameters: v.optional(
        v.union([
          v.null(),
          v.pipe(
            ChatSearchParamsSchema,
            v.description('The search parameters to use for the LLM.'),
          ),
        ]),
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
    v.object({
      indexUid: v.string(),
      description: v.optional(v.nullable(v.string())),
      documentTemplate: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
          ),
        ),
      ),
      documentTemplateMaxBytes: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('Rendered texts are truncated to this size. Defaults to 400.'),
        ),
      ),
      searchParameters: v.optional(
        v.union([
          v.null(),
          v.pipe(
            ChatSearchParamsSchema,
            v.description('The search parameters to use for the LLM.'),
          ),
        ]),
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
  .input(v.object({ indexUid: v.string() }))
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(v.array(v.string()))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(v.string())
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(v.record(v.string(), SettingEmbeddingSettingsSchema))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(v.boolean())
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
    v.object({
      indexUid: v.string(),
      maxValuesPerFacet: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.metadata({ examples: [10] }),
        ),
      ),
      sortFacetValuesBy: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), FacetValuesSortSchema)),
          v.metadata({ examples: [{ genre: 'count' }] }),
        ),
      ),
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
    v.object({
      indexUid: v.string(),
      maxValuesPerFacet: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.metadata({ examples: [10] }),
        ),
      ),
      sortFacetValuesBy: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), FacetValuesSortSchema)),
          v.metadata({ examples: [{ genre: 'count' }] }),
        ),
      ),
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
  .input(v.object({ indexUid: v.string() }))
  .output(v.array(FilterableAttributesRuleSchema))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(v.array(LocalizedAttributesRuleViewSchema))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(
    v.object({
      indexUid: v.string(),
      maxTotalHits: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.metadata({ examples: [250] }),
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      indexUid: v.string(),
      maxTotalHits: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.metadata({ examples: [250] }),
        ),
      ),
    }),
  )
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(v.array(RankingRuleViewSchema))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(v.pipe(v.number(), v.integer(), v.minValue(0)))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(v.array(v.string()))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
  .output(v.record(v.string(), v.array(v.string())))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
  .input(v.object({ indexUid: v.string() }))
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
    v.object({
      indexUid: v.string(),
      enabled: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
      minWordSizeForTypos: v.optional(v.union([v.null(), MinWordSizeTyposSettingSchema])),
      disableOnWords: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          v.metadata({ examples: [['iPhone', 'phone']] }),
        ),
      ),
      disableOnAttributes: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          v.metadata({ examples: [['uuid', 'url']] }),
        ),
      ),
      disableOnNumbers: v.optional(
        v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
      ),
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
    v.object({
      indexUid: v.string(),
      enabled: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
      minWordSizeForTypos: v.optional(v.union([v.null(), MinWordSizeTyposSettingSchema])),
      disableOnWords: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          v.metadata({ examples: [['iPhone', 'phone']] }),
        ),
      ),
      disableOnAttributes: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          v.metadata({ examples: [['uuid', 'url']] }),
        ),
      ),
      disableOnNumbers: v.optional(
        v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
      ),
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
    v.object({
      indexUid: v.string(),
      id: v.string(),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      attributes_to_retrieve: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      retrieve_vectors: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter: v.optional(v.string()),
      show_ranking_score: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      show_ranking_score_details: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ranking_score_threshold: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      embedder: v.string(),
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
    v.object({
      indexUid: v.string(),
      id: v.string(),
      offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
      limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
      filter: v.optional(v.any()),
      embedder: v.string(),
      attributes_to_retrieve: v.optional(
        v.nullable(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      retrieve_vectors: v.boolean(),
      show_ranking_score: v.boolean(),
      show_ranking_score_details: v.boolean(),
      ranking_score_threshold: v.number(),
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
  .input(v.object({ indexUid: v.string() }))
  .output(IndexStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
