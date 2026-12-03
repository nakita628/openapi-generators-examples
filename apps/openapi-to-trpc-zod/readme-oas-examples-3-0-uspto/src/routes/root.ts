import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DataSetListSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(DataSetListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDatasetVersionFields: t.procedure
    .input(z.object({ dataset: z.string(), version: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetVersionRecords: t.procedure
    .input(
      z.object({ version: z.string().default('v1'), dataset: z.string().default('oa_citations') }),
    )
    .output(z.array(z.record(z.string(), z.object({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
