import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMetastoreSummaryResponseSchema } from '../components'

const t = initTRPC.create()

export const metastoreSummaryRouter = t.router({
  getMetastoreSummary: t.procedure
    .output(Schema.toStandardSchemaV1(GetMetastoreSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
