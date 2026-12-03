import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productFindJsonRouter = t.router({
  getProductFindJson: t.procedure
    .input(
      z.object({
        find_value: z.string(),
        find_where: z.string().default('name').exactOptional(),
        find_params: z.string().default('whole_words').exactOptional(),
        find_what: z.string().default('product').exactOptional(),
        lang_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            product: z
              .array(
                z.object({
                  description: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  price: z.number().exactOptional(),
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
