import { os } from '@orpc/server'
import {
  StartInferenceSchedulerRequestSchema,
  StartInferenceSchedulerResponseSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceScheduler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler',
    description: 'Starts an inference scheduler. ',
    successDescription: 'Success',
  })
  .input(StartInferenceSchedulerRequestSchema)
  .output(StartInferenceSchedulerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
