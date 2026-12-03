import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const avatarRouter = t.router({
  getAvatarContactContactId: t.procedure
    .input(
      v.object({
        contactId: v.string(),
        rc_uid: v.optional(v.string()),
        rc_token: v.optional(v.string()),
        format: v.optional(v.pipe(v.string(), v.metadata({ examples: ['png'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
