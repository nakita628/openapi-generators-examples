import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const userAvatarRouter = t.router({
  postUserAvatarUsernameRefreshGravatarJson: t.procedure
    .input(v.object({ username: v.string() }))
    .output(
      v.strictObject({
        gravatar_upload_id: v.nullable(v.pipe(v.number(), v.integer())),
        gravatar_avatar_template: v.nullable(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
