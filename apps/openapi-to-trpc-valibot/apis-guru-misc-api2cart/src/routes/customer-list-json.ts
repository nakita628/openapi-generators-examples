import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseCustomerListSchema } from '../components'

const t = initTRPC.create()

export const customerListJsonRouter = t.router({
  getCustomerListJson: t.procedure
    .input(
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        params: v.optional(v.string(), 'id,email,first_name,last_name'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        group_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
        customer_list_id: v.optional(v.string()),
        avail: v.optional(v.boolean(), true),
      }),
    )
    .output(ModelResponseCustomerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
