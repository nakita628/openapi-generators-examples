import { os } from '@orpc/server'
import { GenericResponseSchema, PerformVerificationRequestSchema } from '../components'

export const postCheckAccountHolder = os
  .route({
    method: 'POST',
    path: '/checkAccountHolder',
    tags: ['Verification'],
    summary: 'Trigger verification',
    description:
      'Triggers the verification of an account holder even if the checks are not yet required for the volume that they are currently processing.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(PerformVerificationRequestSchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
