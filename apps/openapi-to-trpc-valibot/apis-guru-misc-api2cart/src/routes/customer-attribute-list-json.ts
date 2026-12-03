import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseCustomerAttributeListSchema } from '../components'

const t = initTRPC.create()

export const customerAttributeListJsonRouter = t.router({
  getCustomerAttributeListJson: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        page_cursor: v.optional(v.string()),
        customer_id: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        params: v.optional(v.string(), 'force_all'),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
      }),
    )
    .output(ModelResponseCustomerAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
