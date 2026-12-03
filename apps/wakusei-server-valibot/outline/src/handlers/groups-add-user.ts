import { os } from '@orpc/server'
import * as v from 'valibot'
import { GroupMembershipSchema, GroupSchema, UserSchema } from '../components'

export const postGroupsAddUser = os
  .route({
    method: 'POST',
    path: '/groups.add_user',
    tags: ['Groups'],
    summary: 'Add a group member',
    description: 'This method allows you to add a user to the specified group.',
  })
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
        v.description('Identifier for the user to add to the group'),
      ),
      permission: v.optional(
        v.pipe(
          v.picklist(['member', 'admin']),
          v.description(
            "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
          ),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
