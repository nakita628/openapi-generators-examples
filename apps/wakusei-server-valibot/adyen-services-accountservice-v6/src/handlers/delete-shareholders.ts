import { os } from '@orpc/server'
import { DeleteShareholderRequestSchema, GenericResponseSchema } from '../components'

export const postDeleteShareholders = os
  .route({
    method: 'POST',
    path: '/deleteShareholders',
    tags: ['Verification'],
    summary: 'Delete shareholders',
    description: 'Deletes shareholders associated with an account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DeleteShareholderRequestSchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
