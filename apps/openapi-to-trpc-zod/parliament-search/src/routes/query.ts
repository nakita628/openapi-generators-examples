import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQuery: t.procedure
    .input(
      z.object({
        q: z.string(),
        start: z.number().exactOptional(),
        count: z.number().exactOptional(),
        subdomains: z.string().exactOptional(),
        inUrlPrefixes: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
