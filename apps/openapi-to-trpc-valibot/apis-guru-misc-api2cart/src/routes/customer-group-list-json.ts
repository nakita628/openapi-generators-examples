import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseCustomerGroupListSchema } from '../components'

const t = initTRPC.create()

export const customerGroupListJsonRouter = t.router({
  getCustomerGroupListJson: t.procedure
    .input(
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        group_ids: v.optional(v.string()),
        params: v.optional(v.string(), 'id,name,additional_fields'),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
      }),
    )
    .output(ModelResponseCustomerGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
