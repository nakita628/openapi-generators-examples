import { initTRPC, TRPCError } from '@trpc/server'
import { PaypalUpdateOrderRequestSchema, PaypalUpdateOrderResponseSchema } from '../components'

const t = initTRPC.create()

export const paypalRouter = t.router({
  postPaypalUpdateOrder: t.procedure
    .input(PaypalUpdateOrderRequestSchema)
    .output(PaypalUpdateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
