import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getIndexes: t.procedure.output(IndexListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexes: t.procedure
    .input(CreateIndexRequestSchema)
    .output(IndexModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexName: t.procedure
    .input(v.object({ index_name: v.string() }))
    .output(IndexModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexName: t.procedure.input(v.object({ index_name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesIndexName: t.procedure
    .input(
      v.object({
        index_name: v.string(),
        spec: v.optional(
          v.object({
            pod: v.object({
              replicas: v.pipe(
                v.optional(
                  v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                    v.minValue(1),
                  ),
                  1,
                ),
                v.description(
                  'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
                ),
              ),
              pod_type: v.pipe(
                v.optional(v.string(), 'p1.x1'),
                v.description(
                  'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
                ),
              ),
            }),
          }),
        ),
        deletion_protection: v.optional(DeletionProtectionSchema),
        tags: v.optional(IndexTagsSchema),
        embed: v.optional(
          v.pipe(
            v.partial(
              v.object({
                model: v.pipe(
                  v.string(),
                  v.description(
                    'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
                  ),
                  v.metadata({ examples: ['multilingual-e5-large'] }),
                ),
                field_map: v.pipe(
                  v.object({}),
                  v.description(
                    'Identifies the name of the text field from your document model that will be embedded.',
                  ),
                  v.metadata({ examples: [{ text: 'your-text-field' }] }),
                ),
                read_parameters: v.pipe(
                  v.object({}),
                  v.description('The read parameters for the embedding model.'),
                ),
                write_parameters: v.pipe(
                  v.object({}),
                  v.description('The write parameters for the embedding model.'),
                ),
              }),
            ),
            v.description(
              'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
            ),
            v.metadata({
              examples: [
                {
                  field_map: { text: 'your-text-field' },
                  model: 'multilingual-e5-large',
                  read_parameters: { input_type: 'query', truncate: 'NONE' },
                  write_parameters: { input_type: 'passage' },
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(IndexModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexNameBackups: t.procedure
    .input(
      v.object({
        index_name: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        paginationToken: v.optional(v.string()),
      }),
    )
    .output(BackupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexNameBackups: t.procedure
    .input(
      v.object({
        index_name: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the backup.'))),
        description: v.optional(v.pipe(v.string(), v.description('A description of the backup.'))),
      }),
    )
    .output(BackupModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesCreateForModel: t.procedure
    .input(CreateIndexForModelRequestSchema)
    .output(IndexModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
