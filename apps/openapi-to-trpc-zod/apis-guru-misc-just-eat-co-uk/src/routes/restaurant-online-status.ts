import { initTRPC, TRPCError } from '@trpc/server'
import { RestaurantOfflineStatusSchema } from '../components'

const t = initTRPC.create()

export const restaurantOnlineStatusRouter = t.router({
  putRestaurantOnlineStatus: t.procedure.input(RestaurantOfflineStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
