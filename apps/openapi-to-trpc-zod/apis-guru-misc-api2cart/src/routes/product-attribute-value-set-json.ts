import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productAttributeValueSetJsonRouter = t.router({
  postProductAttributeValueSetJson: t.procedure
    .input(
      z.object({
        product_id: z.string(),
        attribute_id: z.string().exactOptional(),
        attribute_group_id: z.string().exactOptional(),
        attribute_name: z.string().exactOptional(),
        value: z.string().exactOptional(),
        value_id: z.int().exactOptional(),
        lang_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            attribute_id: z.string().exactOptional(),
            product_id: z.string().exactOptional(),
            value_id: z.string().exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
