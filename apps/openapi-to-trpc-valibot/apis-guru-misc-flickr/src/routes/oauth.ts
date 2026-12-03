import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthAccessToken: t.procedure
    .input(
      v.object({
        oauth_consumer_key: v.string(),
        oauth_nonce: v.string(),
        oauth_timestamp: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        oauth_signature_method: v.string(),
        oauth_version: v.string(),
        oauth_signature: v.string(),
        oauth_verifier: v.string(),
        oauth_token: v.string(),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthRequestToken: t.procedure
    .input(
      v.object({
        oauth_consumer_key: v.string(),
        oauth_nonce: v.string(),
        oauth_timestamp: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        oauth_signature_method: v.string(),
        oauth_version: v.string(),
        oauth_signature: v.string(),
        oauth_callback: v.pipe(v.string(), v.regex(/^http.*$/)),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
