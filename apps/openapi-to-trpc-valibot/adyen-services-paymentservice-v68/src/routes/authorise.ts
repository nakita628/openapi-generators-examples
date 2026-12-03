import { initTRPC, TRPCError } from '@trpc/server'
import { PaymentRequestSchema, PaymentResultSchema } from '../components'

const t = initTRPC.create()

export const authoriseRouter = t.router({
  postAuthorise: t.procedure
    .input(PaymentRequestSchema)
    .output(PaymentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
