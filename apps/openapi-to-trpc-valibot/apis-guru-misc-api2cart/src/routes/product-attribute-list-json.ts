import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseProductAttributeListSchema } from '../components'

const t = initTRPC.create()

export const productAttributeListJsonRouter = t.router({
  getProductAttributeListJson: t.procedure
    .input(
      v.object({
        product_id: v.string(),
        attribute_id: v.optional(v.string()),
        variant_id: v.optional(v.string()),
        page_cursor: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        attribute_group_id: v.optional(v.string()),
        set_name: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
        sort_by: v.optional(v.string(), 'attribute_id'),
        sort_direction: v.optional(v.string(), 'asc'),
        params: v.optional(v.string(), 'attribute_id,name'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(ModelResponseProductAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
