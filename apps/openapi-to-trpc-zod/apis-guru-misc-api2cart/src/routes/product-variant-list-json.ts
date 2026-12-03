import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productVariantListJsonRouter = t.router({
  getProductVariantListJson: t.procedure
    .input(
      z.object({
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        params: z.string().default('id,name,description,price').exactOptional(),
        exclude: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        category_id: z.string().exactOptional(),
        product_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ variant: z.array(ProductSchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
