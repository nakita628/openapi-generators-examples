import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartConfigJsonRouter = t.router({
  getCartConfigJson: t.procedure
    .input(
      z.object({
        params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            db_prefix: z.string().exactOptional(),
            store_name: z.string().exactOptional(),
            store_url: z.string().exactOptional(),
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
