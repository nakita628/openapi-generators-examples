import { os } from '@orpc/server'
import { DescribeDetectorRequestSchema, DescribeDetectorResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDescribeDetector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DescribeDetector',
    description: 'Gets all versions for a specified detector.',
    successDescription: 'Success',
  })
  .input(DescribeDetectorRequestSchema)
  .output(DescribeDetectorResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
