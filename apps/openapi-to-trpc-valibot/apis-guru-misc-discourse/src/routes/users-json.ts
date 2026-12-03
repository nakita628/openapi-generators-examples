import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usersJsonRouter = t.router({
  postUsersJson: t.procedure
    .input(
      v.strictObject({
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'This param requires an api key in the request header\nor it will be ignored',
            ),
          ),
        ),
        approved: v.optional(v.boolean()),
        email: v.string(),
        external_ids: v.optional(v.object({})),
        name: v.string(),
        password: v.string(),
        'user_fields[1]': v.optional(v.boolean()),
        username: v.string(),
      }),
    )
    .output(
      v.strictObject({
        active: v.boolean(),
        message: v.string(),
        success: v.boolean(),
        user_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
