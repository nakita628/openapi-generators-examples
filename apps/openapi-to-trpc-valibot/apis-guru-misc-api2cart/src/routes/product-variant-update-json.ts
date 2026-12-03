import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productVariantUpdateJsonRouter = t.router({
  putProductVariantUpdateJson: t.procedure
    .input(
      v.object({
        store_id: v.optional(v.string()),
        id: v.string(),
        product_id: v.string(),
        warehouse_id: v.optional(v.string()),
        reserve_quantity: v.optional(v.number()),
        quantity: v.optional(v.number()),
        increase_quantity: v.optional(v.number(), 0),
        reduce_quantity: v.optional(v.number(), 0),
        price: v.optional(v.number()),
        special_price: v.optional(v.number()),
        retail_price: v.optional(v.number()),
        old_price: v.optional(v.number()),
        cost_price: v.optional(v.number()),
        sprice_create: v.optional(v.string()),
        sprice_expire: v.optional(v.string()),
        manage_stock: v.optional(v.boolean()),
        in_stock: v.optional(v.boolean()),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        sku: v.optional(v.string()),
        meta_title: v.optional(v.string()),
        meta_description: v.optional(v.string()),
        meta_keywords: v.optional(v.string()),
        short_description: v.optional(v.string()),
        visible: v.optional(v.string()),
        status: v.optional(v.string()),
        backorder_status: v.optional(v.string()),
        weight: v.optional(v.number(), 0),
        barcode: v.optional(v.string()),
        reindex: v.optional(v.boolean(), true),
        taxable: v.optional(v.boolean(), true),
        options: v.optional(v.array(v.string())),
        harmonized_system_code: v.optional(v.string()),
        country_of_origin: v.optional(v.string()),
        width: v.optional(v.number()),
        height: v.optional(v.number()),
        length: v.optional(v.number()),
        gtin: v.optional(v.string()),
        clear_cache: v.optional(v.boolean(), true),
        lang_id: v.optional(v.string()),
        model: v.optional(v.string()),
        available_for_sale: v.optional(v.boolean(), true),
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
