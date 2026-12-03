import { initTRPC, TRPCError } from '@trpc/server'
import { LateOrderQuerySchema } from '../components'

const t = initTRPC.create()

export const lateOrderQueryRouter = t.router({
  postLateOrderQuery: t.procedure.input(LateOrderQuerySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
