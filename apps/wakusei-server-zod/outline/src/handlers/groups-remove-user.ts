import { os } from '@orpc/server'
import * as z from 'zod'
import { GroupSchema } from '../components'

export const postGroupsRemoveUser = os
  .route({
    method: 'POST',
    path: '/groups.remove_user',
    tags: ['Groups'],
    summary: 'Remove a group member',
    description: 'This method allows you to remove a user from the group.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the group' }),
      userId: z.uuid().meta({ description: 'Identifier for the user to remove from the group' }),
    }),
  )
  .output(
    z.object({ data: z.object({ groups: z.array(GroupSchema).exactOptional() }).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
