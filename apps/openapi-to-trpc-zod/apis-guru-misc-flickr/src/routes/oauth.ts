import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthAccessToken: t.procedure
    .input(
      z.object({
        oauth_consumer_key: z.string(),
        oauth_nonce: z.string(),
        oauth_timestamp: z.string().regex(/^[0-9]+$/),
        oauth_signature_method: z.string(),
        oauth_version: z.string(),
        oauth_signature: z.string(),
        oauth_verifier: z.string(),
        oauth_token: z.string(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthRequestToken: t.procedure
    .input(
      z.object({
        oauth_consumer_key: z.string(),
        oauth_nonce: z.string(),
        oauth_timestamp: z.string().regex(/^[0-9]+$/),
        oauth_signature_method: z.string(),
        oauth_version: z.string(),
        oauth_signature: z.string(),
        oauth_callback: z.string().regex(/^http.*$/),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
