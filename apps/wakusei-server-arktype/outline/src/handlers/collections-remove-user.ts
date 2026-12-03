import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCollectionsRemoveUser = os
  .route({
    method: 'POST',
    path: '/collections.remove_user',
    tags: ['Collections'],
    summary: 'Remove a collection user',
    description: 'This method allows you to remove a user from the specified collection.',
  })
  .input(
    type({
      id: type('string.uuid').describe('Identifier for the collection'),
      userId: type('string.uuid').describe('Identifier for the user to remove from the collection'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
