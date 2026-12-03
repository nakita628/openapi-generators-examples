import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const authorizeRouter = t.router({
  getAuthorize: t.procedure
    .input(
      v.object({
        provider: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
        scopes: v.pipe(v.string(), v.regex(/[^ ]+( +[^ ]+)*/)),
        invite_token: v.optional(v.string()),
        redirect_to: v.optional(v.pipe(v.string(), v.url())),
        code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
