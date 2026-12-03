import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCollectionsRemoveGroup = os
  .route({
    method: 'POST',
    path: '/collections.remove_group',
    tags: ['Collections'],
    summary: 'Remove a collection group',
    description:
      'This method allows you to revoke all members in a group access to a collection. Note that members of the group may still retain access through other groups or individual memberships.',
  })
  .input(
    type({
      id: type('string.uuid').describe('Identifier for the collection'),
      groupId: 'string.uuid',
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
