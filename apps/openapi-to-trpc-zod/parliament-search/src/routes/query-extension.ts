import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const queryExtensionRouter = t.router({
  getQueryExtension: t.procedure
    .input(
      z.object({
        extension: z.enum(['atom', 'rss', 'html', 'json']),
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
