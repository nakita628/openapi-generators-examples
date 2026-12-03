import { initTRPC, TRPCError } from '@trpc/server'
import { ModificationResultSchema, VoidPendingRefundRequestSchema } from '../components'

const t = initTRPC.create()

export const voidPendingRefundRouter = t.router({
  postVoidPendingRefund: t.procedure
    .input(VoidPendingRefundRequestSchema)
    .output(ModificationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
