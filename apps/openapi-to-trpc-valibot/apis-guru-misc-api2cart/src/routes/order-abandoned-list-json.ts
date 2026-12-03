import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseOrderAbandonedListSchema } from '../components'

const t = initTRPC.create()

export const orderAbandonedListJsonRouter = t.router({
  getOrderAbandonedListJson: t.procedure
    .input(
      v.object({
        customer_id: v.optional(v.string()),
        customer_email: v.optional(v.string()),
        created_to: v.optional(v.string()),
        created_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        skip_empty_email: v.optional(v.boolean(), false),
        store_id: v.optional(v.string()),
        page_cursor: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        params: v.optional(v.string(), 'customer,totals,items'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(ModelResponseOrderAbandonedListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
