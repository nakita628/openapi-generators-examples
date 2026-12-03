import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseProductListSchema } from '../components'

const t = initTRPC.create()

export const productListJsonRouter = t.router({
  getProductListJson: t.procedure
    .input(
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        params: v.optional(v.string(), 'id,name,description,price,categories_ids'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        category_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        avail_view: v.optional(v.boolean()),
        avail_sale: v.optional(v.boolean()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        currency_id: v.optional(v.string()),
        product_ids: v.optional(v.string()),
        since_id: v.optional(v.pipe(v.number(), v.integer())),
        report_request_id: v.optional(v.string()),
        disable_report_cache: v.optional(v.boolean(), false),
        sort_by: v.optional(v.string(), 'id'),
        sort_direction: v.optional(v.string(), 'asc'),
        sku: v.optional(v.string()),
        disable_cache: v.optional(v.boolean(), false),
        brand_name: v.optional(v.string()),
        product_attributes: v.optional(v.array(v.string())),
        status: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(ModelResponseProductListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
