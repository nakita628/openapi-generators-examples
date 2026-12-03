import { os } from '@orpc/server'
import {
  StopInferenceSchedulerRequestSchema,
  StopInferenceSchedulerResponseSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceScheduler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler',
    description: 'Stops an inference scheduler. ',
    successDescription: 'Success',
  })
  .input(StopInferenceSchedulerRequestSchema)
  .output(StopInferenceSchedulerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
