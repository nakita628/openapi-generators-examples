import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RestaurantDeliveryFeesSchema } from '../components'

const t = initTRPC.create()

export const deliveryFeesRouter = t.router({
  getDeliveryFeesTenant: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        restaurantIds: z.array(z.string()).max(200),
        deliveryTime: z.iso.datetime({ offset: true }),
        zone: z.string().exactOptional(),
        latlong: z.array(z.number()).length(2).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          restaurants: z
            .array(RestaurantDeliveryFeesSchema)
            .meta({ description: 'Collection of restaurants for which delivery fees were found.' })
            .exactOptional(),
        })
        .nullable(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
