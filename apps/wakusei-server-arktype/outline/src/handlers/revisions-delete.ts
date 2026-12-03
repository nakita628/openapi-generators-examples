import { os } from '@orpc/server'
import { type } from 'arktype'

export const postRevisionsDelete = os
  .route({
    method: 'POST',
    path: '/revisions.delete',
    tags: ['Revisions'],
    summary: 'Delete a revision',
    description:
      'Delete a specific revision of a document. The latest revision of a document cannot be deleted.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the revision.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
