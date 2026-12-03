import { os } from '@orpc/server'
import {
  SubjectErasureByPspReferenceRequestSchema,
  SubjectErasureResponseSchema,
} from '../components'

export const postRequestSubjectErasure = os
  .route({
    method: 'POST',
    path: '/requestSubjectErasure',
    tags: ['General'],
    summary: 'Submit a Subject Erasure Request.',
    description: 'Sends the PSP reference containing the shopper data that should be deleted.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(SubjectErasureByPspReferenceRequestSchema)
  .output(SubjectErasureResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
