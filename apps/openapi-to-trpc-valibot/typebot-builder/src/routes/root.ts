import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  getBlockTypeOauthAuthorize: t.procedure
    .input(
      v.object({
        blockType: v.string(),
        clientId: v.optional(v.string()),
        state: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
