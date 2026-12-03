import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductImageAddSchema } from '../components'

const t = initTRPC.create()

export const productImageAddJsonRouter = t.router({
  postProductImageAddJson: t.procedure
    .input(ProductImageAddSchema)
    .output(
      z.object({
        result: z
          .object({ id: z.string().exactOptional(), image_path: z.string().exactOptional() })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
