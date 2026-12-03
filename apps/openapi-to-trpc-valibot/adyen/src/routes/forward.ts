import { initTRPC, TRPCError } from '@trpc/server'
import { CheckoutForwardRequestSchema, CheckoutForwardResponseSchema } from '../components'

const t = initTRPC.create()

export const forwardRouter = t.router({
  postForward: t.procedure
    .input(CheckoutForwardRequestSchema)
    .output(CheckoutForwardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
