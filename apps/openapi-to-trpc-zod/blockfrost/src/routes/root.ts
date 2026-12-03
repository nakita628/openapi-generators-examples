import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      z.object({
        url: z.string().meta({ examples: ['https://blockfrost.io/'] }),
        version: z.string().meta({ examples: ['0.1.0'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
