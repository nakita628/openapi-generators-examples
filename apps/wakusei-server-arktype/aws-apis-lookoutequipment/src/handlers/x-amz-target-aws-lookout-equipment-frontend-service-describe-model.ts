import { os } from '@orpc/server'
import { DescribeModelRequestSchema, DescribeModelResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel',
    description:
      'Provides a JSON containing the overall information about a specific ML model, including model name and ARN, dataset, training and evaluation information, status, and so on. ',
    successDescription: 'Success',
  })
  .input(DescribeModelRequestSchema)
  .output(DescribeModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
