import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const digestAuthRouter = t.router({
  getDigestAuthQopUserPasswd: t.procedure
    .input(z.object({ qop: z.string(), user: z.string(), passwd: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDigestAuthQopUserPasswdAlgorithm: t.procedure
    .input(
      z.object({
        qop: z.string(),
        user: z.string(),
        passwd: z.string(),
        algorithm: z.string().default('MD5'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDigestAuthQopUserPasswdAlgorithmStaleAfter: t.procedure
    .input(
      z.object({
        qop: z.string(),
        user: z.string(),
        passwd: z.string(),
        algorithm: z.string().default('MD5'),
        stale_after: z.string().default('never'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
