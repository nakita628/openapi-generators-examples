import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productVariantUpdateJsonRouter = t.router({
  putProductVariantUpdateJson: t.procedure
    .input(
      z.object({
        store_id: z.string().exactOptional(),
        id: z.string(),
        product_id: z.string(),
        warehouse_id: z.string().exactOptional(),
        reserve_quantity: z.number().exactOptional(),
        quantity: z.number().exactOptional(),
        increase_quantity: z.number().default(0).exactOptional(),
        reduce_quantity: z.number().default(0).exactOptional(),
        price: z.number().exactOptional(),
        special_price: z.number().exactOptional(),
        retail_price: z.number().exactOptional(),
        old_price: z.number().exactOptional(),
        cost_price: z.number().exactOptional(),
        sprice_create: z.string().exactOptional(),
        sprice_expire: z.string().exactOptional(),
        manage_stock: z.boolean().exactOptional(),
        in_stock: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        sku: z.string().exactOptional(),
        meta_title: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_keywords: z.string().exactOptional(),
        short_description: z.string().exactOptional(),
        visible: z.string().exactOptional(),
        status: z.string().exactOptional(),
        backorder_status: z.string().exactOptional(),
        weight: z.number().default(0).exactOptional(),
        barcode: z.string().exactOptional(),
        reindex: z.boolean().default(true).exactOptional(),
        taxable: z.boolean().default(true).exactOptional(),
        options: z.array(z.string()).exactOptional(),
        harmonized_system_code: z.string().exactOptional(),
        country_of_origin: z.string().exactOptional(),
        width: z.number().exactOptional(),
        height: z.number().exactOptional(),
        length: z.number().exactOptional(),
        gtin: z.string().exactOptional(),
        clear_cache: z.boolean().default(true).exactOptional(),
        lang_id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        available_for_sale: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
