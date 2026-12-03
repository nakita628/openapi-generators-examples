import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestaurantOfflineStatusSchema } from '../components'

const t = initTRPC.create()

export const restaurantOfflineStatusRouter = t.router({
  putRestaurantOfflineStatus: t.procedure
    .input(Schema.toStandardSchemaV1(RestaurantOfflineStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
