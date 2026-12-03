import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDocumentsRemoveGroup = os
  .route({
    method: 'POST',
    path: '/documents.remove_group',
    tags: ['Documents'],
    summary: 'Remove a group from a document',
    description: 'This method allows you to revoke all members in a group access to a document.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      groupId: 'string.uuid',
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
