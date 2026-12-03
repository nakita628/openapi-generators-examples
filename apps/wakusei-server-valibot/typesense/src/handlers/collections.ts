import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollectionResponseSchema,
  CollectionUpdateSchemaSchema,
  DirtyValuesSchema,
  FieldSchema,
  IndexActionSchema,
  SearchParametersSchema,
  SearchResultSchema,
  VoiceQueryModelCollectionConfigSchema,
} from '../components'

export const getCollections = os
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
    v.object({
      getCollectionsParameters: v.optional(
        v.partial(
          v.object({
            exclude_fields: v.pipe(
              v.string(),
              v.description(
                'Comma-separated list of fields from the collection to exclude from the response',
              ),
            ),
            limit: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of collections to fetch. Default: returns all collections.\n'),
            ),
            offset: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Identifies the starting point to return collections when paginating.'),
            ),
          }),
        ),
      ),
    }),
  )
  .output(v.array(CollectionResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollections = os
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
    v.object({
      src_name: v.optional(v.string()),
      copy_documents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the collection'),
        v.metadata({ examples: ['companies'] }),
      ),
      fields: v.pipe(
        v.array(FieldSchema),
        v.description('A list of fields for querying, filtering and faceting'),
        v.metadata({
          examples: [
            [
              { name: 'num_employees', type: 'int32', facet: false },
              { name: 'company_name', type: 'string', facet: false },
              { name: 'country', type: 'string', facet: true },
            ],
          ],
        }),
      ),
      default_sorting_field: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
          ),
          v.metadata({ examples: ['num_employees'] }),
        ),
      ),
      token_separators: v.optional(
        v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.codePoints(1))), []),
          v.description(
            'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
          ),
        ),
      ),
      synonym_sets: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['synonym_set_1'] }))),
          v.description('List of synonym set names to associate with this collection'),
        ),
      ),
      enable_nested_fields: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      symbols_to_index: v.optional(
        v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.codePoints(1))), []),
          v.description('List of symbols or special characters to be indexed.\n'),
        ),
      ),
      curation_sets: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('List of curation set names to associate with this collection'),
        ),
      ),
      voice_query_model: v.optional(VoiceQueryModelCollectionConfigSchema),
      metadata: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Optional details about the collection, e.g., when it was created, who created it etc.\n',
          ),
        ),
      ),
    }),
  )
  .output(CollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionName = os
  .route({
    method: 'GET',
    path: '/collections/{collectionName}',
    tags: ['collections'],
    summary: 'Retrieve a single collection',
    description: 'Retrieve the details of a collection, given its name.',
    successDescription: 'Collection fetched',
  })
  .input(v.object({ collectionName: v.string() }))
  .output(CollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionName = os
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
    v.object({
      collectionName: v.string(),
      compact_store: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(CollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCollectionsCollectionName = os
  .route({
    method: 'PATCH',
    path: '/collections/{collectionName}',
    tags: ['collections'],
    summary: 'Update a collection',
    description: "Update a collection's schema to modify the fields and their types.",
    successDescription: 'The updated partial collection schema',
  })
  .input(
    v.object({
      collectionName: v.string(),
      fields: v.optional(
        v.pipe(
          v.array(FieldSchema),
          v.description('A list of fields for querying, filtering and faceting'),
          v.metadata({
            examples: [
              [
                { name: 'company_name', type: 'string', facet: false },
                { name: 'num_employees', type: 'int32', facet: false },
                { name: 'country', type: 'string', facet: true },
              ],
            ],
          }),
        ),
      ),
      synonym_sets: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['synonym_set_1'] }))),
          v.description('List of synonym set names to associate with this collection'),
        ),
      ),
      curation_sets: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('List of curation set names to associate with this collection'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Optional details about the collection, e.g., when it was created, who created it etc.\n',
          ),
        ),
      ),
    }),
  )
  .output(CollectionUpdateSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionNameDocuments = os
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
    v.object({
      collectionName: v.string(),
      action: v.optional(v.pipe(IndexActionSchema, v.metadata({ examples: ['upsert'] }))),
      dirty_values: v.optional(DirtyValuesSchema),
      remote_embedding_timeout_ms: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      remote_embedding_num_tries: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.pipe(v.object({}), v.description('Can be any key-value pair')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionNameDocuments = os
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
    v.object({
      collectionName: v.string(),
      deleteDocumentsParameters: v.optional(
        v.object({
          filter_by: v.pipe(
            v.string(),
            v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
          ),
          batch_size: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
              ),
            ),
          ),
          ignore_not_found: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          truncate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'When true, removes all documents from the collection while preserving the collection and its schema.',
              ),
            ),
          ),
        }),
      ),
    }),
  )
  .output(v.object({ num_deleted: v.pipe(v.number(), v.integer()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCollectionsCollectionNameDocuments = os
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
    v.object({
      collectionName: v.string(),
      updateDocumentsParameters: v.optional(
        v.partial(
          v.object({
            filter_by: v.pipe(
              v.string(),
              v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      num_updated: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of documents that have been updated'),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionNameDocumentsSearch = os
  .route({
    method: 'GET',
    path: '/collections/{collectionName}/documents/search',
    tags: ['documents'],
    summary: 'Search for documents in a collection',
    description: 'Search for documents in a collection that match the search criteria.',
    successDescription: 'Search results',
  })
  .input(v.object({ collectionName: v.string(), searchParameters: SearchParametersSchema }))
  .output(SearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionNameDocumentsExport = os
  .route({
    method: 'GET',
    path: '/collections/{collectionName}/documents/export',
    tags: ['documents'],
    summary: 'Export all documents in a collection',
    description: 'Export all documents in a collection in JSON lines format.',
    successDescription: 'Exports all the documents in a given collection.',
  })
  .input(
    v.object({
      collectionName: v.string(),
      exportDocumentsParameters: v.optional(
        v.partial(
          v.object({
            filter_by: v.pipe(
              v.string(),
              v.description(
                'Filter conditions for refining your search results. Separate multiple conditions with &&.',
              ),
            ),
            include_fields: v.pipe(
              v.string(),
              v.description('List of fields from the document to include in the search result'),
            ),
            exclude_fields: v.pipe(
              v.string(),
              v.description('List of fields from the document to exclude in the search result'),
            ),
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionNameDocumentsImport = os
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
    v.object({
      collectionName: v.string(),
      importDocumentsParameters: v.optional(
        v.partial(
          v.object({
            batch_size: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            return_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
              ),
            ),
            remote_embedding_batch_size: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            remote_embedding_timeout_ms: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
              ),
            ),
            remote_embedding_num_tries: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of times to retry fetching remote embeddings. Default: 2.'),
            ),
            return_doc: v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            action: IndexActionSchema,
            dirty_values: DirtyValuesSchema,
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionNameDocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/collections/{collectionName}/documents/{documentId}',
    tags: ['documents'],
    summary: 'Retrieve a document',
    description: 'Fetch an individual document from a collection by using its ID.',
    successDescription: 'The document referenced by the ID',
  })
  .input(
    v.object({
      collectionName: v.string(),
      documentId: v.string(),
      include_fields: v.optional(v.string()),
      exclude_fields: v.optional(v.string()),
    }),
  )
  .output(v.pipe(v.object({}), v.description('Can be any key-value pair')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionNameDocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/collections/{collectionName}/documents/{documentId}',
    tags: ['documents'],
    summary: 'Delete a document',
    description: 'Delete an individual document from a collection by using its ID.',
    successDescription: 'The document referenced by the ID was deleted',
  })
  .input(
    v.object({
      collectionName: v.string(),
      documentId: v.string(),
      ignore_not_found: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.pipe(v.object({}), v.description('Can be any key-value pair')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCollectionsCollectionNameDocumentsDocumentId = os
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
    v.object({
      collectionName: v.string(),
      documentId: v.string(),
      dirty_values: v.optional(DirtyValuesSchema),
    }),
  )
  .output(v.pipe(v.object({}), v.description('Can be any key-value pair')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
