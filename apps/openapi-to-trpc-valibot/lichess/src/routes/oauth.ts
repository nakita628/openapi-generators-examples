import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauth: t.procedure
    .input(
      v.object({
        response_type: v.literal('code'),
        client_id: v.string(),
        redirect_uri: v.string(),
        code_challenge_method: v.literal('S256'),
        code_challenge: v.string(),
        scope: v.optional(v.string()),
        username: v.optional(v.string()),
        state: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
