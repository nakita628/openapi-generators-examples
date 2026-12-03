import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productUpdateJsonRouter = t.router({
  putProductUpdateJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        model: z.string().exactOptional(),
        old_price: z.number().exactOptional(),
        price: z.number().exactOptional(),
        special_price: z.number().exactOptional(),
        sprice_create: z.string().exactOptional(),
        sprice_expire: z.string().exactOptional(),
        cost_price: z.number().exactOptional(),
        retail_price: z.number().exactOptional(),
        quantity: z.number().exactOptional(),
        weight: z.number().exactOptional(),
        increase_quantity: z.number().exactOptional(),
        reduce_quantity: z.number().exactOptional(),
        warehouse_id: z.string().exactOptional(),
        reserve_quantity: z.number().exactOptional(),
        manage_stock: z.boolean().exactOptional(),
        backorder_status: z.string().exactOptional(),
        name: z.string().exactOptional(),
        sku: z.string().exactOptional(),
        visible: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        categories_ids: z.string().exactOptional(),
        description: z.string().exactOptional(),
        short_description: z.string().exactOptional(),
        meta_title: z.string().exactOptional(),
        meta_keywords: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        in_stock: z.boolean().exactOptional(),
        status: z.string().exactOptional(),
        seo_url: z.string().exactOptional(),
        report_request_id: z.string().exactOptional(),
        disable_report_cache: z.boolean().default(false).exactOptional(),
        reindex: z.boolean().default(true).exactOptional(),
        tags: z.string().exactOptional(),
        clear_cache: z.boolean().default(true).exactOptional(),
        gtin: z.string().exactOptional(),
        taxable: z.boolean().default(true).exactOptional(),
        product_class: z.string().exactOptional(),
        height: z.number().exactOptional(),
        length: z.number().exactOptional(),
        width: z.number().exactOptional(),
        harmonized_system_code: z.string().exactOptional(),
        country_of_origin: z.string().exactOptional(),
        search_keywords: z.string().exactOptional(),
        barcode: z.string().exactOptional(),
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
