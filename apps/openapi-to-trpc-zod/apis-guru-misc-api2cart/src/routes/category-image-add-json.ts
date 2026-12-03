import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const categoryImageAddJsonRouter = t.router({
  postCategoryImageAddJson: t.procedure
    .input(
      z.object({
        category_id: z.string(),
        image_name: z.string(),
        url: z.string(),
        label: z.string().exactOptional(),
        mime: z.string().exactOptional(),
        type: z.enum(['base', 'thumbnail']),
        position: z.int().default(0).exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ image_path: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
