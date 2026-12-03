import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrderSchema } from '../components'

const t = initTRPC.create()

export const orderInfoJsonRouter = t.router({
  getOrderInfoJson: t.procedure
    .input(
      v.object({
        order_id: v.optional(v.string()),
        id: v.optional(v.string()),
        params: v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
        enable_cache: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: OrderSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
