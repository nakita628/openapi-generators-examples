import { os } from '@orpc/server'
import { DeleteLegalArrangementRequestSchema, GenericResponseSchema } from '../components'

export const postDeleteLegalArrangements = os
  .route({
    method: 'POST',
    path: '/deleteLegalArrangements',
    tags: ['Verification'],
    summary: 'Delete legal arrangements',
    description:
      'Deletes legal arrangements and/or legal arrangement entities associated with an account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DeleteLegalArrangementRequestSchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
