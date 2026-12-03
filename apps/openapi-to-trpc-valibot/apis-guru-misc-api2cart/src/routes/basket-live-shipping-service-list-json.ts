import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BasketLiveShippingServiceSchema } from '../components'

const t = initTRPC.create()

export const basketLiveShippingServiceListJsonRouter = t.router({
  getBasketLiveShippingServiceListJson: t.procedure
    .input(
      v.object({
        store_id: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({ live_shipping_services: v.array(BasketLiveShippingServiceSchema) }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
