import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          getCollectionsParameters: Schema.optionalKey(
            Schema.Struct({
              exclude_fields: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Comma-separated list of fields from the collection to exclude from the response',
                }),
              ),
              limit: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of collections to fetch. Default: returns all collections.\n',
                }),
              ),
              offset: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Identifies the starting point to return collections when paginating.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CollectionResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          src_name: Schema.optionalKey(Schema.String),
          copy_documents: Schema.optionalKey(Schema.Boolean),
          name: Schema.String.annotate({
            description: 'Name of the collection',
            jsonSchemaExamples: ['companies'],
          }),
          fields: Schema.Array(FieldSchema).annotate({
            description: 'A list of fields for querying, filtering and faceting',
            jsonSchemaExamples: [
              [
                { name: 'num_employees', type: 'int32', facet: false },
                { name: 'company_name', type: 'string', facet: false },
                { name: 'country', type: 'string', facet: true },
              ],
            ],
          }),
          default_sorting_field: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ).annotate({
            description:
              'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
            jsonSchemaExamples: ['num_employees'],
          }),
          token_separators: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 1, {
                expected: 'a string of 1 character',
              }),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
            }),
          synonym_sets: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['synonym_set_1'] }),
            ).annotate({
              description: 'List of synonym set names to associate with this collection',
            }),
          ),
          enable_nested_fields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
            jsonSchemaExamples: [true],
          }),
          symbols_to_index: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 1, {
                expected: 'a string of 1 character',
              }),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'List of symbols or special characters to be indexed.\n' }),
          curation_sets: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of curation set names to associate with this collection',
            }),
          ),
          voice_query_model: Schema.optionalKey(VoiceQueryModelCollectionConfigSchema),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Optional details about the collection, e.g., when it was created, who created it etc.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collectionName: Schema.String })))
    .output(Schema.toStandardSchemaV1(CollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionName: Schema.String,
          compact_store: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionName: Schema.String,
          fields: Schema.optionalKey(
            Schema.Array(FieldSchema).annotate({
              description: 'A list of fields for querying, filtering and faceting',
              jsonSchemaExamples: [
                [
                  { name: 'company_name', type: 'string', facet: false },
                  { name: 'num_employees', type: 'int32', facet: false },
                  { name: 'country', type: 'string', facet: true },
                ],
              ],
            }),
          ),
          synonym_sets: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['synonym_set_1'] }),
            ).annotate({
              description: 'List of synonym set names to associate with this collection',
            }),
          ),
          curation_sets: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of curation set names to associate with this collection',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Optional details about the collection, e.g., when it was created, who created it etc.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionUpdateSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionName: Schema.String,
          action: Schema.optionalKey(
            IndexActionSchema.annotate({ jsonSchemaExamples: ['upsert'] }),
          ),
          dirty_values: Schema.optionalKey(DirtyValuesSchema),
          remote_embedding_timeout_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          remote_embedding_num_tries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          body: Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionName: Schema.String,
          deleteDocumentsParameters: Schema.optionalKey(
            Schema.Struct({
              filter_by: Schema.String.annotate({
                jsonSchemaExamples: ['num_employees:>100 && country: [USA, UK]'],
              }),
              batch_size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
                }),
              ),
              ignore_not_found: Schema.optionalKey(Schema.Boolean),
              truncate: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When true, removes all documents from the collection while preserving the collection and its schema.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ num_deleted: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionNameDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionName: Schema.String,
          updateDocumentsParameters: Schema.optionalKey(
            Schema.Struct({
              filter_by: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['num_employees:>100 && country: [USA, UK]'],
                }),
              ),
            }),
          ),
          body: Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          num_updated: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of documents that have been updated',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collectionName: Schema.String, searchParameters: SearchParametersSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionName: Schema.String,
          exportDocumentsParameters: Schema.optionalKey(
            Schema.Struct({
              filter_by: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter conditions for refining your search results. Separate multiple conditions with &&.',
                }),
              ),
              include_fields: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'List of fields from the document to include in the search result',
                }),
              ),
              exclude_fields: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'List of fields from the document to exclude in the search result',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameDocumentsImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionName: Schema.String,
          importDocumentsParameters: Schema.optionalKey(
            Schema.Struct({
              batch_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              return_id: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
                }),
              ),
              remote_embedding_batch_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              remote_embedding_timeout_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
                }),
              ),
              remote_embedding_num_tries: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of times to retry fetching remote embeddings. Default: 2.',
                }),
              ),
              return_doc: Schema.optionalKey(Schema.Boolean),
              action: Schema.optionalKey(IndexActionSchema),
              dirty_values: Schema.optionalKey(DirtyValuesSchema),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionName: Schema.String,
          documentId: Schema.String,
          include_fields: Schema.optionalKey(Schema.String),
          exclude_fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionName: Schema.String,
          documentId: Schema.String,
          ignore_not_found: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionName: Schema.String,
          documentId: Schema.String,
          dirty_values: Schema.optionalKey(DirtyValuesSchema),
          body: Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
