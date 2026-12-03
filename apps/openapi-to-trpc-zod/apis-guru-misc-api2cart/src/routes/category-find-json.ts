import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const categoryFindJsonRouter = t.router({
  getCategoryFindJson: t.procedure
    .input(
      z.object({
        find_value: z.string(),
        find_where: z.string().default('name').exactOptional(),
        find_params: z.string().default('whole_words').exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            category: z
              .array(
                z.object({
                  description: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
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
