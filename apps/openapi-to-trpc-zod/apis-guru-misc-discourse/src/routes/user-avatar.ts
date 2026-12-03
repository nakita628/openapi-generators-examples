import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const userAvatarRouter = t.router({
  postUserAvatarUsernameRefreshGravatarJson: t.procedure
    .input(z.object({ username: z.string() }))
    .output(
      z.strictObject({
        gravatar_avatar_template: z.string().nullable(),
        gravatar_upload_id: z.int().nullable(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
