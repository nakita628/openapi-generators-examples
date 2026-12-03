import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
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
              .int()
              .meta({
                description: 'Number of collections to fetch. Default: returns all collections.\n',
              })
              .exactOptional(),
            offset: z
              .int()
              .meta({
                description: 'Identifies the starting point to return collections when paginating.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.array(CollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollections: t.procedure
    .input(
      z.object({
        src_name: z.string().exactOptional(),
        copy_documents: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(z.object({ collectionName: z.string() }))
    .output(CollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(z.object({ collectionName: z.string(), compact_store: z.boolean().exactOptional() }))
    .output(CollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameDocuments: t.procedure
    .input(
      z.object({
        collectionName: z.string(),
        action: IndexActionSchema.meta({ examples: ['upsert'] }).exactOptional(),
        dirty_values: DirtyValuesSchema.exactOptional(),
        remote_embedding_timeout_ms: z.int().exactOptional(),
        remote_embedding_num_tries: z.int().exactOptional(),
        body: z.object({}).meta({ description: 'Can be any key-value pair' }),
      }),
    )
    .output(z.object({}).meta({ description: 'Can be any key-value pair' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameDocuments: t.procedure
    .input(
      z.object({
        collectionName: z.string(),
        deleteDocumentsParameters: z
          .object({
            filter_by: z.string().meta({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
            batch_size: z
              .int()
              .meta({
                description:
                  'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
              })
              .exactOptional(),
            ignore_not_found: z.boolean().exactOptional(),
            truncate: z
              .boolean()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionNameDocuments: t.procedure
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
        body: z.object({}).meta({ description: 'Can be any key-value pair' }),
      }),
    )
    .output(
      z.object({
        num_updated: z
          .int()
          .meta({ description: 'The number of documents that have been updated', examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsSearch: t.procedure
    .input(z.object({ collectionName: z.string(), searchParameters: SearchParametersSchema }))
    .output(SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsExport: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameDocumentsImport: t.procedure
    .input(
      z.object({
        collectionName: z.string(),
        importDocumentsParameters: z
          .object({
            batch_size: z.int().exactOptional(),
            return_id: z
              .boolean()
              .meta({
                description:
                  "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
              })
              .exactOptional(),
            remote_embedding_batch_size: z.int().exactOptional(),
            remote_embedding_timeout_ms: z
              .int()
              .meta({
                description:
                  'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
              })
              .exactOptional(),
            remote_embedding_num_tries: z
              .int()
              .meta({
                description: 'Number of times to retry fetching remote embeddings. Default: 2.',
              })
              .exactOptional(),
            return_doc: z.boolean().exactOptional(),
            action: IndexActionSchema.exactOptional(),
            dirty_values: DirtyValuesSchema.exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      z.object({
        collectionName: z.string(),
        documentId: z.string(),
        include_fields: z.string().exactOptional(),
        exclude_fields: z.string().exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Can be any key-value pair' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      z.object({
        collectionName: z.string(),
        documentId: z.string(),
        ignore_not_found: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Can be any key-value pair' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      z.object({
        collectionName: z.string(),
        documentId: z.string(),
        dirty_values: DirtyValuesSchema.exactOptional(),
        body: z.object({}).meta({ description: 'Can be any key-value pair' }),
      }),
    )
    .output(z.object({}).meta({ description: 'Can be any key-value pair' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
