import { os } from '@orpc/server'
import { DeleteTerminologyRequestSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701DeleteTerminology = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology',
    description: 'A synchronous action that deletes a custom terminology.',
    successDescription: 'Success',
  })
  .input(DeleteTerminologyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
