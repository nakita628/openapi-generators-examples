import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const authorizeRouter = t.router({
  getAuthorize: t.procedure
    .input(
      v.object({
        response_type: v.literal('code'),
        client_id: v.string(),
        redirect_uri: v.optional(v.pipe(v.string(), v.url())),
        state: v.optional(v.string()),
        scope: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
