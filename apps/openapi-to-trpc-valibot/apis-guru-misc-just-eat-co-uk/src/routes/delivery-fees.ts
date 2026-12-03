import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RestaurantDeliveryFeesSchema } from '../components'

const t = initTRPC.create()

export const deliveryFeesRouter = t.router({
  getDeliveryFeesTenant: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        restaurantIds: v.pipe(v.array(v.string()), v.maxLength(200)),
        deliveryTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        zone: v.optional(v.string()),
        latlong: v.optional(v.pipe(v.array(v.number()), v.length(2))),
      }),
    )
    .output(
      v.nullable(
        v.partial(
          v.object({
            restaurants: v.pipe(
              v.array(RestaurantDeliveryFeesSchema),
              v.description('Collection of restaurants for which delivery fees were found.'),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
