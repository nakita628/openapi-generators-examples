import { os } from '@orpc/server'
import {
  DescribeInferenceSchedulerRequestSchema,
  DescribeInferenceSchedulerResponseSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceScheduler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler',
    description:
      ' Specifies information about the inference scheduler being used, including name, model, status, and associated metadata ',
    successDescription: 'Success',
  })
  .input(DescribeInferenceSchedulerRequestSchema)
  .output(DescribeInferenceSchedulerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
