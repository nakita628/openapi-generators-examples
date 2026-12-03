import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ indexName: IndexNameSchema }))
    .output(IndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexName: t.procedure
    .input(v.object({ indexName: IndexNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexName: t.procedure
    .input(
      v.object({
        indexName: IndexNameSchema,
        pod_type: v.optional(PodTypeSchema),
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
          v.description('The desired number of replicas for the index.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
