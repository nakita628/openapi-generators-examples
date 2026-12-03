import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe('Identifier for the user to add to the group'),
      'permission?': type("'member' | 'admin'").describe(
        "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
      ),
    }),
  )
  .output(
    type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'groups?': type(GroupSchema).array(),
        'groupMemberships?': type(GroupMembershipSchema).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
