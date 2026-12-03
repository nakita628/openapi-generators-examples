import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicySchema, UserRoleSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersUpdateRoleRouter = t.router({
  postUsersUpdateRole: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the user.'),
        ),
        role: UserRoleSchema,
      }),
    )
    .output(v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
