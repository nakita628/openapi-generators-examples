import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const topfeedsRouter = t.router({
  getTopfeedsTagMode: t.procedure
    .input(
      z.object({
        tag: z.string().meta({ examples: ['artificial-intelligence'] }),
        mode: z.string().meta({ examples: ['new'] }),
        after: z
          .int()
          .default(0)
          .meta({ examples: [10] })
          .exactOptional(),
        count: z
          .int()
          .default(25)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        topfeeds: z.array(z.string().meta({ examples: ['b2076afc4930'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
