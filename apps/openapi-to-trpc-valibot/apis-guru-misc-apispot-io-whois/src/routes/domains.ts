import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsDomainCheck: t.procedure
    .input(v.object({ domain: v.string() }))
    .output(v.partial(v.object({ isAvailable: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainRank: t.procedure
    .input(v.object({ domain: v.string() }))
    .output(v.partial(v.object({ rank: v.number() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainWhois: t.procedure
    .input(
      v.object({
        domain: v.string(),
        format: v.optional(v.picklist(['raw', 'formatted', 'json'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
