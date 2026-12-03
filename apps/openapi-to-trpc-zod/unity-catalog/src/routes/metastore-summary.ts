import { initTRPC, TRPCError } from '@trpc/server'
import { GetMetastoreSummaryResponseSchema } from '../components'

const t = initTRPC.create()

export const metastoreSummaryRouter = t.router({
  getMetastoreSummary: t.procedure.output(GetMetastoreSummaryResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
