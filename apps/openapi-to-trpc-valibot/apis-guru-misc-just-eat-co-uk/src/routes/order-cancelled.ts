import { initTRPC, TRPCError } from '@trpc/server'
import { OrderCancelledSchema } from '../components'

const t = initTRPC.create()

export const orderCancelledRouter = t.router({
  postOrderCancelled: t.procedure.input(OrderCancelledSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
