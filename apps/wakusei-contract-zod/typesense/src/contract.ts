import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        getCollectionsParameters: z
          .object({
            exclude_fields: z
              .string()
              .meta({
                description:
                  'Comma-separated list of fields from the collection to exclude from the response',
              })
              .exactOptional(),
            limit: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Number of collections to fetch. Default: returns all collections.\n',
              })
              .exactOptional(),
            offset: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Identifies the starting point to return collections when paginating.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.array(CollectionResponseSchema)),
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
      z.object({
        src_name: z.string().exactOptional(),
        copy_documents: z.stringbool().exactOptional(),
        name: z.string().meta({ description: 'Name of the collection', examples: ['companies'] }),
        fields: z.array(FieldSchema).meta({
          description: 'A list of fields for querying, filtering and faceting',
          examples: [
            [
              { name: 'num_employees', type: 'int32', facet: false },
              { name: 'company_name', type: 'string', facet: false },
              { name: 'country', type: 'string', facet: true },
            ],
          ],
        }),
        default_sorting_field: z
          .string()
          .default('')
          .meta({
            description:
              'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
            examples: ['num_employees'],
          })
          .exactOptional(),
        token_separators: z
          .array(z.string().length(1))
          .default([])
          .meta({
            description:
              'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
          })
          .exactOptional(),
        synonym_sets: z
          .array(z.string().meta({ examples: ['synonym_set_1'] }))
          .meta({ description: 'List of synonym set names to associate with this collection' })
          .exactOptional(),
        enable_nested_fields: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
            examples: [true],
          })
          .exactOptional(),
        symbols_to_index: z
          .array(z.string().length(1))
          .default([])
          .meta({ description: 'List of symbols or special characters to be indexed.\n' })
          .exactOptional(),
        curation_sets: z
          .array(z.string())
          .meta({ description: 'List of curation set names to associate with this collection' })
          .exactOptional(),
        voice_query_model: VoiceQueryModelCollectionConfigSchema.exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'Optional details about the collection, e.g., when it was created, who created it etc.\n',
          })
          .exactOptional(),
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
    .input(z.object({ collectionName: z.string() }))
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
    .input(z.object({ collectionName: z.string(), compact_store: z.stringbool().exactOptional() }))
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
      z.object({
        collectionName: z.string(),
        fields: z
          .array(FieldSchema)
          .meta({
            description: 'A list of fields for querying, filtering and faceting',
            examples: [
              [
                { name: 'company_name', type: 'string', facet: false },
                { name: 'num_employees', type: 'int32', facet: false },
                { name: 'country', type: 'string', facet: true },
              ],
            ],
          })
          .exactOptional(),
        synonym_sets: z
          .array(z.string().meta({ examples: ['synonym_set_1'] }))
          .meta({ description: 'List of synonym set names to associate with this collection' })
          .exactOptional(),
        curation_sets: z
          .array(z.string())
          .meta({ description: 'List of curation set names to associate with this collection' })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'Optional details about the collection, e.g., when it was created, who created it etc.\n',
          })
          .exactOptional(),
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
      z.object({
        collectionName: z.string(),
        action: IndexActionSchema.meta({ examples: ['upsert'] }).exactOptional(),
        dirty_values: DirtyValuesSchema.exactOptional(),
        remote_embedding_timeout_ms: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        remote_embedding_num_tries: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Can be any key-value pair' })),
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
      z.object({
        collectionName: z.string(),
        deleteDocumentsParameters: z
          .object({
            filter_by: z.string().meta({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
            batch_size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
              })
              .exactOptional(),
            ignore_not_found: z.stringbool().exactOptional(),
            truncate: z
              .stringbool()
              .meta({
                description:
                  'When true, removes all documents from the collection while preserving the collection and its schema.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ num_deleted: z.int() })),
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
      z.object({
        collectionName: z.string(),
        updateDocumentsParameters: z
          .object({
            filter_by: z
              .string()
              .meta({ examples: ['num_employees:>100 && country: [USA, UK]'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        num_updated: z
          .int()
          .meta({ description: 'The number of documents that have been updated', examples: [1] }),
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
    .input(z.object({ collectionName: z.string(), searchParameters: SearchParametersSchema }))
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
    .output(z.array(SynonymSetSchemaSchema)),
  getSynonymSetsSynonymSetName: oc
    .route({
      method: 'GET',
      path: '/synonym_sets/{synonymSetName}',
      tags: ['synonyms'],
      summary: 'Retrieve a synonym set',
      description: 'Retrieve a specific synonym set by its name',
      successDescription: 'Synonym set fetched',
    })
    .input(z.object({ synonymSetName: z.string() }))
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
      z.object({
        synonymSetName: z.string(),
        items: z.array(SynonymItemSchemaSchema).meta({ description: 'Array of synonym items' }),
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
    .input(z.object({ synonymSetName: z.string() }))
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
    .input(z.object({ synonymSetName: z.string() }))
    .output(z.array(SynonymItemSchemaSchema)),
  getSynonymSetsSynonymSetNameItemsItemId: oc
    .route({
      method: 'GET',
      path: '/synonym_sets/{synonymSetName}/items/{itemId}',
      tags: ['synonyms'],
      summary: 'Retrieve a synonym set item',
      description: 'Retrieve a specific synonym item by its id',
      successDescription: 'Synonym item fetched',
    })
    .input(z.object({ synonymSetName: z.string(), itemId: z.string() }))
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
      z.object({
        synonymSetName: z.string(),
        itemId: z.string(),
        synonyms: z
          .array(z.string())
          .meta({ description: 'Array of words that should be considered as synonyms' }),
        root: z
          .string()
          .meta({
            description:
              'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description: 'Locale for the synonym, leave blank to use the standard tokenizer',
          })
          .exactOptional(),
        symbols_to_index: z
          .array(z.string())
          .meta({
            description:
              'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
          })
          .exactOptional(),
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
    .input(z.object({ synonymSetName: z.string(), itemId: z.string() }))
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
    .output(z.array(CurationSetSchemaSchema)),
  getCurationSetsCurationSetName: oc
    .route({
      method: 'GET',
      path: '/curation_sets/{curationSetName}',
      tags: ['curation_sets'],
      summary: 'Retrieve a curation set',
      description: 'Retrieve a specific curation set by its name',
      successDescription: 'Curation set fetched',
    })
    .input(z.object({ curationSetName: z.string() }))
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
      z.object({
        curationSetName: z.string(),
        items: z
          .array(CurationItemCreateSchemaSchema)
          .meta({ description: 'Array of curation items' }),
        description: z
          .string()
          .meta({ description: 'Optional description for the curation set' })
          .exactOptional(),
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
    .input(z.object({ curationSetName: z.string() }))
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
    .input(z.object({ curationSetName: z.string() }))
    .output(z.array(CurationItemSchemaSchema)),
  getCurationSetsCurationSetNameItemsItemId: oc
    .route({
      method: 'GET',
      path: '/curation_sets/{curationSetName}/items/{itemId}',
      tags: ['curation_sets'],
      summary: 'Retrieve a curation set item',
      description: 'Retrieve a specific curation item by its id',
      successDescription: 'Curation item fetched',
    })
    .input(z.object({ curationSetName: z.string(), itemId: z.string() }))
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
      z.object({
        curationSetName: z.string(),
        itemId: z.string(),
        rule: CurationRuleSchema,
        includes: z
          .array(CurationIncludeSchema)
          .meta({
            description:
              'List of document `id`s that should be included in the search results with their corresponding `position`s.',
          })
          .exactOptional(),
        excludes: z
          .array(CurationExcludeSchema)
          .meta({
            description: 'List of document `id`s that should be excluded from the search results.',
          })
          .exactOptional(),
        filter_by: z
          .string()
          .meta({
            description:
              'A filter by clause that is applied to any search query that matches the curation rule.\n',
          })
          .exactOptional(),
        remove_matched_tokens: z
          .boolean()
          .meta({
            description:
              "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
          })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
          })
          .exactOptional(),
        sort_by: z
          .string()
          .meta({
            description:
              'A sort by clause that is applied to any search query that matches the curation rule.\n',
          })
          .exactOptional(),
        replace_query: z
          .string()
          .meta({
            description:
              'Replaces the current search query with this value, when the search query matches the curation rule.\n',
          })
          .exactOptional(),
        filter_curated_hits: z
          .boolean()
          .meta({
            description:
              'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
          })
          .exactOptional(),
        effective_from_ts: z
          .int()
          .meta({
            description:
              'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
          })
          .exactOptional(),
        effective_to_ts: z
          .int()
          .meta({
            description:
              'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
          })
          .exactOptional(),
        stop_processing: z
          .boolean()
          .meta({
            description:
              'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'ID of the curation item' }).exactOptional(),
        diversity: z
          .object({
            similarity_metric: z
              .array(
                z.object({
                  field: z.string().meta({ description: 'The field to compare.' }),
                  method: z
                    .enum(['equality', 'jaccard', 'vector_distance'])
                    .meta({
                      description: "How the field's values are compared (case-insensitive).",
                    }),
                  weight: z
                    .number()
                    .meta({
                      description: 'Weight of this measure in the combined similarity. Default: 1.',
                    })
                    .exactOptional(),
                }),
              )
              .min(1)
              .meta({
                description: 'The measures that are combined to score how similar two hits are.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
          })
          .exactOptional(),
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
    .input(z.object({ curationSetName: z.string(), itemId: z.string() }))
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
      z.object({
        collectionName: z.string(),
        exportDocumentsParameters: z
          .object({
            filter_by: z
              .string()
              .meta({
                description:
                  'Filter conditions for refining your search results. Separate multiple conditions with &&.',
              })
              .exactOptional(),
            include_fields: z
              .string()
              .meta({
                description: 'List of fields from the document to include in the search result',
              })
              .exactOptional(),
            exclude_fields: z
              .string()
              .meta({
                description: 'List of fields from the document to exclude in the search result',
              })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        collectionName: z.string(),
        importDocumentsParameters: z
          .object({
            batch_size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            return_id: z
              .stringbool()
              .meta({
                description:
                  "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
              })
              .exactOptional(),
            remote_embedding_batch_size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            remote_embedding_timeout_ms: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
              })
              .exactOptional(),
            remote_embedding_num_tries: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Number of times to retry fetching remote embeddings. Default: 2.',
              })
              .exactOptional(),
            return_doc: z.stringbool().exactOptional(),
            action: IndexActionSchema.exactOptional(),
            dirty_values: DirtyValuesSchema.exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        collectionName: z.string(),
        documentId: z.string(),
        include_fields: z.string().exactOptional(),
        exclude_fields: z.string().exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Can be any key-value pair' })),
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
      z.object({
        collectionName: z.string(),
        documentId: z.string(),
        ignore_not_found: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Can be any key-value pair' })),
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
      z.object({
        collectionName: z.string(),
        documentId: z.string(),
        dirty_values: DirtyValuesSchema.exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Can be any key-value pair' })),
  getConversationsModels: oc
    .route({
      method: 'GET',
      path: '/conversations/models',
      tags: ['conversations'],
      summary: 'List all conversation models',
      description: 'Retrieve all conversation models',
      successDescription: 'List of all conversation models',
    })
    .output(z.array(ConversationModelSchemaSchema)),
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
    .input(z.object({ modelId: z.string() }))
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
      z.object({
        modelId: z.string(),
        id: z
          .string()
          .meta({
            description:
              'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
          })
          .exactOptional(),
        model_name: z
          .string()
          .meta({ description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM' })
          .exactOptional(),
        api_key: z.string().meta({ description: "The LLM service's API Key" }).exactOptional(),
        history_collection: z
          .string()
          .meta({ description: 'Typesense collection that stores the historical conversations' })
          .exactOptional(),
        account_id: z
          .string()
          .meta({ description: "LLM service's account ID (only applicable for Cloudflare)" })
          .exactOptional(),
        system_prompt: z
          .string()
          .meta({ description: 'The system prompt that contains special instructions to the LLM' })
          .exactOptional(),
        ttl: z
          .int()
          .meta({
            description:
              'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
          })
          .exactOptional(),
        max_bytes: z
          .int()
          .meta({
            description:
              "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
          })
          .exactOptional(),
        vllm_url: z.string().meta({ description: 'URL of vLLM service' }).exactOptional(),
        openai_url: z
          .string()
          .meta({
            description:
              'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
          })
          .exactOptional(),
        openai_path: z
          .string()
          .meta({
            description:
              'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
          })
          .exactOptional(),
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
    .input(z.object({ modelId: z.string() }))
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
    .input(z.object({ keyId: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiKeySchema),
  deleteKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/keys/{keyId}',
      tags: ['keys'],
      summary: 'Delete an API key given its ID.',
      successDescription: 'The key referenced by the ID',
    })
    .input(z.object({ keyId: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ aliasName: z.string() }))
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
      z.object({
        aliasName: z.string(),
        collection_name: z
          .string()
          .meta({ description: 'Name of the collection you wish to map the alias to' }),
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
    .input(z.object({ aliasName: z.string() }))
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
    .output(z.object({ version: z.string().exactOptional() })),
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
    .output(z.array(SchemaChangeStatusSchema)),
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
    .input(z.object({ snapshot_path: z.string() }))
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
    .input(
      z
        .object({ 'log-slow-requests-time-ms': z.int() })
        .meta({ examples: ['{"log-slow-requests-time-ms": 2000}\n'] }),
    )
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
      z.object({
        multiSearchParameters: MultiSearchParametersSchema,
        union: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, merges the search results from each search query into a single ordered set of hits.',
          })
          .exactOptional(),
        remove_duplicates: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
          })
          .exactOptional(),
        searches: z.array(MultiSearchCollectionParametersSchema),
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
      z.object({
        user_id: z.string(),
        name: z.string(),
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .input(z.object({ rule_tag: z.string().exactOptional() }))
    .output(z.array(AnalyticsRuleSchema)),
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
    .input(z.xor([AnalyticsRuleCreateSchema, z.array(AnalyticsRuleCreateSchema)]))
    .output(
      z.xor([
        AnalyticsRuleSchema,
        z.array(z.xor([AnalyticsRuleSchema, z.object({ error: z.string().exactOptional() })])),
      ]),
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
    .input(z.object({ ruleName: z.string() }))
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
      z.object({
        ruleName: z.string(),
        name: z.string().exactOptional(),
        type: AnalyticsRuleTypeSchema.exactOptional(),
        collection: z
          .string()
          .meta({
            description: "Required when creating the rule. Can't be changed on an existing rule.",
          })
          .exactOptional(),
        event_type: z
          .string()
          .meta({
            description: "Required when creating the rule. Can't be changed on an existing rule.",
          })
          .exactOptional(),
        rule_tag: z.string().exactOptional(),
        params: z
          .object({
            destination_collection: z.string().exactOptional(),
            limit: z.int().exactOptional(),
            capture_search_requests: z.boolean().exactOptional(),
            meta_fields: z.array(z.string()).exactOptional(),
            expand_query: z.boolean().exactOptional(),
            counter_field: z.string().exactOptional(),
            weight: z.int().exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ ruleName: z.string() }))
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
    .output(z.object({})),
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
    .input(z.object({ setId: z.string() }))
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
    .input(
      z.object({
        setId: z.string(),
        stopwords: z.array(z.string()),
        locale: z.string().exactOptional(),
      }),
    )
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
    .input(z.object({ setId: z.string() }))
    .output(z.object({ id: z.string() }).meta({ examples: ['{"id": "countries"}\n'] })),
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
    .input(z.object({ presetId: z.string() }))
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
      z.object({
        presetId: z.string(),
        value: z.xor([SearchParametersSchema, MultiSearchSearchesParameterSchema]),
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
    .input(z.object({ presetId: z.string() }))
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
    .output(
      z.object({
        dictionaries: z
          .array(z.string())
          .meta({ examples: [['irregular-plurals', 'company-terms']] })
          .exactOptional(),
      }),
    ),
  getStemmingDictionariesDictionaryId: oc
    .route({
      method: 'GET',
      path: '/stemming/dictionaries/{dictionaryId}',
      tags: ['stemming'],
      summary: 'Retrieve a stemming dictionary',
      description: 'Fetch details of a specific stemming dictionary.',
      successDescription: 'Stemming dictionary details',
    })
    .input(z.object({ dictionaryId: z.string() }))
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
    .input(z.object({ id: z.string() })),
  getNlSearchModels: oc
    .route({
      method: 'GET',
      path: '/nl_search_models',
      tags: ['nl_search_models'],
      summary: 'List all NL search models',
      description: 'Retrieve all NL search models.',
      successDescription: 'List of all NL search models',
    })
    .output(z.array(NLSearchModelSchemaSchema)),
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
    .input(z.object({ modelId: z.string() }))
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
    .input(z.object({ modelId: z.string() }))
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
    .input(z.object({ modelId: z.string() }))
    .output(NLSearchModelDeleteSchemaSchema),
}
