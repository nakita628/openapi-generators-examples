import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndexDefinitionSchema,
  IndexNameSchema,
  IndexSchema,
  IndexesListSchema,
  PodTypeSchema,
} from '../components'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure.output(IndexesListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexes: t.procedure.input(IndexDefinitionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesIndexName: t.procedure
    .input(z.object({ indexName: IndexNameSchema }))
    .output(IndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexName: t.procedure
    .input(z.object({ indexName: IndexNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexName: t.procedure
    .input(
      z.object({
        indexName: IndexNameSchema,
        pod_type: PodTypeSchema.exactOptional(),
        replicas: z
          .int32()
          .min(1)
          .default(1)
          .meta({ description: 'The desired number of replicas for the index.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
