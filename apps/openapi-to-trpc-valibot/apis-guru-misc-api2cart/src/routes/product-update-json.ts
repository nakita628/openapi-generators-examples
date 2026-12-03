import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productUpdateJsonRouter = t.router({
  putProductUpdateJson: t.procedure
    .input(
      v.object({
        id: v.string(),
        model: v.optional(v.string()),
        old_price: v.optional(v.number()),
        price: v.optional(v.number()),
        special_price: v.optional(v.number()),
        sprice_create: v.optional(v.string()),
        sprice_expire: v.optional(v.string()),
        cost_price: v.optional(v.number()),
        retail_price: v.optional(v.number()),
        quantity: v.optional(v.number()),
        weight: v.optional(v.number()),
        increase_quantity: v.optional(v.number()),
        reduce_quantity: v.optional(v.number()),
        warehouse_id: v.optional(v.string()),
        reserve_quantity: v.optional(v.number()),
        manage_stock: v.optional(v.boolean()),
        backorder_status: v.optional(v.string()),
        name: v.optional(v.string()),
        sku: v.optional(v.string()),
        visible: v.optional(v.string()),
        manufacturer: v.optional(v.string()),
        manufacturer_id: v.optional(v.string()),
        categories_ids: v.optional(v.string()),
        description: v.optional(v.string()),
        short_description: v.optional(v.string()),
        meta_title: v.optional(v.string()),
        meta_keywords: v.optional(v.string()),
        meta_description: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        in_stock: v.optional(v.boolean()),
        status: v.optional(v.string()),
        seo_url: v.optional(v.string()),
        report_request_id: v.optional(v.string()),
        disable_report_cache: v.optional(v.boolean(), false),
        reindex: v.optional(v.boolean(), true),
        tags: v.optional(v.string()),
        clear_cache: v.optional(v.boolean(), true),
        gtin: v.optional(v.string()),
        taxable: v.optional(v.boolean(), true),
        product_class: v.optional(v.string()),
        height: v.optional(v.number()),
        length: v.optional(v.number()),
        width: v.optional(v.number()),
        harmonized_system_code: v.optional(v.string()),
        country_of_origin: v.optional(v.string()),
        search_keywords: v.optional(v.string()),
        barcode: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
