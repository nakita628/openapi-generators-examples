import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupMembershipSchema, GroupSchema, UserSchema } from '../components'

export const postGroupsUpdateUser = os
  .route({
    method: 'POST',
    path: '/groups.update_user',
    tags: ['Groups'],
    summary: 'Update a group member',
    description:
      'Update the role of an existing member of a group, for example to promote them to a group admin or demote them back to a regular member.',
  })
  .input(
    type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe(
        'Identifier for the user whose membership should be updated',
      ),
      permission: type("'member' | 'admin'").describe(
        'The permission the user should have within the group',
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
