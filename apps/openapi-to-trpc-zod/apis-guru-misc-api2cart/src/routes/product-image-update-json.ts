import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productImageUpdateJsonRouter = t.router({
  putProductImageUpdateJson: t.procedure
    .input(
      z.object({
        product_id: z.string(),
        image_name: z.string().exactOptional(),
        type: z.string().default('additional').exactOptional(),
        label: z.string().exactOptional(),
        position: z.int().exactOptional(),
        id: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        hidden: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
