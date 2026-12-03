import { initTRPC, TRPCError } from '@trpc/server'
import { CommissionListSchema, ReportFilterSchema } from '../components'

const t = initTRPC.create()

export const commissionsRouter = t.router({
  getCommissions: t.procedure.output(CommissionListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCommissions: t.procedure
    .input(ReportFilterSchema)
    .output(CommissionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
