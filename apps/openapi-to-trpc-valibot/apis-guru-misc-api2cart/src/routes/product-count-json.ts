import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productCountJsonRouter = t.router({
  getProductCountJson: t.procedure
    .input(
      v.object({
        category_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        avail_view: v.optional(v.boolean()),
        avail_sale: v.optional(v.boolean()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        product_ids: v.optional(v.string()),
        report_request_id: v.optional(v.string()),
        disable_report_cache: v.optional(v.boolean(), false),
        brand_name: v.optional(v.string()),
        product_attributes: v.optional(v.array(v.string())),
        status: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ products_count: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
