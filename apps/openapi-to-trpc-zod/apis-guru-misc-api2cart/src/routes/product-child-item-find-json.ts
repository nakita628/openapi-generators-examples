import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productChildItemFindJsonRouter = t.router({
  getProductChildItemFindJson: t.procedure
    .input(
      z.object({
        find_value: z.string(),
        find_where: z.string().default('name').exactOptional(),
        find_params: z.string().default('whole_words').exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ children: z.any().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
