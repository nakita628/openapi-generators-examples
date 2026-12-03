import { initTRPC, TRPCError } from '@trpc/server'
import { CancelOrRefundRequestSchema, ModificationResultSchema } from '../components'

const t = initTRPC.create()

export const cancelOrRefundRouter = t.router({
  postCancelOrRefund: t.procedure
    .input(CancelOrRefundRequestSchema)
    .output(ModificationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
