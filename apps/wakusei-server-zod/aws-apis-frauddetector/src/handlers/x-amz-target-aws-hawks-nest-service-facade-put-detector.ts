import { os } from '@orpc/server'
import { PutDetectorRequestSchema, PutDetectorResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadePutDetector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutDetector',
    description: 'Creates or updates a detector. ',
    successDescription: 'Success',
  })
  .input(PutDetectorRequestSchema)
  .output(PutDetectorResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
