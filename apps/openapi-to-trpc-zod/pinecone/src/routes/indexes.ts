import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ index_name: z.string() }))
    .output(IndexModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexName: t.procedure.input(z.object({ index_name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesIndexName: t.procedure
    .input(
      z.object({
        index_name: z.string(),
        spec: z
          .object({
            pod: z.object({
              replicas: z
                .int32()
                .min(1)
                .default(1)
                .meta({
                  description:
                    'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
                })
                .exactOptional(),
              pod_type: z
                .string()
                .default('p1.x1')
                .meta({
                  description:
                    'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
                })
                .exactOptional(),
            }),
          })
          .exactOptional(),
        deletion_protection: DeletionProtectionSchema.exactOptional(),
        tags: IndexTagsSchema.exactOptional(),
        embed: z
          .object({
            model: z
              .string()
              .meta({
                description:
                  'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
                examples: ['multilingual-e5-large'],
              })
              .exactOptional(),
            field_map: z
              .object({})
              .meta({
                description:
                  'Identifies the name of the text field from your document model that will be embedded.',
                examples: [{ text: 'your-text-field' }],
              })
              .exactOptional(),
            read_parameters: z
              .object({})
              .meta({ description: 'The read parameters for the embedding model.' })
              .exactOptional(),
            write_parameters: z
              .object({})
              .meta({ description: 'The write parameters for the embedding model.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
            examples: [
              {
                field_map: { text: 'your-text-field' },
                model: 'multilingual-e5-large',
                read_parameters: { input_type: 'query', truncate: 'NONE' },
                write_parameters: { input_type: 'passage' },
              },
            ],
          })
          .exactOptional(),
      }),
    )
    .output(IndexModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexNameBackups: t.procedure
    .input(
      z.object({
        index_name: z.string(),
        limit: z.int().min(1).max(100).default(10).exactOptional(),
        paginationToken: z.string().exactOptional(),
      }),
    )
    .output(BackupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexNameBackups: t.procedure
    .input(
      z.object({
        index_name: z.string(),
        name: z.string().meta({ description: 'The name of the backup.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the backup.' })
          .exactOptional(),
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
