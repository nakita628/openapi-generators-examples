import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  APIStatsResponseSchema,
  AnalyticsEventCreateResponseSchema,
  AnalyticsEventSchema,
  AnalyticsEventsResponseSchema,
  AnalyticsRuleCreateSchema,
  AnalyticsRuleSchema,
  AnalyticsRuleTypeSchema,
  AnalyticsStatusSchema,
  ApiKeyDeleteResponseSchema,
  ApiKeySchema,
  ApiKeySchemaSchema,
  ApiKeysResponseSchema,
  CollectionAliasSchema,
  CollectionAliasesResponseSchema,
  CollectionResponseSchema,
  CollectionUpdateSchemaSchema,
  ConversationModelCreateSchemaSchema,
  ConversationModelSchemaSchema,
  CurationExcludeSchema,
  CurationIncludeSchema,
  CurationItemCreateSchemaSchema,
  CurationItemDeleteSchemaSchema,
  CurationItemSchemaSchema,
  CurationRuleSchema,
  CurationSetDeleteSchemaSchema,
  CurationSetSchemaSchema,
  DirtyValuesSchema,
  FieldSchema,
  HealthStatusSchema,
  IndexActionSchema,
  MultiSearchCollectionParametersSchema,
  MultiSearchParametersSchema,
  MultiSearchResultSchema,
  MultiSearchSearchesParameterSchema,
  NLSearchModelCreateSchemaSchema,
  NLSearchModelDeleteSchemaSchema,
  NLSearchModelSchemaSchema,
  PresetDeleteSchemaSchema,
  PresetSchemaSchema,
  PresetsRetrieveSchemaSchema,
  SchemaChangeStatusSchema,
  SearchParametersSchema,
  SearchResultSchema,
  StemmingDictionarySchema,
  StopwordsSetRetrieveSchemaSchema,
  StopwordsSetSchemaSchema,
  StopwordsSetsRetrieveAllSchemaSchema,
  SuccessStatusSchema,
  SynonymItemDeleteSchemaSchema,
  SynonymItemSchemaSchema,
  SynonymSetDeleteSchemaSchema,
  SynonymSetSchemaSchema,
  VoiceQueryModelCollectionConfigSchema,
} from './components'

export const contract = {
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['collections'],
      summary: 'List all collections',
      description:
        'Returns a summary of all your collections. The collections are returned sorted by creation date, with the most recent collections appearing first.',
      successDescription: 'List of all collections',
    })
    .input(
      type({
        'getCollectionsParameters?': type({
          'exclude_fields?': type('string').describe(
            'Comma-separated list of fields from the collection to exclude from the response',
          ),
          'limit?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of collections to fetch. Default: returns all collections.\n'),
          'offset?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Identifies the starting point to return collections when paginating.'),
        }),
      }),
    )
    .output(type(CollectionResponseSchema).array()),
  postCollections: oc
    .route({
      method: 'POST',
      path: '/collections',
      tags: ['collections'],
      summary: 'Create a new collection',
      description:
        'When a collection is created, we give it a name and describe the fields that will be indexed from the documents added to the collection.',
      successStatus: 201,
      successDescription: 'Collection successfully created',
    })
    .input(
      type({
        'src_name?': type('string'),
        'copy_documents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        name: type('string').describe('Name of the collection'),
        fields: type(FieldSchema)
          .array()
          .describe('A list of fields for querying, filtering and faceting'),
        'default_sorting_field?': type('string').describe(
          'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
        ),
        'token_separators?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
          ),
        )
          .array()
          .describe(
            'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
          ),
        'synonym_sets?': type('string[]').describe(
          'List of synonym set names to associate with this collection',
        ),
        'enable_nested_fields?': type('boolean').describe(
          'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
        ),
        'symbols_to_index?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
          ),
        )
          .array()
          .describe('List of symbols or special characters to be indexed.\n'),
        'curation_sets?': type('string[]').describe(
          'List of curation set names to associate with this collection',
        ),
        'voice_query_model?': VoiceQueryModelCollectionConfigSchema,
        'metadata?': type({}).describe(
          'Optional details about the collection, e.g., when it was created, who created it etc.\n',
        ),
      }),
    )
    .output(CollectionResponseSchema),
  getCollectionsCollectionName: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionName}',
      tags: ['collections'],
      summary: 'Retrieve a single collection',
      description: 'Retrieve the details of a collection, given its name.',
      successDescription: 'Collection fetched',
    })
    .input(type({ collectionName: type('string') }))
    .output(CollectionResponseSchema),
  deleteCollectionsCollectionName: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collectionName}',
      tags: ['collections'],
      summary: 'Delete a collection',
      description:
        'Permanently drops a collection. This action cannot be undone. For large collections, this might have an impact on read latencies.',
      successDescription: 'Collection deleted',
    })
    .input(
      type({
        collectionName: type('string'),
        'compact_store?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CollectionResponseSchema),
  patchCollectionsCollectionName: oc
    .route({
      method: 'PATCH',
      path: '/collections/{collectionName}',
      tags: ['collections'],
      summary: 'Update a collection',
      description: "Update a collection's schema to modify the fields and their types.",
      successDescription: 'The updated partial collection schema',
    })
    .input(
      type({
        collectionName: type('string'),
        'fields?': type(FieldSchema)
          .array()
          .describe('A list of fields for querying, filtering and faceting'),
        'synonym_sets?': type('string[]').describe(
          'List of synonym set names to associate with this collection',
        ),
        'curation_sets?': type('string[]').describe(
          'List of curation set names to associate with this collection',
        ),
        'metadata?': type({}).describe(
          'Optional details about the collection, e.g., when it was created, who created it etc.\n',
        ),
      }),
    )
    .output(CollectionUpdateSchemaSchema),
  postCollectionsCollectionNameDocuments: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionName}/documents',
      tags: ['documents'],
      summary: 'Index a document',
      description:
        'A document to be indexed in a given collection must conform to the schema of the collection.',
      successStatus: 201,
      successDescription: 'Document successfully created/indexed',
    })
    .input(
      type({
        collectionName: type('string'),
        'action?': IndexActionSchema,
        'dirty_values?': DirtyValuesSchema,
        'remote_embedding_timeout_ms?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'remote_embedding_num_tries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({}).describe('Can be any key-value pair')),
  deleteCollectionsCollectionNameDocuments: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collectionName}/documents',
      tags: ['documents'],
      summary: 'Delete a bunch of documents',
      description:
        'Delete a bunch of documents that match a specific filter condition. Use the `batch_size` parameter to control the number of documents that should deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
      successDescription: 'Documents successfully deleted',
    })
    .input(
      type({
        collectionName: type('string'),
        'deleteDocumentsParameters?': type({
          filter_by: 'string',
          'batch_size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
            ),
          'ignore_not_found?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When true, removes all documents from the collection while preserving the collection and its schema.',
            ),
        }),
      }),
    )
    .output(type({ num_deleted: 'number.integer' })),
  patchCollectionsCollectionNameDocuments: oc
    .route({
      method: 'PATCH',
      path: '/collections/{collectionName}/documents',
      tags: ['documents'],
      summary: 'Update documents with conditional query',
      description:
        'The filter_by query parameter is used to filter to specify a condition against which the documents are matched. The request body contains the fields that should be updated for any documents that match the filter condition. This endpoint is only available if the Typesense server is version `0.25.0.rc12` or later.',
      successDescription:
        'The response contains a single field, `num_updated`, indicating the number of documents affected.',
    })
    .input(
      type({
        collectionName: type('string'),
        'updateDocumentsParameters?': type({ 'filter_by?': 'string' }),
      }),
    )
    .output(
      type({
        num_updated: type('number.integer').describe(
          'The number of documents that have been updated',
        ),
      }),
    ),
  getCollectionsCollectionNameDocumentsSearch: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionName}/documents/search',
      tags: ['documents'],
      summary: 'Search for documents in a collection',
      description: 'Search for documents in a collection that match the search criteria.',
      successDescription: 'Search results',
    })
    .input(type({ collectionName: type('string'), searchParameters: SearchParametersSchema }))
    .output(SearchResultSchema),
  getSynonymSets: oc
    .route({
      method: 'GET',
      path: '/synonym_sets',
      tags: ['synonyms'],
      summary: 'List all synonym sets',
      description: 'Retrieve all synonym sets',
      successDescription: 'List of all synonym sets',
    })
    .output(type(SynonymSetSchemaSchema).array()),
  getSynonymSetsSynonymSetName: oc
    .route({
      method: 'GET',
      path: '/synonym_sets/{synonymSetName}',
      tags: ['synonyms'],
      summary: 'Retrieve a synonym set',
      description: 'Retrieve a specific synonym set by its name',
      successDescription: 'Synonym set fetched',
    })
    .input(type({ synonymSetName: type('string') }))
    .output(SynonymSetSchemaSchema),
  putSynonymSetsSynonymSetName: oc
    .route({
      method: 'PUT',
      path: '/synonym_sets/{synonymSetName}',
      tags: ['synonyms'],
      summary: 'Create or update a synonym set',
      description: 'Create or update a synonym set with the given name',
      successDescription: 'Synonym set successfully created/updated',
    })
    .input(
      type({
        synonymSetName: type('string'),
        items: type(SynonymItemSchemaSchema).array().describe('Array of synonym items'),
      }),
    )
    .output(SynonymSetSchemaSchema),
  deleteSynonymSetsSynonymSetName: oc
    .route({
      method: 'DELETE',
      path: '/synonym_sets/{synonymSetName}',
      tags: ['synonyms'],
      summary: 'Delete a synonym set',
      description: 'Delete a specific synonym set by its name',
      successDescription: 'Synonym set successfully deleted',
    })
    .input(type({ synonymSetName: type('string') }))
    .output(SynonymSetDeleteSchemaSchema),
  getSynonymSetsSynonymSetNameItems: oc
    .route({
      method: 'GET',
      path: '/synonym_sets/{synonymSetName}/items',
      tags: ['synonyms'],
      summary: 'List items in a synonym set',
      description: 'Retrieve all synonym items in a set',
      successDescription: 'List of synonym items',
    })
    .input(type({ synonymSetName: type('string') }))
    .output(type(SynonymItemSchemaSchema).array()),
  getSynonymSetsSynonymSetNameItemsItemId: oc
    .route({
      method: 'GET',
      path: '/synonym_sets/{synonymSetName}/items/{itemId}',
      tags: ['synonyms'],
      summary: 'Retrieve a synonym set item',
      description: 'Retrieve a specific synonym item by its id',
      successDescription: 'Synonym item fetched',
    })
    .input(type({ synonymSetName: type('string'), itemId: type('string') }))
    .output(SynonymItemSchemaSchema),
  putSynonymSetsSynonymSetNameItemsItemId: oc
    .route({
      method: 'PUT',
      path: '/synonym_sets/{synonymSetName}/items/{itemId}',
      tags: ['synonyms'],
      summary: 'Create or update a synonym set item',
      description: 'Create or update a synonym set item with the given id',
      successDescription: 'Synonym item successfully created/updated',
    })
    .input(
      type({
        synonymSetName: type('string'),
        itemId: type('string'),
        synonyms: type('string[]').describe('Array of words that should be considered as synonyms'),
        'root?': type('string').describe(
          'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
        ),
        'locale?': type('string').describe(
          'Locale for the synonym, leave blank to use the standard tokenizer',
        ),
        'symbols_to_index?': type('string[]').describe(
          'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
        ),
      }),
    )
    .output(SynonymItemSchemaSchema),
  deleteSynonymSetsSynonymSetNameItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/synonym_sets/{synonymSetName}/items/{itemId}',
      tags: ['synonyms'],
      summary: 'Delete a synonym set item',
      description: 'Delete a specific synonym item by its id',
      successDescription: 'Synonym item successfully deleted',
    })
    .input(type({ synonymSetName: type('string'), itemId: type('string') }))
    .output(SynonymItemDeleteSchemaSchema),
  getCurationSets: oc
    .route({
      method: 'GET',
      path: '/curation_sets',
      tags: ['curation_sets'],
      summary: 'List all curation sets',
      description: 'Retrieve all curation sets',
      successDescription: 'List of all curation sets',
    })
    .output(type(CurationSetSchemaSchema).array()),
  getCurationSetsCurationSetName: oc
    .route({
      method: 'GET',
      path: '/curation_sets/{curationSetName}',
      tags: ['curation_sets'],
      summary: 'Retrieve a curation set',
      description: 'Retrieve a specific curation set by its name',
      successDescription: 'Curation set fetched',
    })
    .input(type({ curationSetName: type('string') }))
    .output(CurationSetSchemaSchema),
  putCurationSetsCurationSetName: oc
    .route({
      method: 'PUT',
      path: '/curation_sets/{curationSetName}',
      tags: ['curation_sets'],
      summary: 'Create or update a curation set',
      description: 'Create or update a curation set with the given name',
      successDescription: 'Curation set successfully created/updated',
    })
    .input(
      type({
        curationSetName: type('string'),
        items: type(CurationItemCreateSchemaSchema).array().describe('Array of curation items'),
        'description?': type('string').describe('Optional description for the curation set'),
      }),
    )
    .output(CurationSetSchemaSchema),
  deleteCurationSetsCurationSetName: oc
    .route({
      method: 'DELETE',
      path: '/curation_sets/{curationSetName}',
      tags: ['curation_sets'],
      summary: 'Delete a curation set',
      description: 'Delete a specific curation set by its name',
      successDescription: 'Curation set successfully deleted',
    })
    .input(type({ curationSetName: type('string') }))
    .output(CurationSetDeleteSchemaSchema),
  getCurationSetsCurationSetNameItems: oc
    .route({
      method: 'GET',
      path: '/curation_sets/{curationSetName}/items',
      tags: ['curation_sets'],
      summary: 'List items in a curation set',
      description: 'Retrieve all curation items in a set',
      successDescription: 'List of curation items',
    })
    .input(type({ curationSetName: type('string') }))
    .output(type(CurationItemSchemaSchema).array()),
  getCurationSetsCurationSetNameItemsItemId: oc
    .route({
      method: 'GET',
      path: '/curation_sets/{curationSetName}/items/{itemId}',
      tags: ['curation_sets'],
      summary: 'Retrieve a curation set item',
      description: 'Retrieve a specific curation item by its id',
      successDescription: 'Curation item fetched',
    })
    .input(type({ curationSetName: type('string'), itemId: type('string') }))
    .output(CurationItemSchemaSchema),
  putCurationSetsCurationSetNameItemsItemId: oc
    .route({
      method: 'PUT',
      path: '/curation_sets/{curationSetName}/items/{itemId}',
      tags: ['curation_sets'],
      summary: 'Create or update a curation set item',
      description: 'Create or update a curation set item with the given id',
      successDescription: 'Curation item successfully created/updated',
    })
    .input(
      type({
        curationSetName: type('string'),
        itemId: type('string'),
        rule: CurationRuleSchema,
        'includes?': type(CurationIncludeSchema)
          .array()
          .describe(
            'List of document `id`s that should be included in the search results with their corresponding `position`s.',
          ),
        'excludes?': type(CurationExcludeSchema)
          .array()
          .describe('List of document `id`s that should be excluded from the search results.'),
        'filter_by?': type('string').describe(
          'A filter by clause that is applied to any search query that matches the curation rule.\n',
        ),
        'remove_matched_tokens?': type('boolean').describe(
          "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
        ),
        'metadata?': type({}).describe(
          'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
        ),
        'sort_by?': type('string').describe(
          'A sort by clause that is applied to any search query that matches the curation rule.\n',
        ),
        'replace_query?': type('string').describe(
          'Replaces the current search query with this value, when the search query matches the curation rule.\n',
        ),
        'filter_curated_hits?': type('boolean').describe(
          'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
        ),
        'effective_from_ts?': type('number.integer').describe(
          'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
        ),
        'effective_to_ts?': type('number.integer').describe(
          'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
        ),
        'stop_processing?': type('boolean').describe(
          'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
        ),
        'id?': type('string').describe('ID of the curation item'),
        'diversity?': type({
          'similarity_metric?': type(
            type(
              type({
                field: type('string').describe('The field to compare.'),
                method: type("'equality' | 'jaccard' | 'vector_distance'").describe(
                  "How the field's values are compared (case-insensitive).",
                ),
                'weight?': type('number').describe(
                  'Weight of this measure in the combined similarity. Default: 1.',
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('The measures that are combined to score how similar two hits are.'),
        }).describe(
          'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
        ),
      }),
    )
    .output(CurationItemSchemaSchema),
  deleteCurationSetsCurationSetNameItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/curation_sets/{curationSetName}/items/{itemId}',
      tags: ['curation_sets'],
      summary: 'Delete a curation set item',
      description: 'Delete a specific curation item by its id',
      successDescription: 'Curation item successfully deleted',
    })
    .input(type({ curationSetName: type('string'), itemId: type('string') }))
    .output(CurationItemDeleteSchemaSchema),
  getCollectionsCollectionNameDocumentsExport: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionName}/documents/export',
      tags: ['documents'],
      summary: 'Export all documents in a collection',
      description: 'Export all documents in a collection in JSON lines format.',
      successDescription: 'Exports all the documents in a given collection.',
    })
    .input(
      type({
        collectionName: type('string'),
        'exportDocumentsParameters?': type({
          'filter_by?': type('string').describe(
            'Filter conditions for refining your search results. Separate multiple conditions with &&.',
          ),
          'include_fields?': type('string').describe(
            'List of fields from the document to include in the search result',
          ),
          'exclude_fields?': type('string').describe(
            'List of fields from the document to exclude in the search result',
          ),
        }),
      }),
    ),
  postCollectionsCollectionNameDocumentsImport: oc
    .route({
      method: 'POST',
      path: '/collections/{collectionName}/documents/import',
      tags: ['documents'],
      summary: 'Import documents into a collection',
      description:
        'The documents to be imported must be formatted in a newline delimited JSON structure. You can feed the output file from a Typesense export operation directly as import.',
      successDescription:
        'Result of the import operation. Each line of the response indicates the result of each document present in the request body (in the same order). If the import of a single document fails, it does not affect the other documents. If there is a failure, the response line will include a corresponding error message and as well as the actual document content.',
    })
    .input(
      type({
        collectionName: type('string'),
        'importDocumentsParameters?': type({
          'batch_size?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'return_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
            ),
          'remote_embedding_batch_size?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'remote_embedding_timeout_ms?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.'),
          'remote_embedding_num_tries?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of times to retry fetching remote embeddings. Default: 2.'),
          'return_doc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'action?': IndexActionSchema,
          'dirty_values?': DirtyValuesSchema,
        }),
      }),
    ),
  getCollectionsCollectionNameDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/collections/{collectionName}/documents/{documentId}',
      tags: ['documents'],
      summary: 'Retrieve a document',
      description: 'Fetch an individual document from a collection by using its ID.',
      successDescription: 'The document referenced by the ID',
    })
    .input(
      type({
        collectionName: type('string'),
        documentId: type('string'),
        'include_fields?': type('string'),
        'exclude_fields?': type('string'),
      }),
    )
    .output(type({}).describe('Can be any key-value pair')),
  deleteCollectionsCollectionNameDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collectionName}/documents/{documentId}',
      tags: ['documents'],
      summary: 'Delete a document',
      description: 'Delete an individual document from a collection by using its ID.',
      successDescription: 'The document referenced by the ID was deleted',
    })
    .input(
      type({
        collectionName: type('string'),
        documentId: type('string'),
        'ignore_not_found?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({}).describe('Can be any key-value pair')),
  patchCollectionsCollectionNameDocumentsDocumentId: oc
    .route({
      method: 'PATCH',
      path: '/collections/{collectionName}/documents/{documentId}',
      tags: ['documents'],
      summary: 'Update a document',
      description:
        'Update an individual document from a collection by using its ID. The update can be partial.',
      successDescription: 'The document referenced by the ID was updated',
    })
    .input(
      type({
        collectionName: type('string'),
        documentId: type('string'),
        'dirty_values?': DirtyValuesSchema,
      }),
    )
    .output(type({}).describe('Can be any key-value pair')),
  getConversationsModels: oc
    .route({
      method: 'GET',
      path: '/conversations/models',
      tags: ['conversations'],
      summary: 'List all conversation models',
      description: 'Retrieve all conversation models',
      successDescription: 'List of all conversation models',
    })
    .output(type(ConversationModelSchemaSchema).array()),
  postConversationsModels: oc
    .route({
      method: 'POST',
      path: '/conversations/models',
      tags: ['conversations'],
      summary: 'Create a conversation model',
      description: 'Create a Conversation Model',
      successStatus: 201,
      successDescription: 'Created Conversation Model',
    })
    .input(ConversationModelCreateSchemaSchema)
    .output(ConversationModelSchemaSchema),
  getConversationsModelsModelId: oc
    .route({
      method: 'GET',
      path: '/conversations/models/{modelId}',
      tags: ['conversations'],
      summary: 'Retrieve a conversation model',
      description: 'Retrieve a conversation model',
      successDescription: 'A conversation model',
    })
    .input(type({ modelId: type('string') }))
    .output(ConversationModelSchemaSchema),
  putConversationsModelsModelId: oc
    .route({
      method: 'PUT',
      path: '/conversations/models/{modelId}',
      tags: ['conversations'],
      summary: 'Update a conversation model',
      description: 'Update a conversation model',
      successDescription: 'The conversation model was successfully updated',
    })
    .input(
      type({
        modelId: type('string'),
        'id?': type('string').describe(
          'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
        ),
        'model_name?': type('string').describe(
          'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
        ),
        'api_key?': type('string').describe("The LLM service's API Key"),
        'history_collection?': type('string').describe(
          'Typesense collection that stores the historical conversations',
        ),
        'account_id?': type('string').describe(
          "LLM service's account ID (only applicable for Cloudflare)",
        ),
        'system_prompt?': type('string').describe(
          'The system prompt that contains special instructions to the LLM',
        ),
        'ttl?': type('number.integer').describe(
          'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
        ),
        'max_bytes?': type('number.integer').describe(
          "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
        ),
        'vllm_url?': type('string').describe('URL of vLLM service'),
        'openai_url?': type('string').describe(
          'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
        ),
        'openai_path?': type('string').describe(
          'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
        ),
        'url?': type('string').describe(
          'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
        ),
      }),
    )
    .output(ConversationModelSchemaSchema),
  deleteConversationsModelsModelId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/models/{modelId}',
      tags: ['conversations'],
      summary: 'Delete a conversation model',
      description: 'Delete a conversation model',
      successDescription: 'The conversation model was successfully deleted',
    })
    .input(type({ modelId: type('string') }))
    .output(ConversationModelSchemaSchema),
  getKeys: oc
    .route({
      method: 'GET',
      path: '/keys',
      tags: ['keys'],
      summary: 'Retrieve (metadata about) all keys.',
      successDescription: 'List of all keys',
    })
    .output(ApiKeysResponseSchema),
  postKeys: oc
    .route({
      method: 'POST',
      path: '/keys',
      tags: ['keys'],
      summary: 'Create an API Key',
      description:
        'Create an API Key with fine-grain access control. You can restrict access on both a per-collection and per-action level. The generated key is returned only during creation. You want to store this key carefully in a secure place.',
      successStatus: 201,
      successDescription: 'Created API key',
    })
    .input(ApiKeySchemaSchema)
    .output(ApiKeySchema),
  getKeysKeyId: oc
    .route({
      method: 'GET',
      path: '/keys/{keyId}',
      tags: ['keys'],
      summary: 'Retrieve (metadata about) a key',
      description:
        'Retrieve (metadata about) a key. Only the key prefix is returned when you retrieve a key. Due to security reasons, only the create endpoint returns the full API key.',
      successDescription: 'The key referenced by the ID',
    })
    .input(
      type({
        keyId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiKeySchema),
  deleteKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/keys/{keyId}',
      tags: ['keys'],
      summary: 'Delete an API key given its ID.',
      successDescription: 'The key referenced by the ID',
    })
    .input(
      type({
        keyId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiKeyDeleteResponseSchema),
  getAliases: oc
    .route({
      method: 'GET',
      path: '/aliases',
      tags: ['collections'],
      summary: 'List all aliases',
      description: 'List all aliases and the corresponding collections that they map to.',
      successDescription: 'List of all collection aliases',
    })
    .output(CollectionAliasesResponseSchema),
  getAliasesAliasName: oc
    .route({
      method: 'GET',
      path: '/aliases/{aliasName}',
      tags: ['collections'],
      summary: 'Retrieve an alias',
      description: 'Find out which collection an alias points to by fetching it',
      successDescription: 'Collection alias fetched',
    })
    .input(type({ aliasName: type('string') }))
    .output(CollectionAliasSchema),
  putAliasesAliasName: oc
    .route({
      method: 'PUT',
      path: '/aliases/{aliasName}',
      tags: ['collections'],
      summary: 'Create or update a collection alias',
      description:
        "Create or update a collection alias. An alias is a virtual collection name that points to a real collection. If you're familiar with symbolic links on Linux, it's very similar to that. Aliases are useful when you want to reindex your data in the background on a new collection and switch your application to it without any changes to your code.",
      successDescription: 'The collection alias was created/updated',
    })
    .input(
      type({
        aliasName: type('string'),
        collection_name: type('string').describe(
          'Name of the collection you wish to map the alias to',
        ),
      }),
    )
    .output(CollectionAliasSchema),
  deleteAliasesAliasName: oc
    .route({
      method: 'DELETE',
      path: '/aliases/{aliasName}',
      tags: ['collections'],
      summary: 'Delete an alias',
      successDescription: 'Collection alias was deleted',
    })
    .input(type({ aliasName: type('string') }))
    .output(CollectionAliasSchema),
  getDebug: oc
    .route({
      method: 'GET',
      path: '/debug',
      tags: ['debug'],
      summary: 'Print debugging information',
      description: 'Print debugging information',
      successDescription: 'Debugging information',
    })
    .output(type({ 'version?': 'string' })),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['health'],
      summary: 'Checks if Typesense server is ready to accept requests.',
      description: 'Checks if Typesense server is ready to accept requests.',
      successDescription: 'Search service is ready for requests.',
    })
    .output(HealthStatusSchema),
  getOperationsSchemaChanges: oc
    .route({
      method: 'GET',
      path: '/operations/schema_changes',
      tags: ['operations'],
      summary: 'Get the status of in-progress schema change operations',
      description:
        'Returns the status of any ongoing schema change operations. If no schema changes are in progress, returns an empty response.',
      successDescription: 'List of schema changes in progress',
    })
    .output(type(SchemaChangeStatusSchema).array()),
  postOperationsSnapshot: oc
    .route({
      method: 'POST',
      path: '/operations/snapshot',
      tags: ['operations'],
      summary:
        "Creates a point-in-time snapshot of a Typesense node's state and data in the specified directory.",
      description:
        "Creates a point-in-time snapshot of a Typesense node's state and data in the specified directory. You can then backup the snapshot directory that gets created and later restore it as a data directory, as needed.",
      successStatus: 201,
      successDescription: 'Snapshot is created.',
    })
    .input(type({ snapshot_path: type('string') }))
    .output(SuccessStatusSchema),
  postOperationsVote: oc
    .route({
      method: 'POST',
      path: '/operations/vote',
      tags: ['operations'],
      summary:
        'Triggers a follower node to initiate the raft voting process, which triggers leader re-election.',
      description:
        'Triggers a follower node to initiate the raft voting process, which triggers leader re-election. The follower node that you run this operation against will become the new leader, once this command succeeds.',
      successDescription: 'Re-election is performed.',
    })
    .output(SuccessStatusSchema),
  postOperationsCacheClear: oc
    .route({
      method: 'POST',
      path: '/operations/cache/clear',
      tags: ['operations'],
      summary: 'Clear the cached responses of search requests in the LRU cache.',
      description:
        'Clear the cached responses of search requests that are sent with `use_cache` parameter in the LRU cache.',
      successDescription: 'Clear cache succeeded.',
    })
    .output(SuccessStatusSchema),
  postOperationsDbCompact: oc
    .route({
      method: 'POST',
      path: '/operations/db/compact',
      tags: ['operations'],
      summary: 'Compacting the on-disk database',
      description:
        'Typesense uses RocksDB to store your documents on the disk. If you do frequent writes or updates, you could benefit from running a compaction of the underlying RocksDB database. This could reduce the size of the database and decrease read latency. While the database will not block during this operation, we recommend running it during off-peak hours.',
      successDescription: 'Compacting the on-disk database succeeded.',
    })
    .output(SuccessStatusSchema),
  postConfig: oc
    .route({
      method: 'POST',
      path: '/config',
      tags: ['operations'],
      summary: 'Toggle Slow Request Log',
      description:
        'Enable logging of requests that take over a defined threshold of time. Default is `-1` which disables slow request logging. Slow requests are logged to the primary log file, with the prefix SLOW REQUEST.',
      successDescription: 'Toggle Slow Request Log database succeeded.',
    })
    .input(type({ 'log-slow-requests-time-ms': 'number.integer' }))
    .output(SuccessStatusSchema),
  postMultiSearch: oc
    .route({
      method: 'POST',
      path: '/multi_search',
      tags: ['documents'],
      summary: 'send multiple search requests in a single HTTP request',
      description:
        'This is especially useful to avoid round-trip network latencies incurred otherwise if each of these requests are sent in separate HTTP requests. You can also use this feature to do a federated search across multiple collections in a single HTTP request.',
      successDescription: 'Search results',
    })
    .input(
      type({
        multiSearchParameters: MultiSearchParametersSchema,
        'union?': type('boolean').describe(
          'When true, merges the search results from each search query into a single ordered set of hits.',
        ),
        'remove_duplicates?': type('boolean').describe(
          'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
        ),
        searches: type(MultiSearchCollectionParametersSchema).array(),
      }),
    )
    .output(MultiSearchResultSchema),
  getAnalyticsEvents: oc
    .route({
      method: 'GET',
      path: '/analytics/events',
      tags: ['analytics'],
      summary: 'Retrieve analytics events',
      description: 'Retrieve the most recent events for a user and rule.',
      successDescription: 'Events fetched',
    })
    .input(
      type({
        user_id: type('string'),
        name: type('string'),
        n: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnalyticsEventsResponseSchema),
  postAnalyticsEvents: oc
    .route({
      method: 'POST',
      path: '/analytics/events',
      tags: ['analytics'],
      summary: 'Create an analytics event',
      description:
        'Submit a single analytics event. The event must correspond to an existing analytics rule by name.',
      successDescription: 'Analytics event successfully created',
    })
    .input(AnalyticsEventSchema)
    .output(AnalyticsEventCreateResponseSchema),
  postAnalyticsFlush: oc
    .route({
      method: 'POST',
      path: '/analytics/flush',
      tags: ['analytics'],
      summary: 'Flush in-memory analytics to disk',
      description: 'Triggers a flush of analytics data to persistent storage.',
      successDescription: 'Flush triggered',
    })
    .output(AnalyticsEventCreateResponseSchema),
  getAnalyticsStatus: oc
    .route({
      method: 'GET',
      path: '/analytics/status',
      tags: ['analytics'],
      summary: 'Get analytics subsystem status',
      description: 'Returns sizes of internal analytics buffers and queues.',
      successDescription: 'Status fetched',
    })
    .output(AnalyticsStatusSchema),
  getAnalyticsRules: oc
    .route({
      method: 'GET',
      path: '/analytics/rules',
      tags: ['analytics'],
      summary: 'Retrieve analytics rules',
      description:
        'Retrieve all analytics rules. Use the optional rule_tag filter to narrow down results.',
      successDescription: 'Analytics rules fetched',
    })
    .input(type({ 'rule_tag?': type('string') }))
    .output(type(AnalyticsRuleSchema).array()),
  postAnalyticsRules: oc
    .route({
      method: 'POST',
      path: '/analytics/rules',
      tags: ['analytics'],
      summary: 'Create analytics rule(s)',
      description:
        'Create one or more analytics rules. You can send a single rule object or an array of rule objects.',
      successDescription: 'Analytics rule(s) successfully created',
    })
    .input(type(AnalyticsRuleCreateSchema).or(type(AnalyticsRuleCreateSchema).array()))
    .output(
      type(AnalyticsRuleSchema).or(
        type(type(AnalyticsRuleSchema).or(type({ 'error?': 'string' }))).array(),
      ),
    ),
  getAnalyticsRulesRuleName: oc
    .route({
      method: 'GET',
      path: '/analytics/rules/{ruleName}',
      tags: ['analytics'],
      summary: 'Retrieves an analytics rule',
      description: "Retrieve the details of an analytics rule, given it's name",
      successDescription: 'Analytics rule fetched',
    })
    .input(type({ ruleName: type('string') }))
    .output(AnalyticsRuleSchema),
  putAnalyticsRulesRuleName: oc
    .route({
      method: 'PUT',
      path: '/analytics/rules/{ruleName}',
      tags: ['analytics'],
      summary: 'Upserts an analytics rule',
      description: 'Upserts an analytics rule with the given name.',
      successDescription: 'Analytics rule successfully upserted',
    })
    .input(
      type({
        ruleName: type('string'),
        'name?': type('string'),
        'type?': AnalyticsRuleTypeSchema,
        'collection?': type('string').describe(
          "Required when creating the rule. Can't be changed on an existing rule.",
        ),
        'event_type?': type('string').describe(
          "Required when creating the rule. Can't be changed on an existing rule.",
        ),
        'rule_tag?': type('string'),
        'params?': type({
          'destination_collection?': 'string',
          'limit?': 'number.integer',
          'capture_search_requests?': 'boolean',
          'meta_fields?': 'string[]',
          'expand_query?': 'boolean',
          'counter_field?': 'string',
          'weight?': 'number.integer',
        }),
      }),
    )
    .output(AnalyticsRuleSchema),
  deleteAnalyticsRulesRuleName: oc
    .route({
      method: 'DELETE',
      path: '/analytics/rules/{ruleName}',
      tags: ['analytics'],
      summary: 'Delete an analytics rule',
      description: "Permanently deletes an analytics rule, given it's name",
      successDescription: 'Analytics rule deleted',
    })
    .input(type({ ruleName: type('string') }))
    .output(AnalyticsRuleSchema),
  getMetricsJson: oc
    .route({
      method: 'GET',
      path: '/metrics.json',
      tags: ['operations'],
      summary: 'Get current RAM, CPU, Disk & Network usage metrics.',
      description: 'Retrieve the metrics.',
      successDescription: 'Metrics fetched.',
    })
    .output(type({})),
  getStatsJson: oc
    .route({
      method: 'GET',
      path: '/stats.json',
      tags: ['operations'],
      summary: 'Get stats about API endpoints.',
      description: 'Retrieve the stats about API endpoints.',
      successDescription: 'Stats fetched.',
    })
    .output(APIStatsResponseSchema),
  getStopwords: oc
    .route({
      method: 'GET',
      path: '/stopwords',
      tags: ['stopwords'],
      summary: 'Retrieves all stopwords sets.',
      description: 'Retrieve the details of all stopwords sets',
      successDescription: 'Stopwords sets fetched.',
    })
    .output(StopwordsSetsRetrieveAllSchemaSchema),
  getStopwordsSetId: oc
    .route({
      method: 'GET',
      path: '/stopwords/{setId}',
      tags: ['stopwords'],
      summary: 'Retrieves a stopwords set.',
      description: "Retrieve the details of a stopwords set, given it's name.",
      successDescription: 'Stopwords set fetched.',
    })
    .input(type({ setId: type('string') }))
    .output(StopwordsSetRetrieveSchemaSchema),
  putStopwordsSetId: oc
    .route({
      method: 'PUT',
      path: '/stopwords/{setId}',
      tags: ['stopwords'],
      summary: 'Upserts a stopwords set.',
      description:
        'When an analytics rule is created, we give it a name and describe the type, the source collections and the destination collection.',
      successDescription: 'Stopwords set successfully upserted.',
    })
    .input(type({ setId: type('string'), stopwords: type('string[]'), 'locale?': type('string') }))
    .output(StopwordsSetSchemaSchema),
  deleteStopwordsSetId: oc
    .route({
      method: 'DELETE',
      path: '/stopwords/{setId}',
      tags: ['stopwords'],
      summary: 'Delete a stopwords set.',
      description: "Permanently deletes a stopwords set, given it's name.",
      successDescription: 'Stopwords set rule deleted.',
    })
    .input(type({ setId: type('string') }))
    .output(type({ id: 'string' })),
  getPresets: oc
    .route({
      method: 'GET',
      path: '/presets',
      tags: ['presets'],
      summary: 'Retrieves all presets.',
      description: 'Retrieve the details of all presets',
      successDescription: 'Presets fetched.',
    })
    .output(PresetsRetrieveSchemaSchema),
  getPresetsPresetId: oc
    .route({
      method: 'GET',
      path: '/presets/{presetId}',
      tags: ['presets'],
      summary: 'Retrieves a preset.',
      description: "Retrieve the details of a preset, given it's name.",
      successDescription: 'Preset fetched.',
    })
    .input(type({ presetId: type('string') }))
    .output(PresetSchemaSchema),
  putPresetsPresetId: oc
    .route({
      method: 'PUT',
      path: '/presets/{presetId}',
      tags: ['presets'],
      summary: 'Upserts a preset.',
      description: 'Create or update an existing preset.',
      successDescription: 'Preset successfully upserted.',
    })
    .input(
      type({
        presetId: type('string'),
        value: type(SearchParametersSchema).or(MultiSearchSearchesParameterSchema),
      }),
    )
    .output(PresetSchemaSchema),
  deletePresetsPresetId: oc
    .route({
      method: 'DELETE',
      path: '/presets/{presetId}',
      tags: ['presets'],
      summary: 'Delete a preset.',
      description: "Permanently deletes a preset, given it's name.",
      successDescription: 'Preset deleted.',
    })
    .input(type({ presetId: type('string') }))
    .output(PresetDeleteSchemaSchema),
  getStemmingDictionaries: oc
    .route({
      method: 'GET',
      path: '/stemming/dictionaries',
      tags: ['stemming'],
      summary: 'List all stemming dictionaries',
      description: 'Retrieve a list of all available stemming dictionaries.',
      successDescription: 'List of all dictionaries',
    })
    .output(type({ 'dictionaries?': 'string[]' })),
  getStemmingDictionariesDictionaryId: oc
    .route({
      method: 'GET',
      path: '/stemming/dictionaries/{dictionaryId}',
      tags: ['stemming'],
      summary: 'Retrieve a stemming dictionary',
      description: 'Fetch details of a specific stemming dictionary.',
      successDescription: 'Stemming dictionary details',
    })
    .input(type({ dictionaryId: type('string') }))
    .output(StemmingDictionarySchema),
  postStemmingDictionariesImport: oc
    .route({
      method: 'POST',
      path: '/stemming/dictionaries/import',
      tags: ['stemming'],
      summary: 'Import a stemming dictionary',
      description:
        'Upload a JSONL file containing word mappings to create or update a stemming dictionary.',
      successDescription: 'Dictionary successfully imported',
    })
    .input(type({ id: type('string') })),
  getNlSearchModels: oc
    .route({
      method: 'GET',
      path: '/nl_search_models',
      tags: ['nl_search_models'],
      summary: 'List all NL search models',
      description: 'Retrieve all NL search models.',
      successDescription: 'List of all NL search models',
    })
    .output(type(NLSearchModelSchemaSchema).array()),
  postNlSearchModels: oc
    .route({
      method: 'POST',
      path: '/nl_search_models',
      tags: ['nl_search_models'],
      summary: 'Create a NL search model',
      description: 'Create a new NL search model.',
      successStatus: 201,
      successDescription: 'NL search model successfully created',
    })
    .input(NLSearchModelCreateSchemaSchema)
    .output(NLSearchModelSchemaSchema),
  getNlSearchModelsModelId: oc
    .route({
      method: 'GET',
      path: '/nl_search_models/{modelId}',
      tags: ['nl_search_models'],
      summary: 'Retrieve a NL search model',
      description: 'Retrieve a specific NL search model by its ID.',
      successDescription: 'NL search model fetched',
    })
    .input(type({ modelId: type('string') }))
    .output(NLSearchModelSchemaSchema),
  putNlSearchModelsModelId: oc
    .route({
      method: 'PUT',
      path: '/nl_search_models/{modelId}',
      tags: ['nl_search_models'],
      summary: 'Update a NL search model',
      description: 'Update an existing NL search model.',
      successDescription: 'NL search model successfully updated',
    })
    .input(type({ modelId: type('string') }))
    .output(NLSearchModelSchemaSchema),
  deleteNlSearchModelsModelId: oc
    .route({
      method: 'DELETE',
      path: '/nl_search_models/{modelId}',
      tags: ['nl_search_models'],
      summary: 'Delete a NL search model',
      description: 'Delete a specific NL search model by its ID.',
      successDescription: 'NL search model successfully deleted',
    })
    .input(type({ modelId: type('string') }))
    .output(NLSearchModelDeleteSchemaSchema),
}
