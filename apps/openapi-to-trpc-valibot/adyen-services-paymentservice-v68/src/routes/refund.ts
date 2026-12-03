import { initTRPC, TRPCError } from '@trpc/server'
import { ModificationResultSchema, RefundRequestSchema } from '../components'

const t = initTRPC.create()

export const refundRouter = t.router({
  postRefund: t.procedure
    .input(RefundRequestSchema)
    .output(ModificationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
