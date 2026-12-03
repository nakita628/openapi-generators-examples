import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const connectRouter = t.router({
  getConnect: t.procedure
    .input(
      v.object({
        client_id: v.string(),
        redirect_uri: v.string(),
        response_type: v.picklist(['code', 'token', 'code_and_token']),
        scope: v.string(),
        state: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
