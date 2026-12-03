import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const hyponymsRouter = t.router({
  getHyponyms: t.procedure
    .input(
      z.object({
        family: z
          .string()
          .meta({ examples: ['{family_id}'] })
          .exactOptional(),
        maxLevel: z
          .string()
          .meta({ examples: ['{max_number_of_levels}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
