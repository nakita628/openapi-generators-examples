import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .input(
      v.partial(
        v.object({
          getCollectionsParameters: v.partial(
            v.object({
              exclude_fields: v.pipe(
                v.string(),
                v.description(
                  'Comma-separated list of fields from the collection to exclude from the response',
                ),
              ),
              limit: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of collections to fetch. Default: returns all collections.\n',
                ),
              ),
              offset: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Identifies the starting point to return collections when paginating.',
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .output(v.array(CollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollections: t.procedure
    .input(
      v.object({
        src_name: v.optional(v.string()),
        copy_documents: v.optional(v.boolean()),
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
        default_sorting_field: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
          ),
          v.metadata({ examples: ['num_employees'] }),
        ),
        token_separators: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.codePoints(1))), []),
          v.description(
            'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
          ),
        ),
        synonym_sets: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['synonym_set_1'] }))),
            v.description('List of synonym set names to associate with this collection'),
          ),
        ),
        enable_nested_fields: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
          ),
          v.metadata({ examples: [true] }),
        ),
        symbols_to_index: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.codePoints(1))), []),
          v.description('List of symbols or special characters to be indexed.\n'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(v.object({ collectionName: v.string() }))
    .output(CollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(v.object({ collectionName: v.string(), compact_store: v.optional(v.boolean()) }))
    .output(CollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameDocuments: t.procedure
    .input(
      v.object({
        collectionName: v.string(),
        action: v.optional(v.pipe(IndexActionSchema, v.metadata({ examples: ['upsert'] }))),
        dirty_values: v.optional(DirtyValuesSchema),
        remote_embedding_timeout_ms: v.optional(v.pipe(v.number(), v.integer())),
        remote_embedding_num_tries: v.optional(v.pipe(v.number(), v.integer())),
        body: v.pipe(v.object({}), v.description('Can be any key-value pair')),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Can be any key-value pair')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameDocuments: t.procedure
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
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
                ),
              ),
            ),
            ignore_not_found: v.optional(v.boolean()),
            truncate: v.optional(
              v.pipe(
                v.boolean(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionNameDocuments: t.procedure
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
        body: v.pipe(v.object({}), v.description('Can be any key-value pair')),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsSearch: t.procedure
    .input(v.object({ collectionName: v.string(), searchParameters: SearchParametersSchema }))
    .output(SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsExport: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameDocumentsImport: t.procedure
    .input(
      v.object({
        collectionName: v.string(),
        importDocumentsParameters: v.optional(
          v.partial(
            v.object({
              batch_size: v.pipe(v.number(), v.integer()),
              return_id: v.pipe(
                v.boolean(),
                v.description(
                  "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
                ),
              ),
              remote_embedding_batch_size: v.pipe(v.number(), v.integer()),
              remote_embedding_timeout_ms: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
                ),
              ),
              remote_embedding_num_tries: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of times to retry fetching remote embeddings. Default: 2.'),
              ),
              return_doc: v.boolean(),
              action: IndexActionSchema,
              dirty_values: DirtyValuesSchema,
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      v.object({
        collectionName: v.string(),
        documentId: v.string(),
        include_fields: v.optional(v.string()),
        exclude_fields: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Can be any key-value pair')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      v.object({
        collectionName: v.string(),
        documentId: v.string(),
        ignore_not_found: v.optional(v.boolean()),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Can be any key-value pair')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      v.object({
        collectionName: v.string(),
        documentId: v.string(),
        dirty_values: v.optional(DirtyValuesSchema),
        body: v.pipe(v.object({}), v.description('Can be any key-value pair')),
      }),
    )
    .output(v.pipe(v.object({}), v.description('Can be any key-value pair')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
