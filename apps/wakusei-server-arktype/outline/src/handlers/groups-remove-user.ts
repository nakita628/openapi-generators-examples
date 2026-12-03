import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe('Identifier for the user to remove from the group'),
    }),
  )
  .output(type({ 'data?': type({ 'groups?': type(GroupSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
