import { os } from '@orpc/server'
import { GetTerminologyRequestSchema, GetTerminologyResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701GetTerminology = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology',
    description: 'Retrieves a custom terminology.',
    successDescription: 'Success',
  })
  .input(GetTerminologyRequestSchema)
  .output(GetTerminologyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
