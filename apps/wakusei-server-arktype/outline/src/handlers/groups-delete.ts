import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGroupsDelete = os
  .route({
    method: 'POST',
    path: '/groups.delete',
    tags: ['Groups'],
    summary: 'Delete a group',
    description:
      'Deleting a group will cause all of its members to lose access to any collections the group has previously been added to. This action can’t be undone so please be careful.',
  })
  .input(type({ id: 'string.uuid' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
