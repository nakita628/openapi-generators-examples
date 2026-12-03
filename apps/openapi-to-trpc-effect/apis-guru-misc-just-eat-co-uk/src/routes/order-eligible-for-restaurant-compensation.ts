import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderEligibleForRestaurantCompensationSchema } from '../components'

const t = initTRPC.create()

export const orderEligibleForRestaurantCompensationRouter = t.router({
  postOrderEligibleForRestaurantCompensation: t.procedure
    .input(Schema.toStandardSchemaV1(OrderEligibleForRestaurantCompensationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
