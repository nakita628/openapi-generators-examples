import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const orderStatusListJsonRouter = t.router({
  getOrderStatusListJson: t.procedure
    .input(z.object({ store_id: z.string().exactOptional() }))
    .output(
      z.object({
        result: z
          .object({
            cart_order_statuses: z
              .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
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
