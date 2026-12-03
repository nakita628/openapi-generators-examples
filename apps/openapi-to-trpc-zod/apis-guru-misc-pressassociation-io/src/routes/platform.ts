import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const platformRouter = t.router({
  getPlatform: t.procedure
    .input(z.object({ aliases: z.boolean().default(true).exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPlatformId: t.procedure
    .input(z.object({ platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPlatformIdRegion: t.procedure
    .input(
      z.object({
        platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3'),
        aliases: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
