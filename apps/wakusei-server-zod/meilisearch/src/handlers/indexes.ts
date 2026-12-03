import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(20)
        .exactOptional(),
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
    z.object({
      indexUid: z.string(),
      primaryKey: z
        .string()
        .nullable()
        .meta({ description: 'The new primary key of the index' })
        .exactOptional(),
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
  .input(z.object({ indexUid: z.string() }))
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
    z.object({
      indexUid: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      retrieveVectors: z.stringbool().exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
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
    z.object({
      indexUid: z.string(),
      primaryKey: z.string().exactOptional(),
      csvDelimiter: z.string().default(','),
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
    z.object({
      indexUid: z.string(),
      primaryKey: z.string().exactOptional(),
      csvDelimiter: z.string().default(','),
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string(), filter: z.any() }))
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
    z.object({
      indexUid: z.string(),
      filter: z.any().meta({ description: 'A string containing a RHAI function.' }).exactOptional(),
      context: z
        .any()
        .meta({ description: 'A string containing a filter expression.' })
        .exactOptional(),
      function: z
        .string()
        .meta({
          description:
            'An object with data Meilisearch should make available for the editing function.',
        }),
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
    z.object({
      indexUid: z.string(),
      offset: z
        .int()
        .min(0)
        .meta({ examples: [150] }),
      limit: z
        .int()
        .min(0)
        .default(20)
        .meta({ examples: [1] }),
      fields: z
        .array(z.string())
        .nullable()
        .meta({ examples: [['title, description']] })
        .exactOptional(),
      retrieveVectors: z.boolean().meta({ examples: [true] }),
      ids: z
        .array(z.string())
        .nullable()
        .meta({ examples: [['cody', 'finn', 'brandy', 'gambit']] })
        .exactOptional(),
      filter: z.any().exactOptional(),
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
    z.object({
      indexUid: z.string(),
      documentId: z.string(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      retrieveVectors: z.stringbool().exactOptional(),
    }),
  )
  .output(z.any())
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
  .input(z.object({ indexUid: z.string(), documentId: z.string() }))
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
    z.object({
      indexUid: z.string(),
      facet_query: z.string().nullable().exactOptional(),
      facet_name: z.string(),
      q: z.string().nullable().exactOptional(),
      vector: z.array(z.float32()).nullable().exactOptional(),
      hybrid: z.xor([z.null(), HybridQuerySchema]).exactOptional(),
      filter: z.any().exactOptional(),
      matching_strategy: MatchingStrategySchema,
      attributes_to_search_on: z.array(z.string()).nullable().exactOptional(),
      ranking_score_threshold: z.xor([z.null(), RankingScoreThresholdSchema]).exactOptional(),
      locales: z.array(LocaleSchema).nullable().exactOptional(),
      exhaustive_facet_count: z.boolean().nullable().exactOptional(),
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
    z.object({
      indexUid: z.string(),
      q: z.string().exactOptional(),
      vector: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
          ),
        ),
      ),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(20),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      hitsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      attributesToRetrieve: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      retrieveVectors: z.stringbool(),
      attributesToCrop: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      cropLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(10),
      attributesToHighlight: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      filter: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      distinct: z.string().exactOptional(),
      showMatchesPosition: z.stringbool(),
      showRankingScore: z.stringbool(),
      showRankingScoreDetails: z.stringbool(),
      facets: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      highlightPreTag: z.string().default('<em>'),
      highlightPostTag: z.string().default('</em>'),
      cropMarker: z.string().default('…'),
      matchingStrategy: MatchingStrategySchema,
      attributesToSearchOn: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      hybridEmbedder: z.string().exactOptional(),
      hybridSemanticRatio: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      ),
      rankingScoreThreshold: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      ),
      locales: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LocaleSchema),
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
    z.object({
      indexUid: z.string(),
      q: z.string().nullable().exactOptional(),
      vector: z.array(z.float32()).nullable().exactOptional(),
      hybrid: z.xor([z.null(), HybridQuerySchema]).exactOptional(),
      offset: z.int().min(0).default(0),
      limit: z.int().min(0).default(20),
      page: z.int().min(0).nullable().exactOptional(),
      hits_per_page: z.int().min(0).nullable().exactOptional(),
      attributes_to_retrieve: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .exactOptional(),
      retrieve_vectors: z.boolean(),
      attributes_to_crop: z.array(z.string()).nullable().exactOptional(),
      crop_length: z.int().min(0).default(10),
      attributes_to_highlight: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .exactOptional(),
      show_matches_position: z.boolean(),
      show_ranking_score: z.boolean(),
      show_ranking_score_details: z.boolean(),
      filter: z.any().exactOptional(),
      sort: z.array(z.string()).nullable().exactOptional(),
      distinct: z.string().nullable().exactOptional(),
      facets: z.array(z.string()).nullable().exactOptional(),
      highlight_pre_tag: z.string().default('<em>'),
      highlight_post_tag: z.string().default('</em>'),
      crop_marker: z.string().default('…'),
      matching_strategy: MatchingStrategySchema,
      attributes_to_search_on: z.array(z.string()).nullable().exactOptional(),
      ranking_score_threshold: z.xor([z.null(), RankingScoreThresholdSchema]).exactOptional(),
      locales: z.array(LocaleSchema).nullable().exactOptional(),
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
    z.object({
      indexUid: z.string(),
      displayedAttributes: z
        .array(z.string())
        .nullable()
        .meta({
          description: 'Fields displayed in the returned documents.',
          examples: [['id', 'title', 'description', 'url']],
        })
        .exactOptional(),
      searchableAttributes: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            'Fields in which to search for matching query words sorted by order of importance.',
          examples: [['title', 'description']],
        })
        .exactOptional(),
      filterableAttributes: z
        .array(FilterableAttributesRuleSchema)
        .nullable()
        .meta({
          description:
            'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
          examples: [['release_date', 'genre']],
        })
        .exactOptional(),
      sortableAttributes: z
        .array(z.string())
        .nullable()
        .meta({
          description: 'Attributes to use when sorting search results.',
          examples: [['release_date']],
        })
        .exactOptional(),
      rankingRules: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
          examples: [['words', 'typo', 'proximity', 'attribute', 'exactness']],
        })
        .exactOptional(),
      stopWords: z
        .array(z.string())
        .nullable()
        .meta({
          description: 'List of words ignored when present in search queries.',
          examples: [['the', 'a', 'them', 'their']],
        })
        .exactOptional(),
      nonSeparatorTokens: z
        .array(z.string())
        .nullable()
        .meta({
          description: 'List of characters not delimiting where one term begins and ends.',
          examples: [[' ', '\n']],
        })
        .exactOptional(),
      separatorTokens: z
        .array(z.string())
        .nullable()
        .meta({
          description: 'List of characters delimiting where one term begins and ends.',
          examples: [['S']],
        })
        .exactOptional(),
      dictionary: z
        .array(z.string())
        .nullable()
        .meta({
          description: 'List of strings Meilisearch should parse as a single term.',
          examples: [['iPhone pro']],
        })
        .exactOptional(),
      synonyms: z
        .record(z.string(), z.array(z.string()))
        .nullable()
        .meta({
          description:
            'List of associated words treated similarly. A word associated to an array of word as synonyms.',
          examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
        })
        .exactOptional(),
      distinctAttribute: z
        .string()
        .nullable()
        .meta({
          description:
            'Search returns documents with distinct (different) values of the given field.',
          examples: ['sku'],
        })
        .exactOptional(),
      proximityPrecision: z
        .string()
        .nullable()
        .meta({
          description: 'Precision level when calculating the proximity ranking rule.',
          examples: ['byAttribute'],
        })
        .exactOptional(),
      typoTolerance: z
        .xor([
          z.null(),
          TypoSettingsSchema.meta({ description: 'Customize typo tolerance feature.' }),
        ])
        .exactOptional(),
      faceting: z
        .xor([z.null(), FacetingSettingsSchema.meta({ description: 'Faceting settings.' })])
        .exactOptional(),
      pagination: z
        .xor([z.null(), PaginationSettingsSchema.meta({ description: 'Pagination settings.' })])
        .exactOptional(),
      embedders: z
        .record(z.string(), SettingEmbeddingSettingsSchema)
        .nullable()
        .meta({ description: 'Embedder required for performing semantic search queries.' })
        .exactOptional(),
      searchCutoffMs: z
        .int()
        .min(0)
        .nullable()
        .meta({ description: 'Maximum duration of a search query.', examples: [50] })
        .exactOptional(),
      localizedAttributes: z
        .array(LocalizedAttributesRuleViewSchema)
        .nullable()
        .meta({ examples: [50] })
        .exactOptional(),
      facetSearch: z
        .boolean()
        .nullable()
        .meta({ examples: [true] })
        .exactOptional(),
      prefixSearch: z.xor([z.null(), PrefixSearchSettingsSchema]).exactOptional(),
      chat: z
        .xor([z.null(), ChatSettingsSchema.meta({ description: 'Customize the chat prompting.' })])
        .exactOptional(),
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
  .input(z.object({ indexUid: z.string() }))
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
    z.object({
      indexUid: z.string(),
      description: z.string().nullable().exactOptional(),
      documentTemplate: z
        .string()
        .nullable()
        .meta({
          description:
            'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
        })
        .exactOptional(),
      documentTemplateMaxBytes: z
        .int()
        .min(0)
        .nullable()
        .meta({ description: 'Rendered texts are truncated to this size. Defaults to 400.' })
        .exactOptional(),
      searchParameters: z
        .xor([
          z.null(),
          ChatSearchParamsSchema.meta({ description: 'The search parameters to use for the LLM.' }),
        ])
        .exactOptional(),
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
    z.object({
      indexUid: z.string(),
      description: z.string().nullable().exactOptional(),
      documentTemplate: z
        .string()
        .nullable()
        .meta({
          description:
            'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
        })
        .exactOptional(),
      documentTemplateMaxBytes: z
        .int()
        .min(0)
        .nullable()
        .meta({ description: 'Rendered texts are truncated to this size. Defaults to 400.' })
        .exactOptional(),
      searchParameters: z
        .xor([
          z.null(),
          ChatSearchParamsSchema.meta({ description: 'The search parameters to use for the LLM.' }),
        ])
        .exactOptional(),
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.array(z.string()))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.string())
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.record(z.string(), SettingEmbeddingSettingsSchema))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.boolean())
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
    z.object({
      indexUid: z.string(),
      maxValuesPerFacet: z
        .int()
        .min(0)
        .nullable()
        .meta({ examples: [10] })
        .exactOptional(),
      sortFacetValuesBy: z
        .record(z.string(), FacetValuesSortSchema)
        .nullable()
        .meta({ examples: [{ genre: 'count' }] })
        .exactOptional(),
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
    z.object({
      indexUid: z.string(),
      maxValuesPerFacet: z
        .int()
        .min(0)
        .nullable()
        .meta({ examples: [10] })
        .exactOptional(),
      sortFacetValuesBy: z
        .record(z.string(), FacetValuesSortSchema)
        .nullable()
        .meta({ examples: [{ genre: 'count' }] })
        .exactOptional(),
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.array(FilterableAttributesRuleSchema))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.array(LocalizedAttributesRuleViewSchema))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
    z.object({
      indexUid: z.string(),
      maxTotalHits: z
        .int()
        .min(0)
        .nullable()
        .meta({ examples: [250] })
        .exactOptional(),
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
    z.object({
      indexUid: z.string(),
      maxTotalHits: z
        .int()
        .min(0)
        .nullable()
        .meta({ examples: [250] })
        .exactOptional(),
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.array(RankingRuleViewSchema))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.int().min(0))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.array(z.string()))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
  .output(z.record(z.string(), z.array(z.string())))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
  .input(z.object({ indexUid: z.string() }))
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
    z.object({
      indexUid: z.string(),
      enabled: z
        .boolean()
        .nullable()
        .meta({ examples: [true] })
        .exactOptional(),
      minWordSizeForTypos: z.xor([z.null(), MinWordSizeTyposSettingSchema]).exactOptional(),
      disableOnWords: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({ examples: [['iPhone', 'phone']] })
        .exactOptional(),
      disableOnAttributes: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({ examples: [['uuid', 'url']] })
        .exactOptional(),
      disableOnNumbers: z
        .boolean()
        .nullable()
        .meta({ examples: [true] })
        .exactOptional(),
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
    z.object({
      indexUid: z.string(),
      enabled: z
        .boolean()
        .nullable()
        .meta({ examples: [true] })
        .exactOptional(),
      minWordSizeForTypos: z.xor([z.null(), MinWordSizeTyposSettingSchema]).exactOptional(),
      disableOnWords: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({ examples: [['iPhone', 'phone']] })
        .exactOptional(),
      disableOnAttributes: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({ examples: [['uuid', 'url']] })
        .exactOptional(),
      disableOnNumbers: z
        .boolean()
        .nullable()
        .meta({ examples: [true] })
        .exactOptional(),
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
    z.object({
      indexUid: z.string(),
      id: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(20),
      attributes_to_retrieve: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      retrieve_vectors: z.stringbool(),
      filter: z.string().exactOptional(),
      show_ranking_score: z.stringbool(),
      show_ranking_score_details: z.stringbool(),
      ranking_score_threshold: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      embedder: z.string(),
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
    z.object({
      indexUid: z.string(),
      id: z.string(),
      offset: z.int().min(0),
      limit: z.int().min(0),
      filter: z.any().exactOptional(),
      embedder: z.string(),
      attributes_to_retrieve: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .exactOptional(),
      retrieve_vectors: z.boolean(),
      show_ranking_score: z.boolean(),
      show_ranking_score_details: z.boolean(),
      ranking_score_threshold: z.number(),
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
  .input(z.object({ indexUid: z.string() }))
  .output(IndexStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
