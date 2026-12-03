import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const queryExtensionRouter = t.router({
  getQueryExtension: t.procedure
    .input(
      v.object({
        extension: v.picklist(['atom', 'rss', 'html', 'json']),
        q: v.string(),
        start: v.optional(v.number()),
        count: v.optional(v.number()),
        subdomains: v.optional(v.string()),
        inUrlPrefixes: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
