import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthAuthorize: t.procedure
    .input(
      v.object({
        response_type: v.string(),
        client_id: v.string(),
        redirect_uri: v.string(),
        scope: v.optional(v.string()),
        force_login: v.optional(v.boolean()),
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
      v.partial(
        v.object({
          access_token: v.pipe(
            v.string(),
            v.metadata({ examples: ['ZA-Yj3aBD8U8Cm7lKUp-lm9O9BmDgdhHzDeqsY8tlL0'] }),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('UNIX timestamp'),
            v.metadata({ examples: [1573979017] }),
          ),
          scope: v.pipe(v.string(), v.metadata({ examples: ['read write follow push'] })),
          token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
