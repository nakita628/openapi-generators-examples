import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

const t = initTRPC.create()

export const usersProfileSetRouter = t.router({
  postUsersProfileSet: t.procedure
    .output(
      v.pipe(
        v.strictObject({
          email_pending: v.optional(v.pipe(v.string(), v.email())),
          ok: DefsOkTrueSchema,
          profile: ObjsUserProfileSchema,
          username: v.string(),
        }),
        v.description('Schema for successful response from users.profile.set method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
