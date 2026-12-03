import { initTRPC, TRPCError } from '@trpc/server'
import { OrderEligibleForRestaurantCompensationSchema } from '../components'

const t = initTRPC.create()

export const orderEligibleForRestaurantCompensationRouter = t.router({
  postOrderEligibleForRestaurantCompensation: t.procedure
    .input(OrderEligibleForRestaurantCompensationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
