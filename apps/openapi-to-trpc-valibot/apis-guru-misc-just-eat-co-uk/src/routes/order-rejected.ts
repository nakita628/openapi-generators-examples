import { initTRPC, TRPCError } from '@trpc/server'
import { OrderRejectedSchema } from '../components'

const t = initTRPC.create()

export const orderRejectedRouter = t.router({
  postOrderRejected: t.procedure.input(OrderRejectedSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
