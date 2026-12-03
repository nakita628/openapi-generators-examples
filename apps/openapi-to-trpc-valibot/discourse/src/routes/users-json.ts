import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usersJsonRouter = t.router({
  postUsersJson: t.procedure
    .input(
      v.strictObject({
        name: v.string(),
        email: v.string(),
        password: v.string(),
        username: v.string(),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'This param requires an admin api key in the request\nheader or it will be ignored',
            ),
          ),
        ),
        approved: v.optional(v.boolean()),
        user_fields: v.optional(v.partial(v.looseObject({ '1': v.boolean() }))),
        external_ids: v.optional(v.object({})),
      }),
    )
    .output(
      v.strictObject({
        success: v.boolean(),
        active: v.boolean(),
        message: v.string(),
        user_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
