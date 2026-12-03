import { initTRPC, TRPCError } from '@trpc/server'
import { SummarySchema } from '../components'

const t = initTRPC.create()

export const summaryRouter = t.router({
  getSummary: t.procedure.output(SummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
