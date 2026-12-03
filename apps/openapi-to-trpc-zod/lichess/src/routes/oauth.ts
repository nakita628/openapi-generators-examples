import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauth: t.procedure
    .input(
      z.object({
        response_type: z.literal('code'),
        client_id: z.string(),
        redirect_uri: z.string(),
        code_challenge_method: z.literal('S256'),
        code_challenge: z.string(),
        scope: z.string().exactOptional(),
        username: z.string().exactOptional(),
        state: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
