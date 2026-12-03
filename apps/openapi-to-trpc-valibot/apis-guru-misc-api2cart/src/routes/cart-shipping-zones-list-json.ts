import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CartShippingZoneSchema } from '../components'

const t = initTRPC.create()

export const cartShippingZonesListJsonRouter = t.router({
  getCartShippingZonesListJson: t.procedure
    .input(
      v.object({
        store_id: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        params: v.optional(v.string(), 'id,name,enabled'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: CartShippingZoneSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
