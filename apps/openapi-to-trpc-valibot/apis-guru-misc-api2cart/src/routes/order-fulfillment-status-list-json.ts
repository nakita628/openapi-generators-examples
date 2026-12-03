import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const orderFulfillmentStatusListJsonRouter = t.router({
  getOrderFulfillmentStatusListJson: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              order_fulfillment_statuses: v.array(
                v.partial(v.object({ id: v.string(), name: v.string() })),
              ),
            }),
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
