import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseProductChildItemListSchema } from '../components'

const t = initTRPC.create()

export const productChildItemListJsonRouter = t.router({
  getProductChildItemListJson: t.procedure
    .input(
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        params: v.optional(v.string(), 'force_all'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        product_id: v.optional(v.string()),
        product_ids: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        currency_id: v.optional(v.string()),
        avail_sale: v.optional(v.boolean()),
        report_request_id: v.optional(v.string()),
        disable_report_cache: v.optional(v.boolean(), false),
      }),
    )
    .output(ModelResponseProductChildItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
