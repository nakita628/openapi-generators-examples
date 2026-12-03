import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const accessTokensRouter = t.router({
  getAccessTokensAccessTokens: t.procedure
    .input(
      v.object({
        accessTokens: v.string(),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessTokensAccessTokensInvalidate: t.procedure
    .input(
      v.object({
        accessTokens: v.string(),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
