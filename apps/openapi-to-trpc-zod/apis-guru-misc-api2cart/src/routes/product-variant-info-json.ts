import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productVariantInfoJsonRouter = t.router({
  getProductVariantInfoJson: t.procedure
    .input(
      z.object({
        params: z.string().default('id,name,description,price').exactOptional(),
        exclude: z.string().exactOptional(),
        id: z.string(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: ProductSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
