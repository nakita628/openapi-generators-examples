import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BackupListSchema,
  BackupModelSchema,
  CreateIndexForModelRequestSchema,
  CreateIndexRequestSchema,
  DeletionProtectionSchema,
  IndexListSchema,
  IndexModelSchema,
  IndexTagsSchema,
} from '../components'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure.output(Schema.toStandardSchemaV1(IndexListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIndexRequestSchema))
    .output(Schema.toStandardSchemaV1(IndexModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(IndexModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_name: Schema.String,
          spec: Schema.Struct({
            pod: Schema.Struct({
              replicas: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({
                  description:
                    'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
                }),
              pod_type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('p1.x1')),
              ).annotate({
                description:
                  'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
              }),
            }),
          }),
          deletion_protection: Schema.optionalKey(DeletionProtectionSchema),
          tags: Schema.optionalKey(IndexTagsSchema),
          embed: Schema.optionalKey(
            Schema.Struct({
              model: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
                  jsonSchemaExamples: ['multilingual-e5-large'],
                }),
              ),
              field_map: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Identifies the name of the text field from your document model that will be embedded.',
                  jsonSchemaExamples: [{ text: 'your-text-field' }],
                }),
              ),
              read_parameters: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'The read parameters for the embedding model.',
                }),
              ),
              write_parameters: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'The write parameters for the embedding model.',
                }),
              ),
            }).annotate({
              description:
                'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
              jsonSchemaExamples: [
                {
                  field_map: { text: 'your-text-field' },
                  model: 'multilingual-e5-large',
                  read_parameters: { input_type: 'query', truncate: 'NONE' },
                  write_parameters: { input_type: 'passage' },
                },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexNameBackups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_name: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          paginationToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexNameBackups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_name: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the backup.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the backup.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackupModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesCreateForModel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIndexForModelRequestSchema))
    .output(Schema.toStandardSchemaV1(IndexModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
