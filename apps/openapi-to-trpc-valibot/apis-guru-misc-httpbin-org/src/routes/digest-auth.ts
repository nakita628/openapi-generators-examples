import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const digestAuthRouter = t.router({
  getDigestAuthQopUserPasswd: t.procedure
    .input(v.object({ qop: v.string(), user: v.string(), passwd: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDigestAuthQopUserPasswdAlgorithm: t.procedure
    .input(
      v.object({
        qop: v.string(),
        user: v.string(),
        passwd: v.string(),
        algorithm: v.optional(v.string(), 'MD5'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDigestAuthQopUserPasswdAlgorithmStaleAfter: t.procedure
    .input(
      v.object({
        qop: v.string(),
        user: v.string(),
        passwd: v.string(),
        algorithm: v.optional(v.string(), 'MD5'),
        stale_after: v.optional(v.string(), 'never'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
