import { os } from '@orpc/server'
import { UpdateIndexRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceUpdateIndex = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.UpdateIndex',
    description: 'Updates an existing Amazon Kendra index.',
    successDescription: 'Success',
  })
  .input(UpdateIndexRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
