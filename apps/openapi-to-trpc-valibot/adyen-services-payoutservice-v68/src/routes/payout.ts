import { initTRPC, TRPCError } from '@trpc/server'
import { PayoutRequestSchema, PayoutResponseSchema } from '../components'

const t = initTRPC.create()

export const payoutRouter = t.router({
  postPayout: t.procedure
    .input(PayoutRequestSchema)
    .output(PayoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
