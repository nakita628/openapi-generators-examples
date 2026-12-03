import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
