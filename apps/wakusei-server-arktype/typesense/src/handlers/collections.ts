import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(CollectionResponseSchema).array())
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
  .input(type({ collectionName: type('string') }))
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
    type({
      collectionName: type('string'),
      'compact_store?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .output(type({}).describe('Can be any key-value pair'))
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
        'ignore_not_found?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When true, removes all documents from the collection while preserving the collection and its schema.',
          ),
      }),
    }),
  )
  .output(type({ num_deleted: 'number.integer' }))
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
  .input(type({ collectionName: type('string'), searchParameters: SearchParametersSchema }))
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
    type({
      collectionName: type('string'),
      documentId: type('string'),
      'include_fields?': type('string'),
      'exclude_fields?': type('string'),
    }),
  )
  .output(type({}).describe('Can be any key-value pair'))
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
    type({
      collectionName: type('string'),
      documentId: type('string'),
      'ignore_not_found?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}).describe('Can be any key-value pair'))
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
    type({
      collectionName: type('string'),
      documentId: type('string'),
      'dirty_values?': DirtyValuesSchema,
    }),
  )
  .output(type({}).describe('Can be any key-value pair'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
