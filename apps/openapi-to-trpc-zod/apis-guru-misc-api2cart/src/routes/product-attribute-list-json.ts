import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseProductAttributeListSchema } from '../components'

const t = initTRPC.create()

export const productAttributeListJsonRouter = t.router({
  getProductAttributeListJson: t.procedure
    .input(
      z.object({
        product_id: z.string(),
        attribute_id: z.string().exactOptional(),
        variant_id: z.string().exactOptional(),
        page_cursor: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        attribute_group_id: z.string().exactOptional(),
        set_name: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        sort_by: z.string().default('attribute_id').exactOptional(),
        sort_direction: z.string().default('asc').exactOptional(),
        params: z.string().default('attribute_id,name').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseProductAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
