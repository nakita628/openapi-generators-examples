import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

const t = initTRPC.create()

export const usersProfileSetRouter = t.router({
  postUsersProfileSet: t.procedure
    .output(
      z
        .strictObject({
          email_pending: z.email().exactOptional(),
          ok: DefsOkTrueSchema,
          profile: ObjsUserProfileSchema,
          username: z.string(),
        })
        .meta({ description: 'Schema for successful response from users.profile.set method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
