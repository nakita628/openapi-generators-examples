import { os } from '@orpc/server'
import { UpdateInferenceSchedulerRequestSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceScheduler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler',
    description: 'Updates an inference scheduler. ',
    successDescription: 'Success',
  })
  .input(UpdateInferenceSchedulerRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
