import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AllBatchesSchema,
  AllTasksSchema,
  BatchViewSchema,
  ChatSearchParamsSchema,
  ChatSettingsSchema,
  CreateApiKeySchema,
  FacetValuesSortSchema,
  FacetingSettingsSchema,
  FederatedSearchResultSchema,
  FederatedSearchSchema,
  FilterableAttributesRuleSchema,
  GetLogsSchema,
  HealthResponseSchema,
  HybridQuerySchema,
  IndexCreateRequestSchema,
  IndexStatsSchema,
  IndexViewSchema,
  KeyViewSchema,
  KindSchema,
  LocaleSchema,
  LocalizedAttributesRuleViewSchema,
  MatchingStrategySchema,
  MinWordSizeTyposSettingSchema,
  NetworkSchema,
  PaginationSettingsSchema,
  PaginationViewIndexViewSchema,
  PaginationViewKeyViewSchema,
  PaginationViewValueSchema,
  PrefixSearchSettingsSchema,
  ProximityPrecisionViewSchema,
  RankingRuleViewSchema,
  RankingScoreThresholdSchema,
  RuntimeTogglableFeaturesSchema,
  SearchResultSchema,
  SettingEmbeddingSettingsSchema,
  SettingsUncheckedSchema,
  SimilarResultSchema,
  StatsSchema,
  StatusSchema,
  SummarizedTaskViewSchema,
  SwapIndexesPayloadSchema,
  TaskViewSchema,
  TypoSettingsSchema,
  UpdateStderrLogsSchema,
  VersionResponseSchema,
} from './components'

export const contract = {
  getBatches: oc
    .route({
      method: 'GET',
      path: '/batches',
      tags: ['Batches'],
      summary: 'Get batches',
      description:
        'List all batches, regardless of index. The batch objects are contained in the results array.\nBatches are always returned in descending order of uid. This means that by default, the most recently created batch objects appear first.\nBatch results are paginated and can be filtered with query parameters.',
      successDescription: 'Return the batches',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20)
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        reverse: z.stringbool().exactOptional(),
        batchUids: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        uids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        canceledBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusSchema),
          )
          .exactOptional(),
        indexUids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
      }),
    )
    .output(AllBatchesSchema),
  getBatchesBatchUid: oc
    .route({
      method: 'GET',
      path: '/batches/{batchUid}',
      tags: ['Batches'],
      summary: 'Get one batch',
      description: 'Get a single batch.',
      successDescription: 'Return the batch',
    })
    .input(z.object({ batchUid: z.string() }))
    .output(BatchViewSchema),
  postDumps: oc
    .route({
      method: 'POST',
      path: '/dumps',
      tags: ['Dumps'],
      summary: 'Create a dump',
      description:
        'Triggers a dump creation process. Once the process is complete, a dump is created in the\n[dump directory](https://www.meilisearch.com/docs/learn/self_hosted/configure_meilisearch_at_launch#dump-directory).\nIf the dump directory does not exist yet, it will be created.',
      successStatus: 202,
      successDescription: 'Dump is being created',
    })
    .output(SummarizedTaskViewSchema),
  getExperimentalFeatures: oc
    .route({
      method: 'GET',
      path: '/experimental-features',
      tags: ['Experimental features'],
      summary: 'Get all experimental features',
      description:
        'Get a list of all experimental features that can be activated via the /experimental-features route and whether or not they are currently activated.',
      successDescription: 'Experimental features are returned',
    })
    .output(RuntimeTogglableFeaturesSchema),
  patchExperimentalFeatures: oc
    .route({
      method: 'PATCH',
      path: '/experimental-features',
      tags: ['Experimental features'],
      summary: 'Configure experimental features',
      description: 'Activate or deactivate experimental features.',
      successDescription: 'Experimental features are returned',
    })
    .output(RuntimeTogglableFeaturesSchema),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['Health'],
      summary: 'Get Health',
      description:
        'The health check endpoint enables you to periodically test the health of your Meilisearch instance.',
      successDescription: 'Instance is healthy',
    })
    .output(HealthResponseSchema),
  getIndexes: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(PaginationViewIndexViewSchema),
  postIndexes: oc
    .route({
      method: 'POST',
      path: '/indexes',
      tags: ['Indexes'],
      summary: 'Create index',
      description: 'Create an index.',
      successDescription: 'Task successfully enqueued',
    })
    .input(IndexCreateRequestSchema)
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUid: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}',
      tags: ['Indexes'],
      summary: 'Get index',
      description: 'Get information about an index.',
      successDescription: 'The index is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(IndexViewSchema),
  deleteIndexesIndexUid: oc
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
    .output(SummarizedTaskViewSchema),
  patchIndexesIndexUid: oc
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
    .output(SummarizedTaskViewSchema),
  postIndexesIndexUidDeleteBatch: oc
    .route({
      method: 'POST',
      path: '/indexes/{indexUid}/delete-batch',
      tags: ['Documents'],
      summary: 'Delete documents by batch',
      description: 'Delete a set of documents based on an array of document ids.',
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidDocuments: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(PaginationViewValueSchema),
  postIndexesIndexUidDocuments: oc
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
    .output(SummarizedTaskViewSchema),
  putIndexesIndexUidDocuments: oc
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
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidDocuments: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/documents',
      tags: ['Documents'],
      summary: 'Delete all documents',
      description: 'Delete all documents in the specified index.',
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  postIndexesIndexUidDocumentsDelete: oc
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
    .output(SummarizedTaskViewSchema),
  postIndexesIndexUidDocumentsEdit: oc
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
        filter: z
          .any()
          .meta({ description: 'A string containing a RHAI function.' })
          .exactOptional(),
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
    .output(SummarizedTaskViewSchema),
  postIndexesIndexUidDocumentsFetch: oc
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
    .output(PaginationViewValueSchema),
  getIndexesIndexUidDocumentsDocumentId: oc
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
    .output(z.any()),
  deleteIndexesIndexUidDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/documents/{documentId}',
      tags: ['Documents'],
      summary: 'Delete a document',
      description: 'Delete a single document by id.',
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string(), documentId: z.string() }))
    .output(SummarizedTaskViewSchema),
  postIndexesIndexUidFacetSearch: oc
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
    .output(SearchResultSchema),
  getIndexesIndexUidSearch: oc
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
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              ),
            ),
          ),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        hitsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(SearchResultSchema),
  postIndexesIndexUidSearch: oc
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
    .output(SearchResultSchema),
  getIndexesIndexUidSettings: oc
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
    .output(SettingsUncheckedSchema),
  deleteIndexesIndexUidSettings: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings',
      tags: ['Settings'],
      summary: 'Reset settings',
      description: 'Reset all the settings of an index to their default value.',
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  patchIndexesIndexUidSettings: oc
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
          .xor([
            z.null(),
            ChatSettingsSchema.meta({ description: 'Customize the chat prompting.' }),
          ])
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsChat: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/chat',
      tags: ['Settings'],
      summary: 'Get chat',
      description: 'Get an user defined chat',
      successDescription: 'chat is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(ChatSettingsSchema),
  putIndexesIndexUidSettingsChat: oc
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
            ChatSearchParamsSchema.meta({
              description: 'The search parameters to use for the LLM.',
            }),
          ])
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsChat: oc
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
            ChatSearchParamsSchema.meta({
              description: 'The search parameters to use for the LLM.',
            }),
          ])
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsDictionary: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/dictionary',
      tags: ['Settings'],
      summary: 'Get dictionary',
      description: 'Get an user defined dictionary',
      successDescription: 'dictionary is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length)),
  putIndexesIndexUidSettingsDictionary: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/dictionary',
      tags: ['Settings'],
      summary: 'Update dictionary',
      description: "Update an index's user defined dictionary",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsDictionary: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/dictionary',
      tags: ['Settings'],
      summary: 'Reset dictionary',
      description: "Reset an index's dictionary to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsDisplayedAttributes: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/displayed-attributes',
      tags: ['Settings'],
      summary: 'Get displayedAttributes',
      description: 'Get an user defined displayedAttributes',
      successDescription: 'displayedAttributes is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string())),
  putIndexesIndexUidSettingsDisplayedAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/displayed-attributes',
      tags: ['Settings'],
      summary: 'Update displayedAttributes',
      description: "Update an index's user defined displayedAttributes",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsDisplayedAttributes: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/displayed-attributes',
      tags: ['Settings'],
      summary: 'Reset displayedAttributes',
      description: "Reset an index's displayedAttributes to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsDistinctAttribute: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/distinct-attribute',
      tags: ['Settings'],
      summary: 'Get distinctAttribute',
      description: 'Get an user defined distinctAttribute',
      successDescription: 'distinctAttribute is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.string()),
  putIndexesIndexUidSettingsDistinctAttribute: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/distinct-attribute',
      tags: ['Settings'],
      summary: 'Update distinctAttribute',
      description: "Update an index's user defined distinctAttribute",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsDistinctAttribute: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/distinct-attribute',
      tags: ['Settings'],
      summary: 'Reset distinctAttribute',
      description: "Reset an index's distinctAttribute to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsEmbedders: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/embedders',
      tags: ['Settings'],
      summary: 'Get embedders',
      description: 'Get an user defined embedders',
      successDescription: 'embedders is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.record(z.string(), SettingEmbeddingSettingsSchema)),
  deleteIndexesIndexUidSettingsEmbedders: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/embedders',
      tags: ['Settings'],
      summary: 'Reset embedders',
      description: "Reset an index's embedders to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  patchIndexesIndexUidSettingsEmbedders: oc
    .route({
      method: 'PATCH',
      path: '/indexes/{indexUid}/settings/embedders',
      tags: ['Settings'],
      summary: 'Update embedders',
      description: "Update an index's user defined embedders",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsFacetSearch: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/facet-search',
      tags: ['Settings'],
      summary: 'Get facetSearch',
      description: 'Get an user defined facetSearch',
      successDescription: 'facetSearch is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.boolean()),
  putIndexesIndexUidSettingsFacetSearch: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/facet-search',
      tags: ['Settings'],
      summary: 'Update facetSearch',
      description: "Update an index's user defined facetSearch",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsFacetSearch: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/facet-search',
      tags: ['Settings'],
      summary: 'Reset facetSearch',
      description: "Reset an index's facetSearch to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsFaceting: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/faceting',
      tags: ['Settings'],
      summary: 'Get faceting',
      description: 'Get an user defined faceting',
      successDescription: 'faceting is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(FacetingSettingsSchema),
  deleteIndexesIndexUidSettingsFaceting: oc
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
    .output(SummarizedTaskViewSchema),
  patchIndexesIndexUidSettingsFaceting: oc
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
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsFilterableAttributes: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/filterable-attributes',
      tags: ['Settings'],
      summary: 'Get filterableAttributes',
      description: 'Get an user defined filterableAttributes',
      successDescription: 'filterableAttributes is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(FilterableAttributesRuleSchema)),
  putIndexesIndexUidSettingsFilterableAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/filterable-attributes',
      tags: ['Settings'],
      summary: 'Update filterableAttributes',
      description: "Update an index's user defined filterableAttributes",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsFilterableAttributes: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/filterable-attributes',
      tags: ['Settings'],
      summary: 'Reset filterableAttributes',
      description: "Reset an index's filterableAttributes to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsLocalizedAttributes: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/localized-attributes',
      tags: ['Settings'],
      summary: 'Get localizedAttributes',
      description: 'Get an user defined localizedAttributes',
      successDescription: 'localizedAttributes is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(LocalizedAttributesRuleViewSchema)),
  putIndexesIndexUidSettingsLocalizedAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/localized-attributes',
      tags: ['Settings'],
      summary: 'Update localizedAttributes',
      description: "Update an index's user defined localizedAttributes",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsLocalizedAttributes: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/localized-attributes',
      tags: ['Settings'],
      summary: 'Reset localizedAttributes',
      description: "Reset an index's localizedAttributes to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsNonSeparatorTokens: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/non-separator-tokens',
      tags: ['Settings'],
      summary: 'Get nonSeparatorTokens',
      description: 'Get an user defined nonSeparatorTokens',
      successDescription: 'nonSeparatorTokens is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length)),
  putIndexesIndexUidSettingsNonSeparatorTokens: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/non-separator-tokens',
      tags: ['Settings'],
      summary: 'Update nonSeparatorTokens',
      description: "Update an index's user defined nonSeparatorTokens",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsNonSeparatorTokens: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/non-separator-tokens',
      tags: ['Settings'],
      summary: 'Reset nonSeparatorTokens',
      description: "Reset an index's nonSeparatorTokens to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsPagination: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/pagination',
      tags: ['Settings'],
      summary: 'Get pagination',
      description: 'Get an user defined pagination',
      successDescription: 'pagination is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(PaginationSettingsSchema),
  deleteIndexesIndexUidSettingsPagination: oc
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
    .output(SummarizedTaskViewSchema),
  patchIndexesIndexUidSettingsPagination: oc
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
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsPrefixSearch: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/prefix-search',
      tags: ['Settings'],
      summary: 'Get prefixSearch',
      description: 'Get an user defined prefixSearch',
      successDescription: 'prefixSearch is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(PrefixSearchSettingsSchema),
  putIndexesIndexUidSettingsPrefixSearch: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/prefix-search',
      tags: ['Settings'],
      summary: 'Update prefixSearch',
      description: "Update an index's user defined prefixSearch",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsPrefixSearch: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/prefix-search',
      tags: ['Settings'],
      summary: 'Reset prefixSearch',
      description: "Reset an index's prefixSearch to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsProximityPrecision: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/proximity-precision',
      tags: ['Settings'],
      summary: 'Get proximityPrecision',
      description: 'Get an user defined proximityPrecision',
      successDescription: 'proximityPrecision is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(ProximityPrecisionViewSchema),
  putIndexesIndexUidSettingsProximityPrecision: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/proximity-precision',
      tags: ['Settings'],
      summary: 'Update proximityPrecision',
      description: "Update an index's user defined proximityPrecision",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsProximityPrecision: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/proximity-precision',
      tags: ['Settings'],
      summary: 'Reset proximityPrecision',
      description: "Reset an index's proximityPrecision to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsRankingRules: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/ranking-rules',
      tags: ['Settings'],
      summary: 'Get rankingRules',
      description: 'Get an user defined rankingRules',
      successDescription: 'rankingRules is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(RankingRuleViewSchema)),
  putIndexesIndexUidSettingsRankingRules: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/ranking-rules',
      tags: ['Settings'],
      summary: 'Update rankingRules',
      description: "Update an index's user defined rankingRules",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsRankingRules: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/ranking-rules',
      tags: ['Settings'],
      summary: 'Reset rankingRules',
      description: "Reset an index's rankingRules to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsSearchCutoffMs: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/search-cutoff-ms',
      tags: ['Settings'],
      summary: 'Get searchCutoffMs',
      description: 'Get an user defined searchCutoffMs',
      successDescription: 'searchCutoffMs is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.int().min(0)),
  putIndexesIndexUidSettingsSearchCutoffMs: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/search-cutoff-ms',
      tags: ['Settings'],
      summary: 'Update searchCutoffMs',
      description: "Update an index's user defined searchCutoffMs",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsSearchCutoffMs: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/search-cutoff-ms',
      tags: ['Settings'],
      summary: 'Reset searchCutoffMs',
      description: "Reset an index's searchCutoffMs to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsSearchableAttributes: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/searchable-attributes',
      tags: ['Settings'],
      summary: 'Get searchableAttributes',
      description: 'Get an user defined searchableAttributes',
      successDescription: 'searchableAttributes is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string())),
  putIndexesIndexUidSettingsSearchableAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/searchable-attributes',
      tags: ['Settings'],
      summary: 'Update searchableAttributes',
      description: "Update an index's user defined searchableAttributes",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsSearchableAttributes: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/searchable-attributes',
      tags: ['Settings'],
      summary: 'Reset searchableAttributes',
      description: "Reset an index's searchableAttributes to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsSeparatorTokens: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/separator-tokens',
      tags: ['Settings'],
      summary: 'Get separatorTokens',
      description: 'Get an user defined separatorTokens',
      successDescription: 'separatorTokens is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length)),
  putIndexesIndexUidSettingsSeparatorTokens: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/separator-tokens',
      tags: ['Settings'],
      summary: 'Update separatorTokens',
      description: "Update an index's user defined separatorTokens",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsSeparatorTokens: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/separator-tokens',
      tags: ['Settings'],
      summary: 'Reset separatorTokens',
      description: "Reset an index's separatorTokens to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsSortableAttributes: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/sortable-attributes',
      tags: ['Settings'],
      summary: 'Get sortableAttributes',
      description: 'Get an user defined sortableAttributes',
      successDescription: 'sortableAttributes is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length)),
  putIndexesIndexUidSettingsSortableAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/sortable-attributes',
      tags: ['Settings'],
      summary: 'Update sortableAttributes',
      description: "Update an index's user defined sortableAttributes",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsSortableAttributes: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/sortable-attributes',
      tags: ['Settings'],
      summary: 'Reset sortableAttributes',
      description: "Reset an index's sortableAttributes to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsStopWords: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/stop-words',
      tags: ['Settings'],
      summary: 'Get stopWords',
      description: 'Get an user defined stopWords',
      successDescription: 'stopWords is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length)),
  putIndexesIndexUidSettingsStopWords: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/stop-words',
      tags: ['Settings'],
      summary: 'Update stopWords',
      description: "Update an index's user defined stopWords",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsStopWords: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/stop-words',
      tags: ['Settings'],
      summary: 'Reset stopWords',
      description: "Reset an index's stopWords to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsSynonyms: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/synonyms',
      tags: ['Settings'],
      summary: 'Get synonyms',
      description: 'Get an user defined synonyms',
      successDescription: 'synonyms is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(z.record(z.string(), z.array(z.string()))),
  putIndexesIndexUidSettingsSynonyms: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/synonyms',
      tags: ['Settings'],
      summary: 'Update synonyms',
      description: "Update an index's user defined synonyms",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  deleteIndexesIndexUidSettingsSynonyms: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/synonyms',
      tags: ['Settings'],
      summary: 'Reset synonyms',
      description: "Reset an index's synonyms to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSettingsTypoTolerance: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/settings/typo-tolerance',
      tags: ['Settings'],
      summary: 'Get typoTolerance',
      description: 'Get an user defined typoTolerance',
      successDescription: 'typoTolerance is returned',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(TypoSettingsSchema),
  deleteIndexesIndexUidSettingsTypoTolerance: oc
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
    .output(SummarizedTaskViewSchema),
  patchIndexesIndexUidSettingsTypoTolerance: oc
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
    .output(SummarizedTaskViewSchema),
  getIndexesIndexUidSimilar: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(SimilarResultSchema),
  postIndexesIndexUidSimilar: oc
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
    .output(SimilarResultSchema),
  getIndexesIndexUidStats: oc
    .route({
      method: 'GET',
      path: '/indexes/{indexUid}/stats',
      tags: ['Stats'],
      summary: 'Get stats of index',
      description: 'Get the stats of an index.',
      successDescription: 'The stats of the index',
    })
    .input(z.object({ indexUid: z.string() }))
    .output(IndexStatsSchema),
  getKeys: oc
    .route({
      method: 'GET',
      path: '/keys',
      tags: ['Keys'],
      summary: 'Get API Keys',
      description: 'List all API Keys',
      successStatus: 202,
      successDescription: 'List of keys',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20),
      }),
    )
    .output(PaginationViewKeyViewSchema),
  postKeys: oc
    .route({
      method: 'POST',
      path: '/keys',
      tags: ['Keys'],
      summary: 'Create an API Key',
      description: 'Create an API Key.',
      successStatus: 202,
      successDescription: 'Key has been created',
    })
    .input(CreateApiKeySchema)
    .output(KeyViewSchema),
  getKeysUidOrKey: oc
    .route({
      method: 'GET',
      path: '/keys/{uidOrKey}',
      tags: ['Keys'],
      summary: 'Get an API Key',
      description: 'Get an API key from its `uid` or its `key` field.',
      successDescription: 'The key is returned',
    })
    .input(z.object({ uidOrKey: z.string() }))
    .output(KeyViewSchema),
  deleteKeysUidOrKey: oc
    .route({
      method: 'DELETE',
      path: '/keys/{uidOrKey}',
      tags: ['Keys'],
      summary: 'Delete a key',
      description: 'Delete the specified API key.',
      successStatus: 204,
      successDescription: 'The key have been removed',
    })
    .input(z.object({ uidOrKey: z.string() })),
  patchKeysUidOrKey: oc
    .route({
      method: 'PATCH',
      path: '/keys/{uidOrKey}',
      tags: ['Keys'],
      summary: 'Update a Key',
      description:
        'Update the name and description of an API key.\nUpdates to keys are partial. This means you should provide only the fields you intend to update, as any fields not present in the payload will remain unchanged.',
      successDescription: 'The key have been updated',
    })
    .input(
      z.object({
        uidOrKey: z.string(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['This key is used to update documents in the products index'] })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ examples: ['Indexing Products API key'] })
          .exactOptional(),
      }),
    )
    .output(KeyViewSchema),
  postLogsStderr: oc
    .route({
      method: 'POST',
      path: '/logs/stderr',
      tags: ['Logs'],
      summary: 'Update target of the console logs',
      description:
        'This route lets you specify at runtime the level of the console logs outputted on stderr.',
      successStatus: 204,
      successDescription: 'The console logs have been updated',
    })
    .input(UpdateStderrLogsSchema),
  postLogsStream: oc
    .route({
      method: 'POST',
      path: '/logs/stream',
      tags: ['Logs'],
      summary: 'Retrieve logs',
      description:
        "Stream logs over HTTP. The format of the logs depends on the configuration specified in the payload.\nThe logs are sent as multi-part, and the stream never stops, so make sure your clients correctly handle that.\nTo make the server stop sending you logs, you can call the `DELETE /logs/stream` route.\n\nThere can only be one listener at a timeand an error will be returned if you call this route while it's being used by another client.",
      successDescription: 'Logs are being returned',
    })
    .input(GetLogsSchema)
    .output(z.string()),
  deleteLogsStream: oc.route({
    method: 'DELETE',
    path: '/logs/stream',
    tags: ['Logs'],
    summary: 'Stop retrieving logs',
    description:
      'Call this route to make the engine stops sending logs through the `POST /logs/stream` route.',
    successStatus: 204,
    successDescription: 'Logs are being returned',
  }),
  getMetrics: oc.route({
    method: 'GET',
    path: '/metrics',
    tags: ['Stats'],
    summary: 'Get prometheus metrics',
    description:
      'Retrieve metrics on the engine. See https://www.meilisearch.com/docs/learn/experimental/metrics\nCurrently, [the feature is experimental](https://www.meilisearch.com/docs/learn/experimental/overview)\nwhich means it must be enabled.',
    successDescription: 'The metrics of the instance',
  }),
  postMultiSearch: oc
    .route({
      method: 'POST',
      path: '/multi-search',
      tags: ['Multi-search'],
      summary: 'Perform a multi-search',
      description:
        'Bundle multiple search queries in a single API request. Use this endpoint to search through multiple indexes at once.',
      successDescription: 'Federated multi-search',
    })
    .input(FederatedSearchSchema)
    .output(FederatedSearchResultSchema),
  getNetwork: oc
    .route({
      method: 'GET',
      path: '/network',
      tags: ['Network'],
      summary: 'Get network topology',
      description: 'Get a list of all Meilisearch instances currently known to this instance.',
      successDescription: 'Known nodes are returned',
    })
    .output(NetworkSchema),
  patchNetwork: oc
    .route({
      method: 'PATCH',
      path: '/network',
      tags: ['Network'],
      summary: 'Configure Network',
      description: 'Add or remove nodes from network.',
      successDescription: 'New network state is returned',
    })
    .input(NetworkSchema)
    .output(NetworkSchema),
  postSnapshots: oc
    .route({
      method: 'POST',
      path: '/snapshots',
      tags: ['Snapshots'],
      summary: 'Create a snapshot',
      description:
        'Triggers a snapshot creation process. Once the process is complete, a snapshot is created in the snapshot directory. If the snapshot directory does not exist yet, it will be created.',
      successStatus: 202,
      successDescription: 'Snapshot is being created',
    })
    .output(SummarizedTaskViewSchema),
  getStats: oc
    .route({
      method: 'GET',
      path: '/stats',
      tags: ['Stats'],
      summary: 'Get stats of all indexes.',
      description: 'Get stats of all indexes.',
      successDescription: 'The stats of the instance',
    })
    .output(StatsSchema),
  postSwapIndexes: oc
    .route({
      method: 'POST',
      path: '/swap-indexes',
      tags: ['Indexes'],
      summary: 'Swap indexes',
      description:
        'Swap the documents, settings, and task history of two or more indexes. You can only swap indexes in pairs. However, a single request can swap as many index pairs as you wish.\nSwapping indexes is an atomic transaction: either all indexes are successfully swapped, or none are.\nSwapping indexA and indexB will also replace every mention of indexA by indexB and vice-versa in the task history. enqueued tasks are left unmodified.',
      successDescription: 'Task successfully enqueued',
    })
    .input(z.array(SwapIndexesPayloadSchema))
    .output(SummarizedTaskViewSchema),
  getTasks: oc
    .route({
      method: 'GET',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'Get all tasks',
      description:
        'Get all [tasks](https://docs.meilisearch.com/learn/advanced/asynchronous_operations.html)',
      successDescription: 'Get all tasks',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20)
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        reverse: z.stringbool().exactOptional(),
        batchUids: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        uids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        canceledBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusSchema),
          )
          .exactOptional(),
        indexUids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
      }),
    )
    .output(AllTasksSchema),
  deleteTasks: oc
    .route({
      method: 'DELETE',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'Delete tasks',
      description:
        'Delete [tasks](https://docs.meilisearch.com/learn/advanced/asynchronous_operations.html) on filter',
      successDescription: 'Task successfully enqueued',
    })
    .input(
      z.object({
        uids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        batchUids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        canceledBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(KindSchema),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusSchema),
          )
          .exactOptional(),
        indexUids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema),
  postTasksCancel: oc
    .route({
      method: 'POST',
      path: '/tasks/cancel',
      tags: ['Tasks'],
      summary: 'Cancel tasks',
      description:
        'Cancel enqueued and/or processing [tasks](https://www.meilisearch.com/docs/learn/async/asynchronous_operations)',
      successDescription: 'Task successfully enqueued',
    })
    .input(
      z.object({
        uids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        batchUids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        canceledBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(KindSchema),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusSchema),
          )
          .exactOptional(),
        indexUids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema),
  getTasksTaskUid: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskUid}',
      tags: ['Tasks'],
      summary: 'Get a task',
      description:
        'Get a [task](https://www.meilisearch.com/docs/learn/async/asynchronous_operations)',
      successDescription: 'Task successfully retrieved',
    })
    .input(z.object({ taskUid: z.string() }))
    .output(TaskViewSchema),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      tags: ['Version'],
      summary: 'Get version',
      description: 'Current version of Meilisearch.',
      successDescription: 'Instance is healthy',
    })
    .output(VersionResponseSchema),
}
