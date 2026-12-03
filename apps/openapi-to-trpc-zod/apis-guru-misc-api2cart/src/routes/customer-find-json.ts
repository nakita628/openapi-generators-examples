import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const customerFindJsonRouter = t.router({
  getCustomerFindJson: t.procedure
    .input(
      z.object({
        find_value: z.string(),
        find_where: z.string().default('email').exactOptional(),
        find_params: z.string().default('whole_words').exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            email: z.string().exactOptional(),
            first_name: z.string().exactOptional(),
            id: z.string().exactOptional(),
            last_name: z.string().exactOptional(),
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
