import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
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
        from: v.optional(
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
        reverse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        batchUids: v.optional(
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
        uids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        canceledBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusSchema),
          ),
        ),
        indexUids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        afterEnqueuedAt: v.optional(v.string()),
        beforeEnqueuedAt: v.optional(v.string()),
        afterStartedAt: v.optional(v.string()),
        beforeStartedAt: v.optional(v.string()),
        afterFinishedAt: v.optional(v.string()),
        beforeFinishedAt: v.optional(v.string()),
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
    .input(v.object({ batchUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
      v.object({
        indexUid: v.string(),
        primaryKey: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The new primary key of the index')),
        ),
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
    .input(v.object({ indexUid: v.string() }))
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
      v.object({
        indexUid: v.string(),
        primaryKey: v.optional(v.string()),
        csvDelimiter: v.optional(v.string(), ','),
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
      v.object({
        indexUid: v.string(),
        primaryKey: v.optional(v.string()),
        csvDelimiter: v.optional(v.string(), ','),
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string(), filter: v.any() }))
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
          v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({ examples: [['title, description']] }),
          ),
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
    .output(v.any()),
  deleteIndexesIndexUidDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/documents/{documentId}',
      tags: ['Documents'],
      summary: 'Delete a document',
      description: 'Delete a single document by id.',
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string(), documentId: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
            v.metadata({
              examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
            }),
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  putIndexesIndexUidSettingsDictionary: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/dictionary',
      tags: ['Settings'],
      summary: 'Update dictionary',
      description: "Update an index's user defined dictionary",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(v.array(v.string())),
  putIndexesIndexUidSettingsDisplayedAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/displayed-attributes',
      tags: ['Settings'],
      summary: 'Update displayedAttributes',
      description: "Update an index's user defined displayedAttributes",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(v.string()),
  putIndexesIndexUidSettingsDistinctAttribute: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/distinct-attribute',
      tags: ['Settings'],
      summary: 'Update distinctAttribute',
      description: "Update an index's user defined distinctAttribute",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(v.record(v.string(), SettingEmbeddingSettingsSchema)),
  deleteIndexesIndexUidSettingsEmbedders: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexUid}/settings/embedders',
      tags: ['Settings'],
      summary: 'Reset embedders',
      description: "Reset an index's embedders to its default value",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(v.boolean()),
  putIndexesIndexUidSettingsFacetSearch: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/facet-search',
      tags: ['Settings'],
      summary: 'Update facetSearch',
      description: "Update an index's user defined facetSearch",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(v.array(FilterableAttributesRuleSchema)),
  putIndexesIndexUidSettingsFilterableAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/filterable-attributes',
      tags: ['Settings'],
      summary: 'Update filterableAttributes',
      description: "Update an index's user defined filterableAttributes",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(v.array(LocalizedAttributesRuleViewSchema)),
  putIndexesIndexUidSettingsLocalizedAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/localized-attributes',
      tags: ['Settings'],
      summary: 'Update localizedAttributes',
      description: "Update an index's user defined localizedAttributes",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  putIndexesIndexUidSettingsNonSeparatorTokens: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/non-separator-tokens',
      tags: ['Settings'],
      summary: 'Update nonSeparatorTokens',
      description: "Update an index's user defined nonSeparatorTokens",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(v.array(RankingRuleViewSchema)),
  putIndexesIndexUidSettingsRankingRules: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/ranking-rules',
      tags: ['Settings'],
      summary: 'Update rankingRules',
      description: "Update an index's user defined rankingRules",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(v.pipe(v.number(), v.integer(), v.minValue(0))),
  putIndexesIndexUidSettingsSearchCutoffMs: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/search-cutoff-ms',
      tags: ['Settings'],
      summary: 'Update searchCutoffMs',
      description: "Update an index's user defined searchCutoffMs",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(v.array(v.string())),
  putIndexesIndexUidSettingsSearchableAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/searchable-attributes',
      tags: ['Settings'],
      summary: 'Update searchableAttributes',
      description: "Update an index's user defined searchableAttributes",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  putIndexesIndexUidSettingsSeparatorTokens: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/separator-tokens',
      tags: ['Settings'],
      summary: 'Update separatorTokens',
      description: "Update an index's user defined separatorTokens",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  putIndexesIndexUidSettingsSortableAttributes: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/sortable-attributes',
      tags: ['Settings'],
      summary: 'Update sortableAttributes',
      description: "Update an index's user defined sortableAttributes",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  putIndexesIndexUidSettingsStopWords: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/stop-words',
      tags: ['Settings'],
      summary: 'Update stopWords',
      description: "Update an index's user defined stopWords",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
    .output(v.record(v.string(), v.array(v.string()))),
  putIndexesIndexUidSettingsSynonyms: oc
    .route({
      method: 'PUT',
      path: '/indexes/{indexUid}/settings/synonyms',
      tags: ['Settings'],
      summary: 'Update synonyms',
      description: "Update an index's user defined synonyms",
      successDescription: 'Task successfully enqueued',
    })
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
    .input(v.object({ indexUid: v.string() }))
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
      v.object({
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
    .input(v.object({ uidOrKey: v.string() }))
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
    .input(v.object({ uidOrKey: v.string() })),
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
      v.object({
        uidOrKey: v.string(),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({
              examples: ['This key is used to update documents in the products index'],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Indexing Products API key'] })),
        ),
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
    .output(v.string()),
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
    .input(v.array(SwapIndexesPayloadSchema))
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
      v.object({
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
        from: v.optional(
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
        reverse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        batchUids: v.optional(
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
        uids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        canceledBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusSchema),
          ),
        ),
        indexUids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        afterEnqueuedAt: v.optional(v.string()),
        beforeEnqueuedAt: v.optional(v.string()),
        afterStartedAt: v.optional(v.string()),
        beforeStartedAt: v.optional(v.string()),
        afterFinishedAt: v.optional(v.string()),
        beforeFinishedAt: v.optional(v.string()),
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
      v.object({
        uids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        batchUids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        canceledBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(KindSchema),
          ),
        ),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusSchema),
          ),
        ),
        indexUids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        afterEnqueuedAt: v.optional(v.string()),
        beforeEnqueuedAt: v.optional(v.string()),
        afterStartedAt: v.optional(v.string()),
        beforeStartedAt: v.optional(v.string()),
        afterFinishedAt: v.optional(v.string()),
        beforeFinishedAt: v.optional(v.string()),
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
      v.object({
        uids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        batchUids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        canceledBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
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
          ),
        ),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(KindSchema),
          ),
        ),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusSchema),
          ),
        ),
        indexUids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        afterEnqueuedAt: v.optional(v.string()),
        beforeEnqueuedAt: v.optional(v.string()),
        afterStartedAt: v.optional(v.string()),
        beforeStartedAt: v.optional(v.string()),
        afterFinishedAt: v.optional(v.string()),
        beforeFinishedAt: v.optional(v.string()),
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
    .input(v.object({ taskUid: v.string() }))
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
