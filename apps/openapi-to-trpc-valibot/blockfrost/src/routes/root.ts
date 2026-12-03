import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      v.object({
        url: v.pipe(v.string(), v.metadata({ examples: ['https://blockfrost.io/'] })),
        version: v.pipe(v.string(), v.metadata({ examples: ['0.1.0'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
