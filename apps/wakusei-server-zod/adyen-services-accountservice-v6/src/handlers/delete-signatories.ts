import { os } from '@orpc/server'
import { DeleteSignatoriesRequestSchema, GenericResponseSchema } from '../components'

export const postDeleteSignatories = os
  .route({
    method: 'POST',
    path: '/deleteSignatories',
    tags: ['Verification'],
    summary: 'Delete signatories',
    description: 'Deletes signatories associated with an account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DeleteSignatoriesRequestSchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
