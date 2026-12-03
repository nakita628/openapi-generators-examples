import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrderSchema } from '../components'

const t = initTRPC.create()

export const orderFindJsonRouter = t.router({
  getOrderFindJson: t.procedure
    .input(
      v.object({
        customer_id: v.optional(v.string()),
        customer_email: v.optional(v.string()),
        order_status: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        params: v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
        exclude: v.optional(v.string()),
        created_to: v.optional(v.string()),
        created_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        financial_status: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ order: v.array(OrderSchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
