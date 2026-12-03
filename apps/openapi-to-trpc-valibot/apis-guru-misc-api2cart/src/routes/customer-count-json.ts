import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const customerCountJsonRouter = t.router({
  getCustomerCountJson: t.procedure
    .input(
      v.object({
        group_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        store_id: v.optional(v.string()),
        customer_list_id: v.optional(v.string()),
        avail: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ customers_count: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
