import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the group' }),
      userId: z
        .uuid()
        .meta({ description: 'Identifier for the user whose membership should be updated' }),
      permission: z
        .enum(['member', 'admin'])
        .meta({ description: 'The permission the user should have within the group' }),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          users: z.array(UserSchema).exactOptional(),
          groups: z.array(GroupSchema).exactOptional(),
          groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
