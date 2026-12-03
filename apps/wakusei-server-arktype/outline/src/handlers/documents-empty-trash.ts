import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDocumentsEmptyTrash = os
  .route({
    method: 'POST',
    path: '/documents.empty_trash',
    tags: ['Documents'],
    summary: 'Empty trash',
    description:
      'Permanently delete all documents in the trash. This action is irreversible. Only available to admin users.',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
