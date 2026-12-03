import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthAuthorize: t.procedure
    .input(
      z.object({
        response_type: z.string(),
        client_id: z.string(),
        redirect_uri: z.string(),
        scope: z.string().exactOptional(),
        force_login: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRevoke: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthToken: t.procedure
    .output(
      z.object({
        access_token: z
          .string()
          .meta({ examples: ['ZA-Yj3aBD8U8Cm7lKUp-lm9O9BmDgdhHzDeqsY8tlL0'] })
          .exactOptional(),
        created_at: z
          .int()
          .meta({ description: 'UNIX timestamp', examples: [1573979017] })
          .exactOptional(),
        scope: z
          .string()
          .meta({ examples: ['read write follow push'] })
          .exactOptional(),
        token_type: z
          .string()
          .meta({ examples: ['Bearer'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
