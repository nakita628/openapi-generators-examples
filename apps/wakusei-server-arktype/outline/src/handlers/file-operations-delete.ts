import { os } from '@orpc/server'
import { type } from 'arktype'

export const postFileOperationsDelete = os
  .route({
    method: 'POST',
    path: '/fileOperations.delete',
    tags: ['FileOperations'],
    summary: 'Delete a file operation',
    description:
      'Delete a file operation and its associated files. This is useful for cleaning up completed or failed import/export operations.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
