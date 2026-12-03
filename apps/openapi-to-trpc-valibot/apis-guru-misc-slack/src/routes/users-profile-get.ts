import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

const t = initTRPC.create()

export const usersProfileGetRouter = t.router({
  getUsersProfileGet: t.procedure
    .input(
      v.object({
        token: v.string(),
        include_labels: v.optional(v.boolean()),
        user: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema }),
        v.description('Schema for successful response from users.profile.get method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
