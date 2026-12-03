import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the group' }),
      userId: z.uuid().meta({ description: 'Identifier for the user to add to the group' }),
      permission: z
        .enum(['member', 'admin'])
        .meta({
          description:
            "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
        })
        .exactOptional(),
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
