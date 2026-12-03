import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDocumentsRemoveUser = os
  .route({
    method: 'POST',
    path: '/documents.remove_user',
    tags: ['Documents'],
    summary: 'Remove a document user',
    description: 'This method allows you to remove a user membership from the specified document.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      userId: 'string.uuid',
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
