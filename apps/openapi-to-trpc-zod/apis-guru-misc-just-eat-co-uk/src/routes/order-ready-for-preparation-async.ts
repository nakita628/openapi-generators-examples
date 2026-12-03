import { initTRPC, TRPCError } from '@trpc/server'
import { OrderReadyForPreparationSchema } from '../components'

const t = initTRPC.create()

export const orderReadyForPreparationAsyncRouter = t.router({
  postOrderReadyForPreparationAsync: t.procedure
    .input(OrderReadyForPreparationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
