import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsDomainCheck: t.procedure
    .input(z.object({ domain: z.string() }))
    .output(z.object({ isAvailable: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainRank: t.procedure
    .input(z.object({ domain: z.string() }))
    .output(z.object({ rank: z.number().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainWhois: t.procedure
    .input(
      z.object({
        domain: z.string(),
        format: z.enum(['raw', 'formatted', 'json']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
