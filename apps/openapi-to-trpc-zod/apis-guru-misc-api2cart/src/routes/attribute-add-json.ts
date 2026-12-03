import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const attributeAddJsonRouter = t.router({
  postAttributeAddJson: t.procedure
    .input(
      z.object({
        type: z.enum(['text', 'select', 'textarea', 'date', 'price', 'multiselect', 'boolean']),
        code: z.string().exactOptional(),
        name: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        visible: z.boolean().default(false).exactOptional(),
        required: z.boolean().default(false).exactOptional(),
        position: z.int().default(0).exactOptional(),
        attribute_group_id: z.string().exactOptional(),
        is_global: z.string().default('Store').exactOptional(),
        is_searchable: z.boolean().default(false).exactOptional(),
        is_filterable: z.string().default('No').exactOptional(),
        is_comparable: z.boolean().default(false).exactOptional(),
        is_html_allowed_on_front: z.boolean().default(false).exactOptional(),
        is_filterable_in_search: z.boolean().default(false).exactOptional(),
        is_configurable: z.boolean().default(false).exactOptional(),
        is_visible_in_advanced_search: z.boolean().default(false).exactOptional(),
        is_used_for_promo_rules: z.boolean().default(false).exactOptional(),
        used_in_product_listing: z.boolean().default(false).exactOptional(),
        used_for_sort_by: z.boolean().default(false).exactOptional(),
        apply_to: z.string().default('all_types').exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
