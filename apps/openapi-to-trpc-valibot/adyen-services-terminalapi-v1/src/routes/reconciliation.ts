import { initTRPC, TRPCError } from '@trpc/server'
import { ReconciliationRequestSchema, ReconciliationResponseSchema } from '../components'

const t = initTRPC.create()

export const reconciliationRouter = t.router({
  postReconciliation: t.procedure
    .input(ReconciliationRequestSchema)
    .output(ReconciliationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
