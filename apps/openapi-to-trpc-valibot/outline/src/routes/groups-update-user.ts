import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupMembershipSchema, GroupSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const groupsUpdateUserRouter = t.router({
  postGroupsUpdateUser: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the group'),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the user whose membership should be updated'),
        ),
        permission: v.pipe(
          v.picklist(['member', 'admin']),
          v.description('The permission the user should have within the group'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              users: v.array(UserSchema),
              groups: v.array(GroupSchema),
              groupMemberships: v.array(GroupMembershipSchema),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
