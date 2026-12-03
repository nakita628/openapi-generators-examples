import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestaurantDeliveryFeesSchema } from '../components'

const t = initTRPC.create()

export const deliveryFeesRouter = t.router({
  getDeliveryFeesTenant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantIds: Schema.Array(Schema.String).check(Schema.isMaxLength(200)),
          deliveryTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          zone: Schema.optionalKey(Schema.String),
          latlong: Schema.optionalKey(
            Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.Struct({
            restaurants: Schema.optionalKey(
              Schema.Array(RestaurantDeliveryFeesSchema).annotate({
                description: 'Collection of restaurants for which delivery fees were found.',
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
