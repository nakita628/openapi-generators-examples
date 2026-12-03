import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const platformRouter = t.router({
  getPlatform: t.procedure
    .input(v.object({ aliases: v.optional(v.boolean(), true) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPlatformId: t.procedure
    .input(v.object({ platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPlatformIdRegion: t.procedure
    .input(
      v.object({
        platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3'),
        aliases: v.optional(v.boolean(), true),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
