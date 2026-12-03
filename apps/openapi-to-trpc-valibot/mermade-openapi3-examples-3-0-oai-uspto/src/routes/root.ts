import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DataSetListSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(DataSetListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDatasetVersionFields: t.procedure
    .input(v.object({ dataset: v.string(), version: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetVersionRecords: t.procedure
    .input(
      v.object({
        version: v.optional(v.string(), 'v1'),
        dataset: v.optional(v.string(), 'oa_citations'),
      }),
    )
    .output(v.array(v.record(v.string(), v.object({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
