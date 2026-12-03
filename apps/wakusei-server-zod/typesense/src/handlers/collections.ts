import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(CollectionResponseSchema))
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
  .input(z.object({ collectionName: z.string() }))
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
  .input(z.object({ collectionName: z.string(), compact_store: z.stringbool().exactOptional() }))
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
    z.object({
      collectionName: z.string(),
      action: IndexActionSchema.meta({ examples: ['upsert'] }).exactOptional(),
      dirty_values: DirtyValuesSchema.exactOptional(),
      remote_embedding_timeout_ms: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      remote_embedding_num_tries: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({}).meta({ description: 'Can be any key-value pair' }))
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
  .output(z.object({ num_deleted: z.int() }))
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
  .input(z.object({ collectionName: z.string(), searchParameters: SearchParametersSchema }))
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
    z.object({
      collectionName: z.string(),
      documentId: z.string(),
      include_fields: z.string().exactOptional(),
      exclude_fields: z.string().exactOptional(),
    }),
  )
  .output(z.object({}).meta({ description: 'Can be any key-value pair' }))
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
    z.object({
      collectionName: z.string(),
      documentId: z.string(),
      ignore_not_found: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}).meta({ description: 'Can be any key-value pair' }))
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
    z.object({
      collectionName: z.string(),
      documentId: z.string(),
      dirty_values: DirtyValuesSchema.exactOptional(),
    }),
  )
  .output(z.object({}).meta({ description: 'Can be any key-value pair' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
