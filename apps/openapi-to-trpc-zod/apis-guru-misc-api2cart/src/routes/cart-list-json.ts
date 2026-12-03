import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartListJsonRouter = t.router({
  getCartListJson: t.procedure
    .output(
      z.object({
        result: z
          .object({
            supported_carts: z
              .array(
                z.object({
                  cart_id: z.string().exactOptional(),
                  cart_name: z.string().exactOptional(),
                  cart_versions: z.string().exactOptional(),
                  params: z.array(z.string()).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
