import { os } from '@orpc/server'
import { type } from 'arktype'

export const postFileOperationsRedirect = os
  .route({
    method: 'POST',
    path: '/fileOperations.redirect',
    tags: ['FileOperations'],
    summary: 'Retrieve the file',
    description:
      'Load the resulting file from where it is stored based on the id. A temporary, signed url with embedded credentials is generated on demand.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
